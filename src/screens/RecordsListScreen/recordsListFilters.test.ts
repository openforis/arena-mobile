import { RecordOrigin } from "model/RecordOrigin";

import {
  countRecordsByFilter,
  determineRecordUploadState,
  filterRecords,
  RecordsListFilter,
  RecordUploadState,
} from "./recordsListFilters";

const d1 = "2026-11-28T10:00:00.000Z";
const d2 = "2026-11-29T10:00:00.000Z";
const today = new Date(d2);

const errorsValidation = (errors: number) =>
  ({
    valid: errors === 0,
    errors: [],
    warnings: [],
    counts: { errors },
  }) as never;

describe("determineRecordUploadState", () => {
  test("not applicable to records from the server or read-only", () => {
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.remote,
        dateModified: d1,
      }),
    ).toBeNull();
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        readOnly: true,
        dateModified: d1,
      }),
    ).toBeNull();
  });

  test("never synced", () => {
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        dateModified: d1,
      }),
    ).toBe(RecordUploadState.notUploaded);
  });

  test("synced and not modified since", () => {
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        dateModified: d1,
        dateModifiedSynced: d1,
        dateSynced: d2,
      }),
    ).toBe(RecordUploadState.uploaded);
  });

  test("modified after the sync", () => {
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        dateModified: d2,
        dateModifiedSynced: d1,
        dateSynced: d1,
      }),
    ).toBe(RecordUploadState.modifiedAfterUpload);
  });

  test("synced by an older app version: compared with the sync date", () => {
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        dateModified: d1,
        dateSynced: d2,
      }),
    ).toBe(RecordUploadState.uploaded);
    expect(
      determineRecordUploadState({
        origin: RecordOrigin.local,
        dateModified: d2,
        dateSynced: d1,
      }),
    ).toBe(RecordUploadState.modifiedAfterUpload);
  });
});

describe("filterRecords", () => {
  const notSent = {
    uuid: "1",
    origin: RecordOrigin.local,
    dateModified: d2,
    validation: errorsValidation(2),
  };
  const sent = {
    uuid: "2",
    origin: RecordOrigin.local,
    dateModified: d1,
    dateModifiedSynced: d1,
    validation: errorsValidation(0),
  };
  const fromServer = {
    uuid: "3",
    origin: RecordOrigin.remote,
    dateModified: d1,
    validation: errorsValidation(1),
  };
  const records = [notSent, sent, fromServer];

  test("no filters", () => {
    expect(filterRecords({ records, filters: [], now: today })).toBe(records);
  });

  test("single filter", () => {
    expect(
      filterRecords({
        records,
        filters: [RecordsListFilter.toSend],
        now: today,
      }),
    ).toEqual([notSent]);
    expect(
      filterRecords({
        records,
        filters: [RecordsListFilter.withErrors],
        now: today,
      }),
    ).toEqual([notSent, fromServer]);
  });

  test("filters are combined (all must match)", () => {
    expect(
      filterRecords({
        records,
        filters: [
          RecordsListFilter.withErrors,
          RecordsListFilter.modifiedToday,
        ],
        now: today,
      }),
    ).toEqual([notSent]);
  });

  test("counts by filter", () => {
    expect(
      countRecordsByFilter({
        records,
        filters: Object.values(RecordsListFilter),
        now: today,
      }),
    ).toEqual({ toSend: 1, withErrors: 2, modifiedToday: 1 });
  });
});
