import { gunzipSync, strFromU8 } from "fflate";

import { APIUtils } from "./apiUtils";

describe("APIUtils.toGzippedJson", () => {
  it("gzips the JSON of the object into a standalone ArrayBuffer", () => {
    const data = { excludedFileUuids: ["a", "b", "c"] };
    const body = APIUtils.toGzippedJson(data);

    expect(body).toBeInstanceOf(ArrayBuffer);
    const json = strFromU8(gunzipSync(new Uint8Array(body)));
    expect(JSON.parse(json)).toEqual(data);
  });
});
