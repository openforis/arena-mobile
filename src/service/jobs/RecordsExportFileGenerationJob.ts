import {
  ArenaExportFile,
  ArenaExportInfo,
  ArenaExportInfoFactory,
  DateFormats,
  Dates,
  NodeDefType,
  NodeDefs,
  Objects,
  Promises,
  Records,
  ArenaSurvey,
  Surveys,
  ArenaAnyNodeDef,
  ArenaUuid,
} from "@openforis/arena-core";

import { ArenaMobileRecord, JobMobile, RecordSummary } from "model";
import { RecordUtils } from "model/utils/RecordUtils";
import { Files, SystemUtils } from "utils";

import { RecordService } from "../record/recordService";
import { RecordFileService } from "../record/recordFileService";
import { RecordRemoteService } from "../record/recordRemoteService";
import { JobMobileContext } from "model/JobMobile";

const recordsExportFileNamePrefix = "arena_mobile_data_";

type ExportSurvey = ArenaSurvey & { remoteId?: number };

type FileNodeDef = ArenaAnyNodeDef;

// entry of the files summary file of the export
type ExportedRecordFile = {
  uuid: ArenaUuid;
  props: {
    name?: string;
    size?: number;
    nodeUuid: ArenaUuid;
    recordUuid: ArenaUuid;
  };
};

type RecordsExportFileGenerationJobContext = JobMobileContext & {
  survey: ExportSurvey;
  cycle: string;
  recordUuids: ArenaUuid[];
  // logged in user (empty when exporting only locally)
  user: { uuid?: ArenaUuid };
  // true only when this export is guaranteed to go straight to the remote server (e.g. the
  // "Send data" button, or an auto-sync upload) - see the already-uploaded-files skip below.
  // A locally exported/shared zip must always be self-contained, so it must always include
  // every file, regardless of what the server already has.
  onlyRemote?: boolean;
  // already fetched by the caller (see filesAlreadyOnServerByRecordUuid in execute)
  filesAlreadyOnServerByRecordUuid?: Record<ArenaUuid, string[]>;
};

// room for the records json files and the zip overhead
const DISK_SPACE_MARGIN = 50 * 1024 * 1024;

type RecordWithMissingFiles = { uuid: ArenaUuid; keysText: string };

export type RecordsExportFileGenerationJobResult = {
  outputFileUri?: string;
  recordsWithMissingFiles: RecordWithMissingFiles[];
};

export class RecordsExportFileGenerationJob extends JobMobile<
  RecordsExportFileGenerationJobContext,
  RecordsExportFileGenerationJobResult
