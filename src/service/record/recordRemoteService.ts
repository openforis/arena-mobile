import { ArenaJobSerialized, ArenaUuid } from "@openforis/arena-core";
import { AxiosProgressEvent, AxiosResponse, CanceledError } from "axios";

import { Files, Functions, log, RNFileProcessor } from "utils";
import { HttpErrors } from "utils/HttpErrors";
import { RemoteService } from "../remote/remoteService";
import { RemoteRecordSummary } from "model/RecordSummary";
import { SurveyMobile } from "model/SurveyMobile";

type SurveyWithRemoteId = { remoteId?: number };

export type UploadProgress = { total: number; loaded: number };

// result of the server-side records export job
export type RecordsExportJobResult = { outputFileName: string };

// fallback used if no chunk size is provided - see settings:dataUploadChunkSizeKB
const DEFAULT_UPLOAD_CHUNK_SIZE = 2 * 1024 * 1024; // 2MB

const calculateUploadedBytes = ({
  chunk,
  uploadedChunkPercent,
  totalFileSize,
  chunkSize,
}: {
  chunk: number;
  uploadedChunkPercent: number;
  totalFileSize: number;
  chunkSize: number;
}): number => {
  const offset = Math.max(0, (chunk - 1) * chunkSize);
  const remainingBytes = Math.max(0, totalFileSize - offset);
  const currentChunkSize = Math.min(chunkSize, remainingBytes);
  const uploadedBytes = offset + uploadedChunkPercent * currentChunkSize;
  return Math.min(totalFileSize, uploadedBytes);
};

const fetchRecordsSummaries = async ({
  surveyRemoteId,
  cycle,
}: {
  surveyRemoteId: number | undefined;
  cycle: string | null | undefined;
}): Promise<RemoteRecordSummary[]> => {
  const { data } = await RemoteService.get(
    `api/survey/${surveyRemoteId}/records/summary`,
    { cycle },
  );
  const { list } = data;
  return list;
};

// For each given record uuid, the uuids of the files the server already has stored for it -
// used to skip re-uploading file content that hasn't changed. Returns an empty result (i.e.
// nothing gets skipped, every file is uploaded as before) if the server doesn't support this
// endpoint yet, so this stays compatible with older Arena servers.
const fetchFileUuidsByRecordUuid = async ({
  surveyRemoteId,
  recordUuids,
}: {
  surveyRemoteId: number | undefined;
  recordUuids: ArenaUuid[];
}): Promise<Record<string, string[]>> => {
  try {
    const { data } = await RemoteService.post<{
      fileUuidsByRecordUuid?: Record<ArenaUuid, ArenaUuid[]>;
    } | null>(`api/mobile/survey/${surveyRemoteId}/records/file-uuids`, {
      recordUuids,
    });
    return data?.fileUuidsByRecordUuid ?? {};
  } catch (error) {
    if (HttpErrors.isEndpointNotSupported(error)) {
      // expected with older servers - not worth a warning on every (auto-)sync
      log.debug(
        "file uuids by record uuid endpoint not supported by the server",
      );
    } else {
      log.warn(`error fetching file uuids by record uuid: ${error}`);
    }
    return {};
  }
};

// excludedFileUuids: files already in the device, whose content the server can leave out of the
// export (ignored by servers that don't support it: everything is included, as before)
const startExportRecords = async ({
  survey,
  cycle,
  recordUuids,
  excludedFileUuids = [],
}: {
  survey: SurveyWithRemoteId;
  cycle: string | undefined;
  recordUuids: ArenaUuid[];
  excludedFileUuids?: ArenaUuid[];
}): Promise<ArenaJobSerialized<RecordsExportJobResult>> => {
  const { remoteId: surveyRemoteId } = survey;
  const params = {
    cycle,
    recordUuids,
    ...(excludedFileUuids.length > 0 ? { excludedFileUuids } : {}),
  };

  const {
    data: { job },
  } = await RemoteService.post<{
    job: ArenaJobSerialized<RecordsExportJobResult>;
  }>(`api/survey/${surveyRemoteId}/records/export`, params);
  return job;
};

