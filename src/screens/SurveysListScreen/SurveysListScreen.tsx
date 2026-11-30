import { useCallback, useMemo, useState } from "react";
import { useScreenParams } from "navigation/navigator";
import { screenKeys } from "screens/screenKeys";

import { Surveys } from "@openforis/arena-core";

import {
  Loader,
  LoadingIcon,
  Searchbar,
  SegmentedButtons,
  VView,
} from "components";

import { SurveysListLocalTab } from "./SurveysListLocalTab";
import { SurveysListRemoteTab } from "./SurveysListRemoteTab";
import { filterSurveysBySearchValue } from "./surveysSearch";
import { useSurveysListData } from "./useSurveysListData";

import styles from "./styles";

export enum SurveysListTab {
  local = "local",
  remote = "remote",
}

const minSurveysToShowSearchBar = 5;

// shown in the On server tab while the surveys are fetched, whatever the selected tab
const RemoteLoadingTabIcon = ({ size }: { size: number }) => (
  <LoadingIcon size={size} />
);

export const SurveysListScreen = () => {
  const { initialTab } = useScreenParams<screenKeys.surveysList>();
  const [tab, setTab] = useState<SurveysListTab>(
    initialTab ?? SurveysListTab.local,
  );
  // shared by the tabs: switching tab shows the matching surveys of the other list
  const [searchValue, setSearchValue] = useState("");

  const {
    localLoading,
    localSurveys,
    loadLocalSurveys,
    loadRemoteSurveys,
    loggedIn,
    networkAvailable,
    remoteErrorKey,
    remoteFetched,
    remoteLoading,
    remoteSurveys,
    setLoading,
  } = useSurveysListData();

  const remoteSurveysVisible = useMemo(
    () => remoteSurveys.filter((survey) => Surveys.isVisibleInMobile(survey)),
    [remoteSurveys],
  );
  const localSurveysFiltered = useMemo(
    () => filterSurveysBySearchValue(localSurveys, searchValue),
    [localSurveys, searchValue],
  );
  const remoteSurveysFiltered = useMemo(
    () => filterSurveysBySearchValue(remoteSurveysVisible, searchValue),
    [remoteSurveysVisible, searchValue],
  );

  const tabButtons = useMemo(
    () => [
      {
        icon: "cellphone",
        label: "surveys:tabs.local",
        labelParams: { total: localSurveysFiltered.length },
        value: SurveysListTab.local,
      },
      {
        icon: remoteLoading ? RemoteLoadingTabIcon : "cloud-outline",
        label: remoteFetched
          ? "surveys:tabs.remoteWithTotal"
          : "surveys:tabs.remote",
        labelParams: { total: remoteSurveysFiltered.length },
        value: SurveysListTab.remote,
      },
    ],
    [
      localSurveysFiltered.length,
      remoteFetched,
      remoteLoading,
      remoteSurveysFiltered.length,
    ],
  );

  const onShowRemoteSurveysPress = useCallback(
    () => setTab(SurveysListTab.remote),
    [],
  );

  const searchBarVisible =
    Math.max(localSurveys.length, remoteSurveysVisible.length) >
    minSurveysToShowSearchBar;

  if (localLoading) return <Loader />;

  return (
    <VView style={styles.container}>
      <SegmentedButtons
        buttons={tabButtons}
        onChange={(value) => setTab(value as SurveysListTab)}
        value={tab}
      />
      {searchBarVisible && (
        <Searchbar value={searchValue} onChange={setSearchValue} />
      )}
      {tab === SurveysListTab.local ? (
        <SurveysListLocalTab
          allSurveysCount={localSurveys.length}
          onDeleted={loadLocalSurveys}
          onRetryRemoteFetchPress={loadRemoteSurveys}
          onShowRemoteSurveysPress={onShowRemoteSurveysPress}
          remoteErrorKey={remoteErrorKey}
          remoteFetched={remoteFetched}
          remoteLoading={remoteLoading}
          remoteSurveys={remoteSurveys}
          setLoading={setLoading}
          surveys={localSurveysFiltered}
        />
      ) : (
        <SurveysListRemoteTab
          allSurveysCount={remoteSurveysVisible.length}
          errorKey={remoteErrorKey}
          fetched={remoteFetched}
          loading={remoteLoading}
          localSurveys={localSurveys}
          loggedIn={loggedIn}
          networkAvailable={networkAvailable}
          setLoading={setLoading}
          surveys={remoteSurveysFiltered}
        />
      )}
    </VView>
  );
};
