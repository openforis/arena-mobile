import { isLoaded as isFontLoaded } from "expo-font";
import { useCallback, useEffect, useState } from "react";

import { LanguageCode } from "@openforis/arena-core";

import { AppLogo } from "appComponents/AppLogo";
import { Text, VView } from "components";
import {
  DataEntryActions,
  SettingsActions,
  SurveySliceActions,
  useAppDispatch,
} from "state";
import { log, PreviewMode, WebMessageEvent } from "utils";

import { PreviewItemImages } from "./previewItemImages";
import { PreviewParentWindow } from "./previewParentWindow";
import {
  PreviewMessageType,
  PreviewProtocol,
  PreviewSurveyMessage,
} from "./previewProtocol";
import { usePreviewDeviceInfo } from "./usePreviewDeviceInfo";
import "./preview.css";
import styles from "./styles";

// inlineRequires defers the registration of the fonts loader: without it, the icons font is not loaded
isFontLoaded("MaterialDesignIcons");

type PreviewParams = Omit<PreviewSurveyMessage, "type">;

const { postToParent, isFromAllowedParent, webWindow } = PreviewParentWindow;

type Props = {
  children?: React.ReactNode;
};

// replaces AppInitializer in web preview mode: waits for the survey sent by the parent window (Arena)
export const PreviewInitializer = ({ children }: Props) => {
  const dispatch = useAppDispatch();
  usePreviewDeviceInfo();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // survey to load: children are unmounted first, their selectors would fail while the record is replaced
  const [pendingPreview, setPendingPreview] = useState<PreviewParams | null>(
    () =>
      PreviewMode.isDemo
        ? { survey: require("../service/survey/demoSurvey/demoSurvey.json") }
        : null,
  );

  const startPreview = useCallback(
    ({ survey, lang, cycle }: PreviewParams) =>
      dispatch(DataEntryActions.startPreview({ survey, lang, cycle })).then(
        () => {
          setError(null);
          setReady(true);
        },
        (err: unknown) => {
          log.error("Error starting survey preview", err);
          const message = String(
            (err as { message?: unknown } | null | undefined)?.message ?? err,
          );
          setError(message);
          postToParent({ type: PreviewMessageType.error, message });
        },
      ),
    [dispatch],
  );

  // before the preview starts (effects run in order): e.g. item images are shown by default
  useEffect(() => {
    dispatch(SettingsActions.initDefaultSettings());
  }, [dispatch]);

  useEffect(() => {
    if (!pendingPreview) return;
    startPreview(pendingPreview).finally(() => setPendingPreview(null));
  }, [pendingPreview, startPreview]);

  useEffect(() => {
    if (!webWindow || PreviewMode.isDemo) return;
    const onMessage = (event: WebMessageEvent) => {
      if (!isFromAllowedParent(event)) return;
      const { data } = event;
      if (PreviewProtocol.isPreviewSurveyMessage(data)) {
        const { survey, lang, cycle } = data;
        setReady(false);
        setPendingPreview({ survey, lang, cycle });
      } else if (PreviewProtocol.isPreviewLangMessage(data)) {
        dispatch(
          SurveySliceActions.currentSurveyPreferredLanguageSet(
            data.lang as LanguageCode,
          ),
        );
      } else if (PreviewProtocol.isPreviewItemImageMessage(data)) {
        PreviewItemImages.onImageReceived(data);
      }
    };
    webWindow.addEventListener("message", onMessage);
    postToParent({ type: PreviewMessageType.ready });
    return () => webWindow.removeEventListener("message", onMessage);
  }, [dispatch]);

  if (ready && !pendingPreview) {
    return children;
  }
  return (
    <VView opaque style={styles.container}>
      <AppLogo style={styles.logo} />
      {error ? (
        <Text textKey="app:preview.error" textParams={{ error }} />
      ) : (
        <Text textKey="app:preview.waitingForSurvey" variant="labelLarge" />
      )}
    </VView>
  );
};
