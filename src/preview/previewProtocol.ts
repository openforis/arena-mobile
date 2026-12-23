import { ArenaSurvey, ArenaUuid } from "@openforis/arena-core";

const prefix = "arenaMobilePreview/";

export const PreviewMessageType = {
  ready: `${prefix}ready`,
  survey: `${prefix}survey`,
  lang: `${prefix}lang`,
  error: `${prefix}error`,
  // category item / taxon image file requested to the parent window (the preview cannot call the Arena API)
  itemImageRequest: `${prefix}itemImageRequest`,
  itemImage: `${prefix}itemImage`,
} as const;

export type PreviewSurveyMessage = {
  type: typeof PreviewMessageType.survey;
  survey: ArenaSurvey;
  lang?: string;
  cycle?: string;
};

// changes the language without creating a new record
export type PreviewLangMessage = {
  type: typeof PreviewMessageType.lang;
  lang: string;
};

// file is a Blob, null if it cannot be loaded
export type PreviewItemImageMessage = {
  type: typeof PreviewMessageType.itemImage;
  fileUuid: ArenaUuid;
  file: object | null;
};

export type PreviewOutgoingMessage =
  | { type: typeof PreviewMessageType.ready }
  | { type: typeof PreviewMessageType.error; message: string }
  | { type: typeof PreviewMessageType.itemImageRequest; fileUuid: ArenaUuid };

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

const isOptionalString = (value: unknown): boolean =>
  value === undefined || value === null || isNonEmptyString(value);

const isSurvey = (value: unknown): value is ArenaSurvey => {
  const survey = value as ArenaSurvey | null;
  return (
    !!survey &&
    typeof survey === "object" &&
    isNonEmptyString(survey.uuid) &&
    !!survey.nodeDefs &&
    typeof survey.nodeDefs === "object"
  );
};

const isPreviewSurveyMessage = (
  data: unknown,
): data is PreviewSurveyMessage => {
  const message = data as PreviewSurveyMessage | null;
  return (
    !!message &&
    typeof message === "object" &&
    message.type === PreviewMessageType.survey &&
    isSurvey(message.survey) &&
    isOptionalString(message.lang) &&
    isOptionalString(message.cycle)
  );
};

const isPreviewLangMessage = (data: unknown): data is PreviewLangMessage => {
  const message = data as PreviewLangMessage | null;
  return (
    !!message &&
    typeof message === "object" &&
    message.type === PreviewMessageType.lang &&
    isNonEmptyString(message.lang)
  );
};

const isPreviewItemImageMessage = (
  data: unknown,
): data is PreviewItemImageMessage => {
  const message = data as PreviewItemImageMessage | null;
  return (
    !!message &&
    typeof message === "object" &&
    message.type === PreviewMessageType.itemImage &&
    isNonEmptyString(message.fileUuid) &&
    (message.file === null || typeof message.file === "object")
  );
};

export const PreviewProtocol = {
  isPreviewItemImageMessage,
  isPreviewLangMessage,
  isPreviewSurveyMessage,
};
