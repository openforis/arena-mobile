import { RecordOrigin } from "model/RecordOrigin";

import { findLastModifiedRecord } from "./lastModifiedRecord";

const record = (
  uuid: string,
  dateModified: string | undefined,
  props: { origin?: RecordOrigin; readOnly?: boolean } = {},
) => ({ uuid, dateModified, origin: RecordOrigin.local, ...props });

describe("findLastModifiedRecord", () => {
  test("no records", () => {
    expect(findLastModifiedRecord([])).toBeNull();
  });

  test("record modified most recently", () => {
    const records = [
      record("a", "2026-11-28T10:00:00.000Z"),
      record("b", "2026-11-30T09:00:00.000Z"),
      record("c", "2026-11-29T18:00:00.000Z"),
    ];
    expect(findLastModifiedRecord(records)?.uuid).toBe("b");
  });

  test("records not in the device, read-only or without date are skipped", () => {
    const records = [
      record("a", "2026-11-28T10:00:00.000Z"),
      record("remote", "2026-11-30T09:00:00.000Z", {
        origin: RecordOrigin.remote,
      }),
      record("readOnly", "2026-11-30T10:00:00.000Z", { readOnly: true }),
      record("noDate", undefined),
    ];
    expect(findLastModifiedRecord(records)?.uuid).toBe("a");
  });
});