const downloadExportedRecordsFile = async ({
  survey,
  fileName,
}: {
  survey: SurveyWithRemoteId;
  fileName: string;
}): Promise<string> => {
  const { remoteId: surveyRemoteId } = survey;
  const fileUri = await RemoteService.getFileOrThrow(
    `api/survey/${surveyRemoteId}/records/export/download`,
    { fileName },
  );
  return fileUri;
};

const uploadRecords = ({
  survey,
  cycle,
  fileUri,
  fileId,
  startFromChunk,
  conflictResolutionStrategy,
  skipMissingFiles = false,
  chunkSize = DEFAULT_UPLOAD_CHUNK_SIZE,
  onChunkUploaded,
  onUploadProgress,
}: {
  survey: SurveyMobile;
  cycle: string;
  fileUri: string;
  fileId: string;
  startFromChunk?: number;
  conflictResolutionStrategy: string;
  skipMissingFiles?: boolean;
  chunkSize?: number;
  onChunkUploaded?: (chunk: number) => void;
  onUploadProgress: (progressEvent: UploadProgress) => void;
}): { promise: Promise<AxiosResponse>; cancel: () => void } => {
  const surveyRemoteId = survey.remoteId;
  let fileProcessor: RNFileProcessor<AxiosResponse> | undefined;

  const debouncedUploadProgress = Functions.throttle(
    ({ total, loaded }: UploadProgress) => {
      onUploadProgress({ total, loaded });
    },
    1000,
  );

  let lastRequestCancel: (() => void) | null = null;
  let chunkFileUri: string | undefined;
  const deleteChunkFile = async () => {
    if (chunkFileUri) await Files.del(chunkFileUri, true);
  };
  let end: (error: unknown, result?: AxiosResponse) => void = () => {};
  const promise = new Promise<AxiosResponse>((resolve, reject) => {
    let ended = false;
    end = (error, result) => {
      if (ended) return;
      ended = true;
      fileProcessor?.close();
      void deleteChunkFile();
      if (error) reject(error);
      else resolve(result!);
    };
    fileProcessor = new RNFileProcessor({
      fileId,
      filePath: fileUri,
      chunkProcessor: async ({
        chunk,
        content,
        totalChunks,
        totalFileSize,
      }) => {
        chunkFileUri = content.uri;
        if (chunk > totalChunks) {
          // e.g. retry after the last chunk was already uploaded
          throw new Error(`chunk ${chunk} out of range (${totalChunks})`);
        }
        log.debug(
          `Uploading chunk ${chunk} / ${totalChunks} for fileId ${fileId}`,
        );
        const params = {
          file: content,
          fileId,
          chunk,
          totalChunks,
          totalFileSize,
          cycle,
          conflictResolutionStrategy,
          skipMissingFiles,
        };
        const progressHandler = (progressEvent: AxiosProgressEvent) => {
          const { progress: uploadedChunkPercent } = progressEvent;
          const uploadedBytes = calculateUploadedBytes({
            chunk,
            uploadedChunkPercent: uploadedChunkPercent!,
            totalFileSize,
            chunkSize,
          });
          debouncedUploadProgress({
            total: totalFileSize,
            loaded: uploadedBytes,
          });
        };

        const { promise, cancel } =
          await RemoteService.postCancelableMultipartData(
            `api/mobile/survey/${surveyRemoteId}`,
            params,
            progressHandler,
          );
        lastRequestCancel = cancel;
        const result = await promise;
        onChunkUploaded?.(chunk);
        // only now: a failed chunk is sent again from this file
        await deleteChunkFile();
        return result;
      },
      onError: (error) => end(error),
      // without a result (empty file) nothing has been uploaded
      onComplete: (result) =>
        result
          ? end(null, result)
          : end(new Error(`nothing to upload in ${fileUri}`)),
      chunkSize,
      maxTryings: 2,
    });
    fileProcessor.start(startFromChunk);
  });
  return {
    promise,
    cancel: () => {
      lastRequestCancel?.();
      fileProcessor?.stop();
      end(new CanceledError());
    },
  };
};

export const RecordRemoteService = {
  fetchRecordsSummaries,
  fetchFileUuidsByRecordUuid,
  startExportRecords,
  downloadExportedRecordsFile,
  uploadRecords,
};
