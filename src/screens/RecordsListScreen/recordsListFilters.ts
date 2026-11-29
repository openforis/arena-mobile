import { Validations } from "@openforis/arena-core";

// not from "model": its index imports native modules (unit tests)
import type { ArenaMobileRecord } from "model/ArenaMobileRecord";
import { RecordOrigin } from "model/RecordOrigin";

// upload state known from the device data only, without asking the server
export enum RecordUploadState {
  notUploaded = "notUploaded",
  uploaded = "uploaded",
  modifiedAfterUpload = "modifiedAfterUpload",
}

type RecordForUploadState = Pick<
  ArenaMobileRecord,
  "dateModified" | "dateModifiedSynced" | "dateSynced" | "origin" | "readOnly"
>;

const toTime = (date: string | Date | null | undefined): number | null =>
  date ? new Date(date).getTime() : null;

export const determineRecordUploadState = (
  record: RecordForUploadState,
): RecordUploadState | null => {
  // downloaded from the server and not modified, or not uploadable
  if (record.origin !== RecordOrigin.local || record.readOnly) return null;

  const dateModified = toTime(record.dateModified);
  // local dateModified when last synced (both local clock)
  const dateModifiedSynced = toTime(record.dateModifiedSynced);
  if (dateModifiedSynced !== null) {
    return dateModified === dateModifiedSynced
      ? RecordUploadState.uploaded
      : RecordUploadState.modifiedAfterUpload;
  }
  // synced by an older version of the app (no dateModifiedSynced)
  const dateSynced = toTime(record.dateSynced);
  if (dateSynced !== null) {
    return dateModified !== null && dateModified > dateSynced
      ? RecordUploadState.modifiedAfterUpload
      : RecordUploadState.uploaded;
  }
  return RecordUploadState.notUploaded;
};

export enum RecordsListFilter {
  toSend = "toSend",
  withErrors = "withErrors",
  modifiedToday = "modifiedToday",
}

type RecordForFilter = RecordForUploadState &
  Pick<ArenaMobileRecord, "validation">;

const isSameDay = (date: Date, other: Date) =>
  date.getFullYear() === other.getFullYear() &&
  date.getMonth() === other.getMonth() &&
  date.getDate() === other.getDate();

const predicateByFilter: Record<
  RecordsListFilter,
  (record: RecordForFilter, now: Date) => boolean
> = {
  [RecordsListFilter.toSend]: (record) => {
    const uploadState = determineRecordUploadState(record);
    return (
      uploadState === RecordUploadState.notUploaded ||
      uploadState === RecordUploadState.modifiedAfterUpload
    );
  },
  [RecordsListFilter.withErrors]: (record) =>
    Validations.getErrorsCount(Validations.getValidation(record)) > 0,
  [RecordsListFilter.modifiedToday]: (record, now) =>
    !!record.dateModified && isSameDay(new Date(record.dateModified), now),
};

// records matching all the given filters
export const filterRecords = <T extends RecordForFilter>({
  records,
  filters,
  now = new Date(),
}: {
  records: T[];
  filters: RecordsListFilter[];
  now?: Date;
}): T[] =>
  filters.length === 0
    ? records
    : records.filter((record) =>
        filters.every((filter) => predicateByFilter[filter](record, now)),
      );

export const countRecordsByFilter = ({
  records,
  filters,
  now = new Date(),
}: {
  records: RecordForFilter[];
  filters: RecordsListFilter[];
  now?: Date;
}): Record<string, number> =>
  Object.fromEntries(
    filters.map((filter) => [
      filter,
      records.filter((record) => predicateByFilter[filter](record, now)).length,
    ]),
  );
