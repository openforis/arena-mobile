import { PreviewMode, WebMessageEvent, WebWindow } from "utils";

import { PreviewOutgoingMessage } from "./previewProtocol";

const webWindow = WebWindow.get();

// the parent origin is required: it is set by Arena in the preview URL
const isEmbedded = (): boolean =>
  !!webWindow?.parent &&
  webWindow.parent !== webWindow &&
  !!PreviewMode.parentOrigin;

const postToParent = (message: PreviewOutgoingMessage) => {
  const { parentOrigin } = PreviewMode;
  if (!isEmbedded() || !parentOrigin) return;
  webWindow!.parent.postMessage(message, parentOrigin);
};

const isFromAllowedParent = (event: WebMessageEvent): boolean =>
  !!webWindow &&
  event.source === webWindow.parent &&
  !!PreviewMode.parentOrigin &&
  event.origin === PreviewMode.parentOrigin;

// parent window (Arena) embedding the web preview in an iframe
export const PreviewParentWindow = {
  webWindow,
  isEmbedded,
  postToParent,
  isFromAllowedParent,
};
