import { useCallback, useMemo } from "react";
import { useNavigator } from "navigation/navigator";

import { Surveys } from "@openforis/arena-core";

import {
  Button,
  DataVisualizer,
  DataVisualizerCellProps,
  DataVisualizerField,
  HView,
  Icon,
  Loader,
  Text,
  VView,
} from "components";
import { ScreenViewMode } from "model/ScreenViewMode";
import {
  ConfirmActions,
  ScreenOptionsSelectors,
  SurveyActions,
  useAppDispatch,
} from "state";

import type { SurveySummaryLocal, SurveySummaryRemote } from "model";
import { SurveyDatePublishedCell, SurveyDescriptionCell } from "./SurveyCells";
import {
  getSurveyLoadStatusKey,
  SurveyLoadStatusKey,
} from "./surveyLoadStatus";

import styles from "./styles";
import { statusColors } from "theme/statusColors";

type SurveyRemoteItem = SurveySummaryRemote & {
  key: string;
  description: string | null;
  loadStatusKey: string;
};

type SurveyRemoteCellProps = DataVisualizerCellProps<SurveyRemoteItem>;

// same icons and colors as the update status in the In device tab
const iconAndColorByLoadStatusKey: Record<
  string,
  { icon: string; color: string }
> = {
  [SurveyLoadStatusKey.notInDevice]: {
    icon: "cloud-download-outline",
    color: statusColors.neutral,
  },
  [SurveyLoadStatusKey.updated]: {
    icon: "update",
    color: statusColors.warning,
  },
  [SurveyLoadStatusKey.upToDate]: {
    icon: "check",
    color: statusColors.success,
  },
};

// loadStatusKey is computed with the items
const StatusCell = ({ item }: SurveyRemoteCellProps) => {
  const { icon, color } = iconAndColorByLoadStatusKey[item.loadStatusKey] ?? {};
  return (
    <HView style={styles.statusCell}>
      {icon && <Icon color={color} source={icon} />}
      <Text textKey={item.loadStatusKey} />
    </HView>
  );
};

type Props = {
  // all the surveys visible in mobile (to tell "no surveys" apart from "no surveys matching the search")
  allSurveysCount: number;
  errorKey: string | null;
  fetched: boolean;
  loading: boolean;
  localSurveys: SurveySummaryLocal[];
  loggedIn: boolean;
  networkAvailable: boolean;
  setLoading: (loading: boolean) => void;
  surveys: SurveySummaryRemote[];
};

export const SurveysListRemoteTab = (props: Props) => {
  const {
    allSurveysCount,
    errorKey,
    fetched,
    loading,
    localSurveys,
    loggedIn,
    networkAvailable,
    setLoading,
    surveys,
  } = props;

  const navigator = useNavigator();
  const dispatch = useAppDispatch();
  const screenViewMode = ScreenOptionsSelectors.useCurrentScreenViewMode();
  const viewAsCards = screenViewMode === ScreenViewMode.cards;

  const dataFields = useMemo(() => {
    if (viewAsCards) {
      const cardFields: DataVisualizerField<SurveyRemoteItem>[] = [
        { key: "defaultLabel", header: "common:label", cardRole: "title" },
        { key: "name", header: "common:name", cardRole: "subtitle" },
        {
          key: "loadStatus",
          header: "surveys:loadStatus.label",
          cardRole: "badge",
          cellRenderer: StatusCell,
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
      ];
      return cardFields;
    }
    const fields: DataVisualizerField<SurveyRemoteItem>[] = [
      { key: "name", header: "common:name" },
      { key: "defaultLabel", header: "common:label" },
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
      {
        key: "loadStatus",
        header: "surveys:loadStatus.label",
        optional: true,
        cellRenderer: StatusCell,
      },
    ];
    return fields;
  }, [viewAsCards]);

  const surveysLocalByUuid = useMemo(
    () =>
      new Map<string, SurveySummaryLocal>(
        localSurveys.map((surveyLocal) => [surveyLocal.uuid, surveyLocal]),
      ),
    [localSurveys],
  );

  const onRowPress = useCallback(
    (surveySummary: SurveyRemoteItem) => {
      const surveyName = surveySummary.props.name;
      const localSurveyWithSameUuid = surveysLocalByUuid.get(
        surveySummary.uuid,
      );

      if (localSurveyWithSameUuid) {
        // update existing survey
        dispatch(
          SurveyActions.updateSurveyRemote({
            surveyId: localSurveyWithSameUuid.id,
            surveyRemoteId: surveySummary.id,
            surveyName,
            navigator,
            onConfirm: () => setLoading(true),
          }),
        );
      } else {
        // import new survey
        const onNewSurveyImportConfirm = () => {
          setLoading(true);
          const surveyId = surveySummary.id;
          dispatch(SurveyActions.importSurveyRemote({ surveyId, navigator }));
        };
        dispatch(
          ConfirmActions.show({
            confirmButtonTextKey: "surveys:importSurvey",
            messageKey: "surveys:importSurveyConfirmMessage",
            messageParams: { surveyName },
            onConfirm: onNewSurveyImportConfirm,
          }),
        );
      }
    },
    [dispatch, navigator, setLoading, surveysLocalByUuid],
  );

  const items = useMemo(
    () =>
      surveys.map((survey) => ({
        key: survey.uuid,
        ...survey,
        description: Surveys.getDescription()(survey) ?? null,
        loadStatusKey: getSurveyLoadStatusKey({
          survey,
          localSurvey: surveysLocalByUuid.get(survey.uuid),
        }),
      })),
    [surveys, surveysLocalByUuid],
  );

  const loginButton = (
    <Button
      icon="account-key-outline"
      onPress={() => navigator.navigateToSettingsRemoteConnection()}
      textKey="loginInfo:login"
    />
  );

  if (!networkAvailable) {
    return <Text textKey="networkNotAvailable" variant="labelLarge" />;
  }
  if (!loggedIn) {
    return (
      <VView style={styles.emptyContainer}>
        <Text
          textKey="surveys:loginToSeeSurveysOnServer"
          variant="labelLarge"
        />
        {loginButton}
      </VView>
    );
  }
  if (errorKey) {
    return (
      <VView style={styles.emptyContainer}>
        <Text
          textKey="surveys:errorFetchingSurveysWithDetails"
          textParams={{ details: errorKey }}
          variant="labelLarge"
        />
        {loginButton}
      </VView>
    );
  }
  if (!fetched) {
    return loading ? <Loader /> : null;
  }
  if (items.length === 0) {
    return (
      <Text
        textKey={
          allSurveysCount > 0
            ? "surveys:noSurveysMatchingYourSearch"
            : "surveys:noAvailableSurveysFound"
        }
        variant="labelLarge"
      />
    );
  }
  return (
    <DataVisualizer
      fields={dataFields}
      items={items}
      mode={screenViewMode}
      onItemPress={onRowPress}
      showPagination={items.length > 20}
    />
  );
};
