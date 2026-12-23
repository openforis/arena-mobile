import { useCallback, useMemo } from "react";
import { useNavigator } from "navigation/navigator";

import {
  Button,
  DataVisualizer,
  DataVisualizerCellProps,
  DataVisualizerField,
  HView,
  Icon,
  LoadingIcon,
  Text,
  VView,
} from "components";
import { SurveyService } from "service";
import {
  ScreenViewMode,
  SurveySummaryLocal,
  SurveySummaryRemote,
  UpdateStatus,
} from "model";
import {
  SurveyActions,
  ScreenOptionsSelectors,
  SurveySelectors,
  useConfirm,
  useAppDispatch,
} from "state";
import { ArrayUtils } from "utils";

import { SurveyDatePublishedCell, SurveyDescriptionCell } from "./SurveyCells";
import { SurveyStatusCell, SurveyStatusItem } from "./SurveyStatusCell";
import { determineLocalSurveyStatus } from "./surveyLoadStatus";

import styles from "./styles";
import { statusColors } from "theme/statusColors";

type SurveyLocalItem = SurveyStatusItem &
  SurveySummaryLocal & {
    labelOrName: string;
    // the local date_modified column stores the date published
    datePublished: string;
  };

const CurrentSurveyBadge = ({
  item,
}: DataVisualizerCellProps<SurveyLocalItem>) => {
  const currentSurveyId = SurveySelectors.useCurrentSurveyId();
  if (item.id !== currentSurveyId) return null;
  return (
    <HView style={styles.currentSurveyBadge}>
      <Icon source="check-circle" color={statusColors.success} />
      <Text textKey="surveys:currentSurvey" variant="labelMedium" />
    </HView>
  );
};

const LoadingStatusCell = (
  _props: DataVisualizerCellProps<SurveyLocalItem>,
) => <LoadingIcon />;

type Props = {
  // all the surveys in the device (to tell "no surveys" apart from "no surveys matching the search")
  allSurveysCount: number;
  onDeleted: () => Promise<void>;
  onRetryRemoteFetchPress: () => void;
  onShowRemoteSurveysPress: () => void;
  // error fetching the surveys from the server: the update status can't be determined
  remoteErrorKey: string | null;
  remoteFetched: boolean;
  remoteLoading: boolean;
  remoteSurveys: SurveySummaryRemote[];
  setLoading: (loading: boolean) => void;
  surveys: SurveySummaryLocal[];
};

