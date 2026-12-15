import {
  ArenaJobSerialized,
  JobStatus,
  ArenaUuid,
} from "@openforis/arena-core";

import { JobMobile } from "model";
import { RemoteJobService, WebSocketService } from "service";

import { RecordsUploadAndProcessJobContext } from "./RecordsUploadAndProcessJobContext";
import type { RecordsUploadResult } from "./RecordsUploadAndProcessJob";

type RemoteJobSummary = Partial<ArenaJobSerialized<RecordsUploadResult>>;

// a stable identifier for this job class, independent of `this.constructor.name` (which a
// minified production build isn't guaranteed to preserve) - read by RecordsUploadAndProcessJob's
// caller (see actionsRecordsUpload.ts) to tell which of its inner jobs is currently active/failed
export const REMOTE_JOB_WATCHER_JOB_TYPE = "RemoteJobWatcherJob";

// the websocket can miss the final update (connection drop, job ended before the handshake)
const JOB_STATUS_POLL_INTERVAL_MS = 30_000;
// 5 minutes without news of the job (server unreachable or job not found)
const MAX_CONSECUTIVE_FAILED_POLLS = 10;

// watches a job already running on the remote server (started by RecordsUploadJob) to
// completion, over the same websocket + "jobUpdate" event the app already used for this before
// this job existed - the difference is this now runs as a regular inner job (see
// RecordsUploadAndProcessJob), so its progress folds into one continuous bar together with the
// upload phase instead of restarting the job monitor's progress from 0%
export class RemoteJobWatcherJob extends JobMobile<
  RecordsUploadAndProcessJobContext,
  RecordsUploadResult
> {
  private settle: ((error?: Error) => void) | null = null;
  private failedPolls = 0;

  constructor({ user, survey }: RecordsUploadAndProcessJobContext) {
    super({ user, survey, type: REMOTE_JOB_WATCHER_JOB_TYPE });
  }

  override async execute() {
    const { remoteJobUuid } = this.context;
    if (!remoteJobUuid) {
      throw new Error("RemoteJobWatcherJob: missing remoteJobUuid in context");
    }

    this.logger.debug(
      `RemoteJobWatcherJob: watching remote job ${remoteJobUuid}`,
    );

    const ws = await WebSocketService.open();

    await new Promise<void>((resolve, reject) => {
      const pollInterval = setInterval(
        () => this.pollJobStatus(remoteJobUuid),
        JOB_STATUS_POLL_INTERVAL_MS,
      );
      this.settle = (error) => {
        clearInterval(pollInterval);
        this.settle = null;
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      };

      ws!.on(
        WebSocketService.EVENTS.jobUpdate,
        (remoteJobSummary: RemoteJobSummary | undefined) => {
          // the server notifies all the jobs of the user
          const { uuid } = remoteJobSummary ?? {};
          if (!uuid || uuid === remoteJobUuid) {
            this.onRemoteJobUpdate(remoteJobSummary);
          }
        },
      );
    });
  }

  private onPollFailed(reason: string) {
    this.failedPolls += 1;
    this.logger.debug(
      `RemoteJobWatcherJob: status poll failed (${this.failedPolls}): ${reason}`,
    );
    if (this.failedPolls >= MAX_CONSECUTIVE_FAILED_POLLS) {
      this.settle?.(
        new Error(`RemoteJobWatcherJob: remote job not reachable: ${reason}`),
      );
    }
  }

  private async pollJobStatus(remoteJobUuid: ArenaUuid) {
    try {
      const { data: remoteJobSummary } =
        await RemoteJobService.fetchJob(remoteJobUuid);
      if (!remoteJobSummary) {
        this.onPollFailed("job not found");
        return;
      }
      if (
        remoteJobSummary.status === JobStatus.succeeded &&
        !remoteJobSummary.result
      ) {
        // without the result the merged records are unknown: don't report them as synced
        this.settle?.(
          new Error("RemoteJobWatcherJob: remote job result not available"),
        );
        return;
      }
      this.onRemoteJobUpdate(remoteJobSummary);
    } catch (error) {
      this.onPollFailed(String(error));
    }
  }

  private onRemoteJobUpdate(remoteJobSummary: RemoteJobSummary | undefined) {
    this.failedPolls = 0;
    const { status, errors, processed, total, progressPercent, result } =
      remoteJobSummary ?? {};

    if (typeof total === "number" && typeof processed === "number") {
      this.total = total;
      this.processed = processed;
    } else if (typeof progressPercent === "number") {
      this.total = 100;
      this.processed = progressPercent;
    }

    switch (status) {
      case JobStatus.succeeded:
        this.setResult(result);
        this.settle?.();
        break;
      case JobStatus.failed:
        // preserve the server's own (often per-record) validation errors as-is, rather than
        // letting them get flattened by JobBase's default error handling (which wraps
        // whatever execute() throws into a single generic "appErrors:generic" entry) - see
        // RecordsUploadAndProcessJob.onInnerJobEvent for how this reaches the parent job
        this.errors = errors ?? {};
        this.settle?.(new Error("RemoteJobWatcherJob: remote job failed"));
        break;
      case JobStatus.canceled:
        // a cancellation already in progress (see this job's own `cancel()`) is what set our
        // own status - this just unblocks execute() once the server confirms it
        this.settle?.();
        break;
      default:
        // any other status (e.g. "running") is a progress-only update, already applied above
        break;
    }
  }

  override async cancel() {
    // cancelling by job uuid requires admin permissions on the server
    try {
      await RemoteJobService.cancelActiveJob();
    } catch (error) {
      this.logger.warn(
        `RemoteJobWatcherJob: failed to cancel remote job: ${error}`,
      );
    }
    this.settle?.();
    await super.cancel();
  }

  override async beforeEnd() {
    await super.beforeEnd();
    WebSocketService.close();
  }
}
