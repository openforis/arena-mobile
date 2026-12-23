import { PreviewMode } from "utils";

import { PreviewParentWindow } from "./previewParentWindow";
import { PreviewItemImageMessage, PreviewMessageType } from "./previewProtocol";
import { ArenaUuid } from "@openforis/arena-core";

type ObjectUrlCreator = { createObjectURL?: (blob: object) => string };

// image files are not stored locally in preview mode: they are requested to the parent window (Arena)
const uriPromiseByFileUuid = new Map<ArenaUuid, Promise<string | null>>();
const resolveByFileUuid = new Map<ArenaUuid, (uri: string | null) => void>();

const createObjectUrl = (file: object): string | null =>
  (globalThis as { URL?: ObjectUrlCreator }).URL?.createObjectURL?.(file) ??
  null;

const fetchImageUri = (fileUuid: ArenaUuid): Promise<string | null> => {
  const cached = uriPromiseByFileUuid.get(fileUuid);
  if (cached) return cached;
  if (PreviewMode.isDemo || !PreviewParentWindow.isEmbedded()) {
    return Promise.resolve(null);
  }
  const uriPromise = new Promise<string | null>((resolve) =>
    resolveByFileUuid.set(fileUuid, resolve),
  );
  uriPromiseByFileUuid.set(fileUuid, uriPromise);
  PreviewParentWindow.postToParent({
    type: PreviewMessageType.itemImageRequest,
    fileUuid,
  });
  return uriPromise;
};

const onImageReceived = ({
  fileUuid,
  file,
}: Omit<PreviewItemImageMessage, "type">) => {
  const resolve = resolveByFileUuid.get(fileUuid);
  if (!resolve) return;
  resolveByFileUuid.delete(fileUuid);
  const uri = file ? createObjectUrl(file) : null;
  // not cached when missing: requested again next time (e.g. after the survey is reloaded)
  if (!uri) uriPromiseByFileUuid.delete(fileUuid);
  resolve(uri);
};

export const PreviewItemImages = {
  fetchImageUri,
  onImageReceived,
};
