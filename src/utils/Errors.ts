import { SystemError } from "@openforis/arena-core";
import type { i18n } from "i18next";

type SystemErrorJson = { key: string; params?: Record<string, any> | null };

type Translator = Pick<i18n, "t" | "exists">;

const appErrorsNamespace = "appErrors:";

const extractExpressions = (expressionsString: unknown): string | undefined => {
  if (typeof expressionsString !== "string") return undefined;
  try {
    const expressions: { expression?: string; applyIf?: string }[] =
      JSON.parse(expressionsString);
    return expressions
      .map(({ expression, applyIf }) =>
        [expression?.trim(), applyIf?.trim() ? `if ${applyIf.trim()}` : null]
          .filter(Boolean)
          .join(" "),
      )
      .join("; ");
  } catch {
    return expressionsString;
  }
};

// message of an error thrown by arena-core (e.g. "record.updateSelfAndDependentsDefaultValues"),
// with the message of the error that caused it (errorJson) as details
const getSystemErrorMessage = (
  { key, params }: SystemErrorJson,
  translator: Translator,
): string => {
  const { errorJson, error, expressionsString, ...otherParams } = params ?? {};
  let details: string | undefined;
  if (errorJson) {
    details = getSystemErrorMessage(errorJson, translator);
  } else if (typeof error === "string") {
    details = error;
  }
  const messageKey = `${appErrorsNamespace}${key}`;
  if (translator.exists(messageKey)) {
    return translator.t(messageKey, {
      ...otherParams,
      expressions: extractExpressions(expressionsString),
      details,
    });
  }
  const paramsString =
    Object.keys(otherParams).length > 0
      ? ` ${JSON.stringify(otherParams)}`
      : "";
  return [`${key}${paramsString}`, details].filter(Boolean).join(": ");
};

const getErrorMessage = (error: unknown, translator?: Translator): string => {
  if (translator && error instanceof SystemError) {
    return getSystemErrorMessage(error, translator);
  }
  if (typeof error === "string") {
    return error;
  } else if (error instanceof Error) {
    return error.message;
  } else {
    return String(error);
  }
};

export const Errors = {
  getErrorMessage,
};
