import { useCallback, useEffect, useRef, useState } from "react";

import { useIsNetworkConnected, useNavigationFocus } from "hooks";
import { SurveyService } from "service";
import { RemoteConnectionSelectors } from "state";
import { log } from "utils";

import type { SurveySummaryLocal, SurveySummaryRemote } from "model";

type SurveysListDataState = {
  localSurveys: SurveySummaryLocal[];
  localLoading: boolean;
  // all the published surveys accessible by the user, including the ones not visible in mobile
  remoteSurveys: SurveySummaryRemote[];
  remoteLoading: boolean;
  remoteFetched: boolean;
  remoteErrorKey: string | null;
};

const initialState: SurveysListDataState = {
  localSurveys: [],
  localLoading: true,
  remoteSurveys: [],
  remoteLoading: false,
  remoteFetched: false,
  remoteErrorKey: null,
};

// local and remote surveys loaded once per screen focus and shared by both tabs:
// switching tab doesn't reload them
export const useSurveysListData = () => {
  const networkAvailable = useIsNetworkConnected();
  const loggedInUser = RemoteConnectionSelectors.useLoggedInUser();
  const remoteAvailable = networkAvailable && !!loggedInUser;

  const [state, setState] = useState(initialState);
  // only the latest remote fetch response is applied
  const remoteRequestIdRef = useRef(0);

  const loadLocalSurveys = useCallback(async () => {
    const localSurveys = await SurveyService.fetchSurveySummariesLocal();
    setState((statePrev) => ({
      ...statePrev,
      localSurveys,
      localLoading: false,
    }));
  }, []);

  const loadRemoteSurveys = useCallback(async () => {
    const requestId = ++remoteRequestIdRef.current;
    if (!remoteAvailable) {
      setState((statePrev) => ({
        ...statePrev,
        remoteLoading: false,
        remoteFetched: false,
        remoteErrorKey: null,
      }));
      return;
    }
    // previously fetched surveys stay visible while refreshing
    setState((statePrev) => ({ ...statePrev, remoteLoading: true }));
    let remoteSurveys: SurveySummaryRemote[] = [];
    let remoteErrorKey: string | null = null;
    try {
      const result = await SurveyService.fetchSurveySummariesRemote();
      if ("errorKey" in result) {
        remoteErrorKey = result.errorKey;
      } else {
        remoteSurveys = result.surveys ?? [];
      }
    } catch (error) {
      log.warn(`error fetching remote surveys: ${error}`);
      remoteErrorKey = String(error);
    }
    if (requestId !== remoteRequestIdRef.current) return;
    setState((statePrev) => ({
      ...statePrev,
      remoteSurveys,
      remoteLoading: false,
      remoteFetched: !remoteErrorKey,
      remoteErrorKey,
    }));
  }, [remoteAvailable]);

  const reload = useCallback(async () => {
    await Promise.all([loadLocalSurveys(), loadRemoteSurveys()]);
  }, [loadLocalSurveys, loadRemoteSurveys]);

  useNavigationFocus(reload);

  // e.g. network back while the screen is open
  const remoteAvailablePrevRef = useRef(remoteAvailable);
  useEffect(() => {
    if (remoteAvailablePrevRef.current === remoteAvailable) return;
    remoteAvailablePrevRef.current = remoteAvailable;
    void loadRemoteSurveys();
  }, [loadRemoteSurveys, remoteAvailable]);

  // set while opening or importing a survey: reset when the screen gets the focus again
  const setLoading = useCallback(
    (localLoading: boolean) =>
      setState((statePrev) => ({ ...statePrev, localLoading })),
    [],
  );

  return {
    ...state,
    loadLocalSurveys,
    loadRemoteSurveys,
    networkAvailable,
    loggedIn: !!loggedInUser,
    setLoading,
  };
};
