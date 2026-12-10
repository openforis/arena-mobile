import { ungzip } from "pako";

import { APIUtils } from "./apiUtils";

describe("APIUtils.toGzippedJson", () => {
  it("gzips the JSON of the object into a standalone ArrayBuffer", () => {
    const data = { excludedFileUuids: ["a", "b", "c"] };
    const body = APIUtils.toGzippedJson(data);

    expect(body).toBeInstanceOf(ArrayBuffer);
    const json = ungzip(new Uint8Array(body), { to: "string" });
    expect(JSON.parse(json)).toEqual(data);
  });
});
