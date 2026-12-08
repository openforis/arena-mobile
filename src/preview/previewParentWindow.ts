import { PreviewMode, WebMessageEvent, WebWindow } from "utils";

import { PreviewOutgoingMessage } from "./previewProtocol";

const webWindow = WebWindow.get();

const isEmbedded = (): boolean =>
  !!webWindow?.parent && webWindow.parent !== webWindow;

const postToParent = (message: PreviewOutgoingMessage) => {
  if (!isEmbedded()) return;
  // no sensitive data sent: any parent origin is allowed unless restricted
  webWindow!.parent.postMessage(message, PreviewMode.parentOrigin ?? "*");
};

const isFromAllowedParent = (event: WebMessageEvent): boolean =>
  !!webWindow &&
  event.source === webWindow.parent &&
  (!PreviewMode.parentOrigin || event.origin === PreviewMode.parentOrigin);

// parent window (Arena) embedding the web preview in an iframe
export const PreviewParentWindow = {
  webWindow,
  isEmbedded,
  postToParent,
  isFromAllowedParent,
};
