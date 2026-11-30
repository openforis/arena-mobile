import { useCallback, useMemo } from "react";
import { useNavigator } from "navigation/navigator";

import { NodeDefs, Objects, Surveys } from "@openforis/arena-core";

import { useAsyncValueEffect } from "hooks";
import { useTranslation } from "localization";
import { RecordUtils } from "model";
import type { RecordSummaryWithSyncStatus } from "model";
import { PreferencesService } from "service";
import { DataEntryActions, SurveySelectors, useAppDispatch } from "state";
import { log } from "utils";

import { findLastModifiedRecord } from "./lastModifiedRecord";
import { formatDateToDateTimeDisplay } from "./recordsVisualizerFields";

// the record modified most recently, to open it again on the last edited page
export const useContinueLastRecord = ({
  records,
}: {
  records: RecordSummaryWithSyncStatus[];
}) => {
  const navigator = useNavigator();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const survey = SurveySelectors.useCurrentSurvey();
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();

  const lastRecord = useMemo(() => findLastModifiedRecord(records), [records]);
  const surveyId = survey?.id;

  // lastRecord changes every time the records are reloaded (e.g. back from the editor, where
  // the last edited page could have changed)
  const fetchLastEditedPage = useCallback(
    () =>
      lastRecord
        ? PreferencesService.getSurveyRecordLastEditedPage(
            surveyId!,
            lastRecord.id!,
          )
        : Promise.resolve(undefined),
    [lastRecord, surveyId],
  );

  const [lastEditedPage] = useAsyncValueEffect(
    fetchLastEditedPage,
    [fetchLastEditedPage],
    {
      enabled: surveyId !== undefined && !!lastRecord,
      initialValue: undefined,
      onError: (error) =>
        log.warn(`error fetching the last edited page: ${error}`),
    },
  );

  const keysText = useMemo(() => {
    if (!lastRecord || !survey) return "";
    const valuesByKey = RecordUtils.getRecordSummaryValuesByKeyFormatted({
      survey,
      lang,
      recordSummary: lastRecord,
      t,
    });
    return Object.values(valuesByKey)
      .filter((value) => Objects.isNotEmpty(value))
      .join(" · ");
  }, [lang, lastRecord, survey, t]);

  // the root page is not shown: the record is opened there anyway
  const pageLabel = useMemo(() => {
    if (!survey || !lastEditedPage) return null;
    const entityDef = Surveys.findNodeDefByUuid({
      survey,
      uuid: lastEditedPage.entityDefUuid,
    });
    if (!entityDef || NodeDefs.isRoot(entityDef)) return null;
    return NodeDefs.getLabelOrName(entityDef, lang);
  }, [lang, lastEditedPage, survey]);

  const onPress = useCallback(() => {
    if (!lastRecord) return;
    dispatch(
      DataEntryActions.fetchAndEditRecord({
        navigator,
        recordSummary: lastRecord,
        resumeLastEditedPageWithoutConfirm: true,
      }),
    );
  }, [dispatch, lastRecord, navigator]);

  if (!lastRecord) return null;

  return {
    dateText: formatDateToDateTimeDisplay(lastRecord.dateModified) ?? "",
    keysText,
    onPress,
    pageLabel,
  };
};