export const SurveysListLocalTab = (props: Props) => {
  const {
    allSurveysCount,
    onDeleted,
    onRetryRemoteFetchPress,
    onShowRemoteSurveysPress,
    remoteErrorKey,
    remoteFetched,
    remoteLoading,
    remoteSurveys,
    setLoading,
    surveys,
  } = props;

  const navigator = useNavigator();
  const dispatch = useAppDispatch();
  const screenViewMode = ScreenOptionsSelectors.useCurrentScreenViewMode();
  const confirm = useConfirm();

  const items: SurveyLocalItem[] = useMemo(() => {
    const remoteSurveysByUuid = ArrayUtils.indexByUuid(remoteSurveys);
    return surveys.map((survey) => ({
      ...survey,
      key: String(survey.id),
      labelOrName: survey.label || survey.name,
      datePublished: survey.dateModified,
      status:
        remoteFetched && survey.uuid !== SurveyService.demoSurveyUuid
          ? determineLocalSurveyStatus({
              localSurvey: survey,
              remoteSurvey: remoteSurveysByUuid[survey.uuid],
            })
          : null,
    }));
  }, [remoteFetched, remoteSurveys, surveys]);

  const onDeleteSelectedItemIds = useCallback(
    async (surveyKeys: string[]) => {
      if (
        await confirm({
          titleKey: "surveys:confirmDeleteSurvey.title",
          messageKey: "surveys:confirmDeleteSurvey.message",
          swipeToConfirm: true,
        })
      ) {
        const surveyIds = surveys
          .filter((survey) => surveyKeys.includes(String(survey.id)))
          .map((survey) => survey.id);
        await dispatch(SurveyActions.deleteSurveys(surveyIds));
        await onDeleted();
        return true;
      }
      return false;
    },
    [confirm, dispatch, onDeleted, surveys],
  );

  const onItemPress = useCallback(
    (survey: SurveyLocalItem) => {
      const {
        id: surveyId,
        name: surveyName,
        remoteId: surveyRemoteId,
        status,
      } = survey;

      const fetchAndSetSurvey = () => {
        setLoading(true);
        dispatch(
          SurveyActions.fetchAndSetCurrentSurvey({ surveyId, navigator }),
        );
      };

      if (status === UpdateStatus.notUpToDate) {
        dispatch(
          SurveyActions.updateSurveyRemote({
            surveyId,
            surveyName,
            surveyRemoteId,
            navigator,
            confirmMessageKey:
              "surveys:updateSurveyWithNewVersionConfirmMessage",
            onConfirm: () => setLoading(true),
            onComplete: fetchAndSetSurvey,
            onCancel: fetchAndSetSurvey,
          }),
        );
      } else {
        fetchAndSetSurvey();
      }
    },
    [dispatch, navigator, setLoading],
  );

  const viewAsCards = screenViewMode === ScreenViewMode.cards;

  const fields = useMemo(() => {
    const _fields: DataVisualizerField<SurveyLocalItem>[] = viewAsCards
      ? [
          { key: "labelOrName", header: "common:label", cardRole: "title" },
          { key: "name", header: "common:name", cardRole: "subtitle" },
          {
            key: "current",
            header: "surveys:currentSurvey",
            cardRole: "badge",
            cellRenderer: CurrentSurveyBadge,
          },
          {
            key: "description",
            header: "surveys:description",
            cardRole: "body",
            cellRenderer: SurveyDescriptionCell,
          },
          {
            key: "datePublished",
            header: "surveys:publishedOn",
            cardRole: "footer",
            cellRenderer: SurveyDatePublishedCell,
          },
        ]
      : [
          { key: "name", header: "common:name" },
          { key: "label", header: "common:label" },
          // optional: in a narrow table they move to the expanded row
          {
            key: "description",
            header: "surveys:description",
            optional: true,
            cellRenderer: SurveyDescriptionCell,
          },
          {
            key: "datePublished",
            header: "surveys:publishedOn",
            optional: true,
            cellRenderer: SurveyDatePublishedCell,
          },
        ];
    // first check in progress: placeholder where the status will be shown
    const checkingStatus = remoteLoading && !remoteFetched;
    if (remoteFetched || checkingStatus) {
      _fields.push({
        key: "status",
        cardRole: "badge",
        header: "common:status",
        style: viewAsCards ? { minWidth: 10 } : { width: 10 },
        cellRenderer: checkingStatus ? LoadingStatusCell : SurveyStatusCell,
      });
    }
    return _fields;
  }, [remoteFetched, remoteLoading, viewAsCards]);

  const updateStatusErrorNotice =
    remoteErrorKey && !remoteLoading ? (
      <HView style={styles.updateStatusErrorNotice}>
        <Icon color={statusColors.warning} source="alert" />
        <Text
          style={styles.updateStatusErrorText}
          textKey="surveys:updateStatus.error"
        />
        <Button
          compact
          mode="text"
          onPress={onRetryRemoteFetchPress}
          textKey="common:tryAgain"
        />
      </HView>
    ) : null;

  if (allSurveysCount === 0) {
    return (
      <VView style={styles.emptyContainer}>
        <Text textKey="surveys:noSurveysInDevice" variant="labelLarge" />
        <Button
          icon="cloud-download-outline"
          onPress={onShowRemoteSurveysPress}
          textKey="surveys:showSurveysOnServer"
        />
      </VView>
    );
  }
  if (items.length === 0) {
    return (
      <Text
        textKey="surveys:noSurveysMatchingYourSearch"
        variant="labelLarge"
      />
    );
  }
  return (
    <>
      {updateStatusErrorNotice}
      <DataVisualizer
        fields={fields}
        mode={screenViewMode}
        onDeleteSelectedItemIds={onDeleteSelectedItemIds}
        onItemPress={onItemPress}
        items={items}
        selectable
      />
    </>
  );
};
