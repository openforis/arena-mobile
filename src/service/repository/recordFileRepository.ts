import { Files } from "utils";
import { isValidFileUuid } from "utils/isValidFileUuid";
import { GenericFileRepository } from "./genericFileRepository";
import { ArenaUuid } from "@openforis/arena-core";

const SURVEY_RECORD_FILES_DIR_NAME = "survey_record_files";

const getRecordFilesParentDirectoryUri = () =>
  `${GenericFileRepository.getDirUri(SURVEY_RECORD_FILES_DIR_NAME)}`;

const getRecordFilesParentDirectorySize = async () =>
  Files.getDirSize(getRecordFilesParentDirectoryUri());

const getRecordFileDirectoryUri = ({ surveyId }: { surveyId: number }) =>
  `${getRecordFilesParentDirectoryUri()}/${surveyId}`;

const getRecordFilesDirectorySize = async ({
  surveyId,
}: {
  surveyId: number;
}) => Files.getDirSize(getRecordFileDirectoryUri({ surveyId }));

const getRecordFileUri = ({
  surveyId,
  fileUuid,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
}) => `${getRecordFileDirectoryUri({ surveyId })}/${fileUuid}`;

// it comes from imported records: writing or deleting must not reach another folder
const assertValidFileUuid = (fileUuid: ArenaUuid) => {
  if (!isValidFileUuid(fileUuid)) {
    throw new Error(`invalid file uuid: ${fileUuid}`);
  }
};

const saveRecordFile = async ({
  surveyId,
  fileUuid,
  sourceFileUri,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
  sourceFileUri: string;
}) => {
  assertValidFileUuid(fileUuid);
  await GenericFileRepository.makeDirIfNotExists(
    getRecordFileDirectoryUri({ surveyId }),
  );

  const fileUriTarget = getRecordFileUri({ surveyId, fileUuid });

  await GenericFileRepository.copyFile({
    from: sourceFileUri,
    to: fileUriTarget,
  });
};

const recordFileMissing = async ({
  surveyId,
  fileUuid,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
}) => {
  if (!fileUuid) {
    return false;
  }
  const fileUri = getRecordFileUri({ surveyId, fileUuid });
  return !(await Files.exists(fileUri));
};

const deleteRecordFile = async ({
  surveyId,
  fileUuid,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
}) => {
  assertValidFileUuid(fileUuid);
  const fileUri = getRecordFileUri({ surveyId, fileUuid });
  await GenericFileRepository.deleteFile(fileUri);
};

const deleteSurveyRecordFiles = async ({ surveyId }: { surveyId: number }) =>
  Files.del(getRecordFileDirectoryUri({ surveyId }), true);

export const RecordFileRepository = {
  getRecordFilesParentDirectoryUri,
  getRecordFilesParentDirectorySize,
  getRecordFilesDirectorySize,
  getRecordFileUri,
  recordFileMissing,
  saveRecordFile,
  deleteRecordFile,
  deleteSurveyRecordFiles,
};
