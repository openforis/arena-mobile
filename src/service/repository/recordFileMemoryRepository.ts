import { ArenaUuid } from "@openforis/arena-core";

// record files kept in memory (web preview mode, no file system): picked files are referenced by their (blob/data) URI
const fileUriByKey = new Map<string, string>();

const toKey = ({
  surveyId,
  fileUuid,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
}) => `${surveyId}/${fileUuid}`;

const getRecordFilesParentDirectoryUri = () => "";

// same async API as RecordFileRepository
const getRecordFilesParentDirectorySize = (): Promise<number> =>
  Promise.resolve(0);

const getRecordFilesDirectorySize = (_params: {
  surveyId: number;
}): Promise<number> => Promise.resolve(0);

const getRecordFileUri = (params: { surveyId: number; fileUuid: ArenaUuid }) =>
  fileUriByKey.get(toKey(params)) ?? "";

const saveRecordFile = ({
  surveyId,
  fileUuid,
  sourceFileUri,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
  sourceFileUri: string;
}): Promise<void> => {
  fileUriByKey.set(toKey({ surveyId, fileUuid }), sourceFileUri);
  return Promise.resolve();
};

const recordFileMissing = (params: {
  surveyId: number;
  fileUuid: ArenaUuid;
}): Promise<boolean> =>
  Promise.resolve(!!params.fileUuid && !fileUriByKey.has(toKey(params)));

const deleteRecordFile = (params: {
  surveyId: number;
  fileUuid: ArenaUuid;
}): Promise<void> => {
  fileUriByKey.delete(toKey(params));
  return Promise.resolve();
};

const deleteSurveyRecordFiles = ({
  surveyId,
}: {
  surveyId: number;
}): Promise<void> => {
  for (const key of fileUriByKey.keys()) {
    if (key.startsWith(`${surveyId}/`)) fileUriByKey.delete(key);
  }
  return Promise.resolve();
};

export const RecordFileMemoryRepository = {
  getRecordFilesParentDirectoryUri,
  getRecordFilesParentDirectorySize,
  getRecordFilesDirectorySize,
  getRecordFileUri,
  recordFileMissing,
  saveRecordFile,
  deleteRecordFile,
  deleteSurveyRecordFiles,
};
