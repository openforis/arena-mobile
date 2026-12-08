import { PreviewMessageType, PreviewProtocol } from "./previewProtocol";

const survey = { uuid: "survey-uuid", nodeDefs: {} };

describe("PreviewProtocol.isPreviewSurveyMessage", () => {
  test("accepts a survey message", () => {
    expect(
      PreviewProtocol.isPreviewSurveyMessage({
        type: PreviewMessageType.survey,
        survey,
        lang: "en",
        cycle: "0",
      }),
    ).toBe(true);
  });

  test("accepts a survey message without lang and cycle", () => {
    expect(
      PreviewProtocol.isPreviewSurveyMessage({
        type: PreviewMessageType.survey,
        survey,
      }),
    ).toBe(true);
  });

  test.each([
    ["null", null],
    ["a string", "arenaMobilePreview/survey"],
    ["another message type", { type: PreviewMessageType.ready, survey }],
    ["a missing survey", { type: PreviewMessageType.survey }],
    [
      "a survey without uuid",
      { type: PreviewMessageType.survey, survey: { nodeDefs: {} } },
    ],
    [
      "a survey without node defs",
      { type: PreviewMessageType.survey, survey: { uuid: "survey-uuid" } },
    ],
    ["an invalid lang", { type: PreviewMessageType.survey, survey, lang: 1 }],
  ])("rejects %s", (_description, data) => {
    expect(PreviewProtocol.isPreviewSurveyMessage(data)).toBe(false);
  });
});

describe("PreviewProtocol.isPreviewLangMessage", () => {
  test("accepts a lang message", () => {
    expect(
      PreviewProtocol.isPreviewLangMessage({
        type: PreviewMessageType.lang,
        lang: "fr",
      }),
    ).toBe(true);
  });

  test.each([
    ["a missing lang", { type: PreviewMessageType.lang }],
    ["an empty lang", { type: PreviewMessageType.lang, lang: "" }],
    ["a survey message", { type: PreviewMessageType.survey, lang: "fr" }],
  ])("rejects %s", (_description, data) => {
    expect(PreviewProtocol.isPreviewLangMessage(data)).toBe(false);
  });
});

describe("PreviewProtocol.isPreviewItemImageMessage", () => {
  test.each([
    ["with a file", { fileUuid: "file-uuid", file: {} }],
    ["without a file", { fileUuid: "file-uuid", file: null }],
  ])("accepts an item image message %s", (_description, data) => {
    expect(
      PreviewProtocol.isPreviewItemImageMessage({
        type: PreviewMessageType.itemImage,
        ...data,
      }),
    ).toBe(true);
  });

  test.each([
    ["a missing file uuid", { type: PreviewMessageType.itemImage, file: {} }],
    [
      "a string file",
      { type: PreviewMessageType.itemImage, fileUuid: "uuid", file: "data" },
    ],
    [
      "a request message",
      { type: PreviewMessageType.itemImageRequest, fileUuid: "uuid" },
    ],
  ])("rejects %s", (_description, data) => {
    expect(PreviewProtocol.isPreviewItemImageMessage(data)).toBe(false);
  });
});
