import {
  ArenaExportFile,
  ArenaRecord,
  Promises,
  ArenaUuid,
} from "@openforis/arena-core";

import { JobMobile } from "model";
import { ArrayUtils, Files } from "utils";
import { isValidFileUuid } from "utils/isValidFileUuid";

import { RecordService } from "../../record/recordService";
import { RecordsAndFilesImportJobContext } from "./RecordsAndFilesImportJobContext";

export type RecordsImportJobResult = {
  insertedRecords?: number;
  updatedRecords?: number;
};

export class RecordsImportJob extends JobMobile<
  RecordsAndFilesImportJobContext,
  RecordsImportJobResult
> {
  insertedRecords?: number;
  updatedRecords?: number;
  override async execute() {
    const { survey, unzippedFolderUri, overwriteExistingRecords } =
      this.context;

    const fileRecordsSummaryJsonUri = Files.path(
      unzippedFolderUri,
      ArenaExportFile.records,
    );
    const fileRecordsSummaryObj = await Files.readJsonFromFile({
      fileUri: fileRecordsSummaryJsonUri,
    });

    if (!fileRecordsSummaryObj) {
      return;
    }

    const fileRecordsSummary = fileRecordsSummaryObj as { uuid: ArenaUuid }[];

    this.total = fileRecordsSummary.length;
    this.insertedRecords = 0;
    this.updatedRecords = 0;

    const recordsSummary = await RecordService.fetchRecords({
      survey,
      onlyLocal: false,
    });
    const recordsSummaryByUuid = ArrayUtils.indexByUuid(recordsSummary);

    await Promises.each(
      fileRecordsSummary,
      async (recordUuidAndCycle) => {
        const { uuid: recordUuid } = recordUuidAndCycle;
        const record = await this.readRecord(recordUuid);
        const existingRecordSummary = recordsSummaryByUuid[recordUuid];
        if (!existingRecordSummary) {
          await this.insertRecord(record);
        } else if (overwriteExistingRecords) {
          await this.updateRecord(record);
        }
        this.incrementProcessedItems();
      },
      () => this.isCancelRequestedOrNotRunning(),
    );
  }

  private async readRecord(recordUuid: ArenaUuid): Promise<ArenaRecord> {
    const { survey, unzippedFolderUri } = this.context;
    const contentPath = Files.path(
      unzippedFolderUri,
      ArenaExportFile.record({ recordUuid }),
    );
    const recordObj = await Files.readJsonFromFile({ fileUri: contentPath });
    if (!recordObj)
      throw new Error(`missing file in archive for record ${recordUuid}`);
    const record = recordObj as ArenaRecord;
    if (record.surveyUuid && record.surveyUuid !== survey.uuid)
      throw new Error(
        `this record cannot be imported in the current survey; it has been created with another one;`,
      );
    for (const node of Object.values(record.nodes ?? {})) {
      const fileUuid = (node.value as { fileUuid?: ArenaUuid } | undefined)
        ?.fileUuid;
      if (fileUuid && !isValidFileUuid(fileUuid))
        throw new Error(
          `invalid file uuid in record ${recordUuid}: ${fileUuid}`,
        );
    }
    return record;
  }

  private shouldKeepLocalOrigin(recordUuid: ArenaUuid): boolean {
    const { mergeKeepLocalOriginRecordUuids = [] } = this.context;
    return mergeKeepLocalOriginRecordUuids.includes(recordUuid);
  }

  private async insertRecord(record: ArenaRecord) {
    const { survey } = this.context;
    await RecordService.insertRecord({ survey, record });
    if (this.shouldKeepLocalOrigin(record.uuid)) {
      await RecordService.updateRecordsDateModifiedSynced({
        surveyId: survey.id,
        dateModifiedByUuid: { [record.uuid]: record.dateModified },
      });
      // stamp the sync baseline, so the next status check doesn't see it as modified locally
      await RecordService.updateRecordsDateModifiedRemote({
        surveyId: survey.id,
        dateModifiedRemoteByUuid: { [record.uuid]: record.dateModified },
      });
      await RecordService.updateRecordsDateSync({
        surveyId: survey.id,
        recordUuids: [record.uuid],
      });
    }
    this.insertedRecords!++;
  }

  private async updateRecord(record: ArenaRecord) {
    const { survey } = this.context;
    if (this.shouldKeepLocalOrigin(record.uuid)) {
      await RecordService.updateRecordWithContentMergedFromRemote({
        survey,
        record,
      });
    } else {
      await RecordService.updateRecordWithContentFetchedRemotely({
        survey,
        record,
      });
    }
    this.updatedRecords!++;
  }

  override generateResult(): Promise<RecordsImportJobResult> {
    const { insertedRecords, updatedRecords } = this;
    return Promise.resolve({ insertedRecords, updatedRecords });
  }
}
