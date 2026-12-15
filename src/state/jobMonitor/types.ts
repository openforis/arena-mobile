import {
  JobStatus,
  ArenaValidationFields,
  ArenaUuid,
} from "@openforis/arena-core";

export type JobMonitorState = {
  autoDismiss?: boolean;
  isOpen: boolean;
  // set for remote-only jobs (no local job instance)
  jobUuid?: ArenaUuid | null;
  titleKey: string;
  cancelButtonTextKey: string;
  // id of the callbacks (onCancel, onClose) registered outside of the store (see JobMonitorActions.start)
  callbacksId?: number;
  closeButtonTextKey: string;
  errors?: ArenaValidationFields;
  etaSeconds: number | null;
  messageKey?: string;
  messageParams?: Record<string, unknown>;
  progressPercent: number;
  // where this job's own 0-100% progress maps to within a larger multi-job operation (e.g.
  // auto-sync's zip preparation -> upload -> server-side processing chain, each a separate job
  // - see dataExportUtils.ts): [0, 100] (the default) for a job that isn't part of a chain,
  // so useJobMonitor's combinedProgressPercent then equals progressPercent unchanged
  progressRangeStart: number;
  progressRangeEnd: number;
  silent: boolean;
  status: JobStatus;
  showTransferStats: boolean;
  transferTotalBytes: number | null;
  transferSpeedBytesPerSec: number | null;
  transferSizeTextKey?: string | null;
  transferSpeedTextKey?: string | null;
  transferEtaTextKey?: string | null;
};
