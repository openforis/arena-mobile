// not from "model": its index imports native modules (unit tests)
import type { ArenaMobileRecord } from "model/ArenaMobileRecord";
import { RecordOrigin } from "model/RecordOrigin";

type RecordForLastModified = Pick<
  ArenaMobileRecord,
  "dateModified" | "origin" | "readOnly"
>;

const toTime = (date: string | Date | undefined): number =>
  date ? new Date(date).getTime() : Number.NaN;

// the record in the device that can be edited, modified most recently
export const findLastModifiedRecord = <T extends RecordForLastModified>(
  records: T[],
): T | null =>
  records.reduce<T | null>((last, record) => {
    if (record.origin !== RecordOrigin.local || record.readOnly) return last;
    const time = toTime(record.dateModified);
    if (Number.isNaN(time)) return last;
    return !last || time > toTime(last.dateModified) ? record : last;
  }, null);