> {
  outputFileUri?: string;
  recordsWithMissingFiles: RecordWithMissingFiles[] = [];

  constructor(context: RecordsExportFileGenerationJobContext) {
    super({ ...context, onlyRemote: context.onlyRemote ?? false });
  }

  override async execute() {
    const {
      survey,
      cycle,
      recordUuids,
      user,
      onlyRemote,
      filesAlreadyOnServerByRecordUuid: filesAlreadyOnServerByRecordUuidParam,
    } = this.context;
    const recordUuidsSet = new Set(recordUuids);

    this.logger.debug(
      `RecordsExportFileGenerationJob: starting (recordUuids=${recordUuids.length}, onlyRemote=${onlyRemote})`,
    );

    const tempFolderUri = await this.createTempFolder();
    this.logger.debug(
      `RecordsExportFileGenerationJob: temp folder created at ${tempFolderUri}`,
    );

    try {
      const tempRecordsFolderUri = Files.path(
        tempFolderUri,
        ArenaExportFile.recordsDir,
      );

      await Files.mkDir(tempRecordsFolderUri);

      const recordsSummary = await RecordService.fetchRecords({
        survey,
        cycle,
      });

      const recordsToExport = recordsSummary.filter((recordSummary) =>
        recordUuidsSet.has(recordSummary.uuid),
      );

      this.logger.debug(
        `RecordsExportFileGenerationJob: ${recordsToExport.length} of ${recordsSummary.length} local record(s) match the requested uuids`,
      );

      // set total
      this.total = recordsToExport.length;

      const tempRecordsSummaryJsonFileUri = Files.path(
        tempFolderUri,
        ArenaExportFile.records,
      );
      await Files.writeJsonToFile({
        content: recordsToExport.map(({ uuid, cycle }) => ({
          uuid,
          cycle,
        })),
        fileUri: tempRecordsSummaryJsonFileUri,
      });

      const nodeDefsFile = Object.values(survey.nodeDefs ?? {}).filter(
        (nodeDef) => NodeDefs.getType(nodeDef) === NodeDefType.file,
      );

      const tempFilesDirUri = Files.path(
        tempFolderUri,
        ArenaExportFile.filesDir,
      );
      await Files.mkDir(tempFilesDirUri);

      // uuids of files the server already has for each record, so their content can be left
      // out of the zip (the record's own json still references them) - saves re-uploading
      // file bytes that haven't changed since the last sync. Only done when this export is
      // guaranteed to go straight to that same remote server: a zip that might instead be
      // shared or kept as a local backup must always be self-contained.
      const filesAlreadyOnServerByRecordUuid: Record<ArenaUuid, string[]> =
        onlyRemote && !Objects.isEmpty(nodeDefsFile) && survey.remoteId
          ? (filesAlreadyOnServerByRecordUuidParam ??
            (await RecordRemoteService.fetchFileUuidsByRecordUuid({
              surveyRemoteId: survey.remoteId,
              recordUuids: recordsToExport.map((r) => r.uuid),
            })))
          : {};

      this.logger.debug(
        `RecordsExportFileGenerationJob: ${nodeDefsFile.length} file node def(s), already-on-server lookup done for ${Object.keys(filesAlreadyOnServerByRecordUuid).length} record(s)`,
      );

      if (!Objects.isEmpty(nodeDefsFile)) {
        await this.checkEnoughFreeDiskSpace({
          recordUuids: recordsToExport.map((r) => r.uuid),
          filesAlreadyOnServerByRecordUuid,
        });
      }

      const files: ExportedRecordFile[] = [];

      await Promises.each(
        recordsToExport,
        async (recordSummary) => {
          const recordFiles = await this.exportRecord({
            recordSummary,
            survey,
            user,
            tempFolderUri,
            nodeDefsFile,
            filesAlreadyOnServerByRecordUuid,
          });
          files.push(...recordFiles);

          this.incrementProcessedItems();
        },
        () => this.isCanceled(),
      );

      if (this.isCanceled()) {
        this.logger.debug(
          "RecordsExportFileGenerationJob: canceled before/during record export loop",
        );
        return;
      }

      // files summary file
      if (files.length > 0) {
        const tempFilesSummaryJsonFileUri = Files.path(
          tempFolderUri,
          ArenaExportFile.filesSummaries,
        );
        await Files.writeJsonToFile({
          content: files,
          fileUri: tempFilesSummaryJsonFileUri,
        });
      }

      if (this.isCanceled()) {
        this.logger.debug(
          "RecordsExportFileGenerationJob: canceled before writing info file",
        );
        return;
      }

      // info file
      await this.writeInfoFile({ tempFolderUri });

      if (this.isCanceled()) {
        this.logger.debug(
          "RecordsExportFileGenerationJob: canceled before zipping",
        );
        return;
      }

      // create output zip file
      const timestamp = Dates.format(new Date(), DateFormats.datetimeDefault);
      const outputFileName = `${recordsExportFileNamePrefix}${timestamp}.zip`;

      // store exported file in cache directory to allow sharing it later on
      this.outputFileUri = Files.path(Files.cacheDirectory, outputFileName);

      this.logger.debug(
        `RecordsExportFileGenerationJob: zipping ${tempFolderUri} to ${this.outputFileUri} (${files.length} file(s), ${recordsToExport.length} record(s))`,
      );
      await Files.zip(tempFolderUri, this.outputFileUri);
      this.logger.debug(
        "RecordsExportFileGenerationJob: zip created successfully",
      );
    } catch (error) {
      this.logger.error(`RecordsExportFileGenerationJob: failed: ${error}`);
      throw error;
    }
  }

  // writes one record's json (and, if the survey has file attributes, its files) into the
  // temp export folder; returns the record files to include in the export's files summary
  private async exportRecord({
    recordSummary,
    survey,
    user,
    tempFolderUri,
    nodeDefsFile,
    filesAlreadyOnServerByRecordUuid,
  }: {
    recordSummary: RecordSummary;
    survey: ExportSurvey;
    user: { uuid?: ArenaUuid };
    tempFolderUri: string;
    nodeDefsFile: FileNodeDef[];
    filesAlreadyOnServerByRecordUuid: Record<ArenaUuid, string[]>;
  }): Promise<ExportedRecordFile[]> {
    const { id: recordId, uuid } = recordSummary;
    const record = await RecordService.fetchRecord({ survey, recordId });
    if (!record.ownerUuid && user.uuid) {
      record.ownerUuid = user.uuid;
    }

    const tempRecordFileUri = Files.path(
      tempFolderUri,
      ArenaExportFile.record({ recordUuid: uuid }),
    );
    await Files.writeJsonToFile({
      content: RecordUtils.withNodesMetaHierarchy(record),
      fileUri: tempRecordFileUri,
    });

    if (Objects.isEmpty(nodeDefsFile)) return [];

    const alreadyUploadedFileUuids = new Set(
      filesAlreadyOnServerByRecordUuid[uuid] ?? [],
    );
    const { recordFiles, hasMissingFiles } = await this.writeRecordFiles({
      tempFolderUri,
      nodeDefsFile,
      record,
      alreadyUploadedFileUuids,
    });

    if (hasMissingFiles) {
      const keysText =
        RecordUtils.getRootEntityKeysFormatted({ survey, record })
          .filter(Boolean)
          .join(" - ") || uuid;
      this.recordsWithMissingFiles.push({ uuid, keysText });
    }

    return recordFiles;
  }

  // the files are copied into the temp folder and then zipped: they need twice their size
  private async checkEnoughFreeDiskSpace({
    recordUuids,
    filesAlreadyOnServerByRecordUuid,
  }: {
    recordUuids: ArenaUuid[];
    filesAlreadyOnServerByRecordUuid: Record<ArenaUuid, string[]>;
  }) {
    const filesSizeByRecordUuid = await RecordService.fetchRecordsFilesSize({
      surveyId: this.context.survey.id!,
      recordUuids,
      excludedFileUuidsByRecordUuid: filesAlreadyOnServerByRecordUuid,
    });
    const filesSize = Object.values(filesSizeByRecordUuid).reduce(
      (acc, size) => acc + size,
      0,
    );
    const requiredSpace = filesSize * 2 + DISK_SPACE_MARGIN;
    const freeSpace = await Files.getFreeDiskStorage();
    this.logger.debug(
      `RecordsExportFileGenerationJob: files size ${filesSize}, required space ${requiredSpace}, free space ${freeSpace}`,
    );
    if (requiredSpace > freeSpace) {
      this.throwError("notEnoughDiskSpace", {
        requiredSpace: Files.toHumanReadableFileSize(requiredSpace - freeSpace),
      });
    }
  }

  private async writeInfoFile({ tempFolderUri }: { tempFolderUri: string }) {
    const { survey, user } = this.context;

    const info: ArenaExportInfo = ArenaExportInfoFactory.createInstance({
      appInfo: await SystemUtils.getApplicationInfo(),
      survey: {
        name: Surveys.getName(survey),
        uuid: survey.uuid,
      },
      exportedByUserUuid: user?.uuid,
    });
    const infoJsonFileUri = Files.path(tempFolderUri, ArenaExportFile.info);
    await Files.writeJsonToFile({
      content: info,
      fileUri: infoJsonFileUri,
    });
  }

  async writeRecordFiles({
    tempFolderUri,
    nodeDefsFile,
    record,
    alreadyUploadedFileUuids = new Set<ArenaUuid>(),
  }: {
    tempFolderUri: string;
    nodeDefsFile: FileNodeDef[];
    record: ArenaMobileRecord;
    alreadyUploadedFileUuids?: Set<ArenaUuid>;
  }): Promise<{ recordFiles: ExportedRecordFile[]; hasMissingFiles: boolean }> {
    const { survey } = this.context;
    const surveyId = survey.id!;

    const nodesFile = nodeDefsFile.flatMap((nodeDefFile) =>
      Records.getNodesByDefUuid(nodeDefFile.uuid)(record),
    );

    const recordFiles: ExportedRecordFile[] = nodesFile
      .filter((nodeFile) => !!nodeFile.value)
      .map((nodeFile) => {
        const { fileName: name, fileSize: size, fileUuid } = nodeFile.value;
        return {
          uuid: fileUuid,
          props: {
            name,
            size,
            nodeUuid: nodeFile.uuid,
            recordUuid: record.uuid,
          },
        };
      });

    let hasMissingFiles = false;
    const exportedRecordFiles: ExportedRecordFile[] = [];

    // the server already has these exact file uuids stored: leave them out of the zip entirely
    // (record.json still references them) to save re-uploading unchanged file content
    const recordFilesToExport = recordFiles.filter(
      (recordFile) => !alreadyUploadedFileUuids.has(recordFile.uuid),
    );

    await Promises.each(recordFilesToExport, async (recordFile) => {
      const { uuid: fileUuid } = recordFile;

      const fileUri = RecordFileService.getRecordFileUri({
        surveyId,
        fileUuid,
      });
      if (await Files.exists(fileUri)) {
        const destUri = Files.path(
          tempFolderUri,
          ArenaExportFile.file({ fileUuid }),
        );
        await Files.copyFile({ from: fileUri, to: destUri });
        exportedRecordFiles.push(recordFile);
      } else {
        hasMissingFiles = true;
        this.logger.error(
          `File with uuid ${fileUuid} not found for record ${record.uuid}`,
        );
      }
    });

    return { recordFiles: exportedRecordFiles, hasMissingFiles };
  }

  override generateResult(): Promise<RecordsExportFileGenerationJobResult> {
    const { outputFileUri, recordsWithMissingFiles } = this;
    return Promise.resolve({ outputFileUri, recordsWithMissingFiles });
  }
}
