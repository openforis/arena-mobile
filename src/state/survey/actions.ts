import { LanguageCode, Surveys } from "@openforis/arena-core";

import { i18n } from "localization";
import type { Navigator } from "navigation/navigator";
import { PreferencesService, SurveyService } from "service";
import { MessageActions } from "state/message";

import { ConfirmActions } from "../confirm";
import { DeviceInfoSelectors } from "../deviceInfo";
import { loginAndSetUser } from "../remoteConnection/actionsLoginAndSetUser";
import { RemoteConnectionSelectors } from "../remoteConnection/selectors";
import { SurveyOptionsActions } from "../surveyOptions/actions";
import { SurveySliceActions } from "./reducer";
import { SurveySelectors } from "./selectors";
import { log } from "utils/Logger";
import { SurveyUtils } from "model/index";
import type { SurveySummaryRemote } from "model/SurveySummary";
import type { AppDispatch, AppGetState } from "../store";
import type { CurrentSurvey } from "./state";

// Best-effort: fetches the current user's UserGroup for the given survey (if any) and stores it;
// mirrors the offline handling of RemoteConnectionActions.loginAndSetUser: when the fetch isn't
// possible (offline) or fails (server error, endpoint not supported yet), falls back to the
// last group fetched successfully for this survey, cached locally via PreferencesService.
// currentSurveyUserGroupReady is set to true once a value (remote or cached) is settled on.
const fetchCurrentSurveyUserGroup =
  ({ survey }: { survey: CurrentSurvey }) =>
  async (dispatch: AppDispatch, getState: AppGetState) => {
    // always set for a local survey
    const surveyId = survey?.id as number;
    // Avoid race conditions when the user switches surveys quickly: only apply the result
    // if the fetched survey is still the current one.
    const isSurveyStillCurrent = () =>
      !surveyId ||
      SurveySelectors.selectCurrentSurveyId(getState()) === surveyId;
    if (!isSurveyStillCurrent()) {
      return;
    }
    // The demo survey doesn't exist in the server: there's no user group to fetch (or to cache).
    if (survey?.uuid === SurveyService.demoSurveyUuid) {
      dispatch(SurveySliceActions.currentSurveyUserGroupSet(null));
      return;
    }
    // Make sure the logged in user is fetched first (e.g. this can be called before
    // RemoteConnectionActions.loginAndSetUser() has completed during app startup),
    // otherwise the current-user-group request may be attempted without a valid session.
    await dispatch(loginAndSetUser({ onlyIfNotSet: true }));

    dispatch(SurveySliceActions.currentSurveyUserGroupLoading());

    const { isNetworkConnected } =
      DeviceInfoSelectors.selectDeviceInfo(getState());
    let userGroup;
    if (isNetworkConnected) {
      try {
        userGroup = await SurveyService.fetchCurrentUserGroupRemote({ survey });
        await PreferencesService.setSurveyUserGroup(surveyId, userGroup);
      } catch (error) {
        log.error(
          "Error fetching current survey user group remotely; falling back to cached value",
          error,
        );
        userGroup = await PreferencesService.getSurveyUserGroup(surveyId);
      }
    } else {
      userGroup = await PreferencesService.getSurveyUserGroup(surveyId);
    }
    // the user may have switched survey while fetching
    if (!isSurveyStillCurrent()) {
      return;
    }
    dispatch(SurveySliceActions.currentSurveyUserGroupSet(userGroup));
  };

// Refetches the current survey user group, if a survey is currently selected.
// Used on login, since a different user may now be logged in for the same survey selection.
const fetchCurrentSurveyUserGroupIfSurveySelected =
  () => (dispatch: AppDispatch, getState: AppGetState) => {
    const survey = SurveySelectors.selectCurrentSurvey(getState());
    if (survey) {
      dispatch(fetchCurrentSurveyUserGroup({ survey }));
    }
  };

// Clears the current survey user group, so a stale value from the previous session
// isn't shown until it's refetched after the next login.
const resetCurrentSurveyUserGroup =
  SurveySliceActions.currentSurveyUserGroupReset;

const setCurrentSurvey =
  ({
    survey,
    preferredLanguage = null,
    navigator = null,
  }: {
    survey: CurrentSurvey;
    preferredLanguage?: LanguageCode | null;
    navigator?: Navigator | null;
  }) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      SurveySliceActions.currentSurveySet({ survey, preferredLanguage }),
    );
    const surveyId = survey.id!;
    await PreferencesService.setCurrentSurveyId(surveyId);
    await dispatch(SurveyOptionsActions.fetchEntityListColumns({ surveyId }));
    // the user (e.g. the user extra props used by userProp) could have been changed in Arena
    dispatch(loginAndSetUser({ onlyIfNotSet: false }));
    dispatch(fetchCurrentSurveyUserGroup({ survey }));
    navigator?.navigateToRecordsList();
  };

const setCurrentSurveyPreferredLanguage =
  ({ lang }: { lang: LanguageCode }) =>
  async (dispatch: AppDispatch, getState: AppGetState) => {
    dispatch(SurveySliceActions.currentSurveyPreferredLanguageSet(lang));
    const state = getState();
    const surveyId = SurveySelectors.selectCurrentSurveyId(state);
    await PreferencesService.setSurveyPreferredLanguage(surveyId, lang);
  };

const setCurrentSurveyCycle =
  ({ cycleKey }: { cycleKey: string | null | undefined }) =>
  (dispatch: AppDispatch) => {
    dispatch(SurveySliceActions.currentSurveyCycleSet(cycleKey));
  };

const fetchAndSetCurrentSurvey =
  ({
    surveyId,
    navigator = null,
  }: {
    surveyId: number;
    navigator?: Navigator | null;
  }) =>
  async (dispatch: AppDispatch) => {
    const survey = await SurveyService.fetchSurveyById(surveyId);
    if (survey) {
      if (!Surveys.isVisibleInMobile(survey)) {
        const status = i18n.t("surveys:status.notVisibleInMobile");
        dispatch(
          MessageActions.setWarning("surveys:statusMessage", { status }),
        );
      }
      const preferredLanguage =
        await PreferencesService.getSurveyPreferredLanguage(surveyId);
      dispatch(
        setCurrentSurvey({
          survey,
          // stored as one of the survey languages
          preferredLanguage: preferredLanguage as LanguageCode | undefined,
          navigator,
        }),
      );
    } else {
      dispatch(
        MessageActions.setMessage({
          content: "surveys:errorFetchingLocalSurvey",
        }),
      );
    }
  };

const fetchAndSetLocalSurveys = () => async (dispatch: AppDispatch) => {
  const surveys = await SurveyService.fetchSurveySummariesLocal();
  dispatch(SurveySliceActions.surveysLocalSet(surveys));
};

const fetchAndSetRemoteSurveyIfOnlyOne =
  () => async (dispatch: AppDispatch, getState: AppGetState) => {
    try {
      const state = getState();
      const loggedUser = RemoteConnectionSelectors.selectLoggedUser(state);
      if (!loggedUser) {
        return;
      }

      const currentSurveyId =
        SurveySelectors.selectCurrentSurveyId(state) ||
        (await PreferencesService.getCurrentSurveyId());
      if (currentSurveyId) {
        return;
      }

      const { surveys: remoteSurveys = [] } =
        (await SurveyService.fetchSurveySummariesRemote()) as {
          surveys?: SurveySummaryRemote[];
        };
      const remoteSurveysVisibleInMobile = remoteSurveys.filter((survey) =>
        Surveys.isVisibleInMobile(survey),
      );
      if (remoteSurveysVisibleInMobile.length !== 1) {
        return;
      }

      const remoteSurvey = remoteSurveysVisibleInMobile[0]!;
      const remoteSurveyId = remoteSurvey.id;
      const surveysLocal = await SurveyService.fetchSurveySummariesLocal();
      const localSurveyWithSameUuid = surveysLocal.find(
        (surveyLocal) => surveyLocal.uuid === remoteSurvey.uuid,
      );

      if (localSurveyWithSameUuid) {
        const { id: localSurveyId } = localSurveyWithSameUuid;
        // Local survey with the same UUID exists, check if it has updates on the server
        if (
          SurveyUtils.hasUpdates({
            localSurvey: localSurveyWithSameUuid,
            remoteSurvey,
          })
        ) {
          await dispatch(
            updateSurveyRemote({
              surveyId: localSurveyId,
              surveyRemoteId: remoteSurveyId,
              skipConfirmation: true,
            }),
          );
        } else {
          // No updates, fetch the full local survey and set it as current
          const fullLocalSurvey =
            await SurveyService.fetchSurveyById(localSurveyId);
          if (fullLocalSurvey) {
            await dispatch(
              _onSurveyInsertOrUpdate({ survey: fullLocalSurvey }),
            );
          }
        }
      } else {
        // No local survey with the same UUID, import the remote survey
        await dispatch(importSurveyRemote({ surveyId: remoteSurveyId }));
      }
    } catch (error) {
      log.error("Failed to fetch and set remote survey:", error);
    }
  };

const _onSurveyInsertOrUpdate =
  ({
    survey,
    navigator,
  }: {
    survey: CurrentSurvey;
    navigator?: Navigator | null;
  }) =>
  (dispatch: AppDispatch) => {
    dispatch(setCurrentSurvey({ survey, navigator }));
    dispatch(fetchAndSetLocalSurveys());
  };

const importSurveyRemote =
  ({
    surveyId,
    navigator,
  }: {
    surveyId: number;
    navigator?: Navigator | null;
  }) =>
  async (dispatch: AppDispatch) => {
    const survey = await SurveyService.importSurveyRemote({ id: surveyId });
    dispatch(_onSurveyInsertOrUpdate({ survey, navigator }));
  };

const updateSurveyRemote =
  ({
    surveyId,
    surveyName,
    surveyRemoteId,
    navigator,
    confirmMessageKey = "surveys:updateSurveyConfirmMessage",
    onConfirm = null,
    onCancel = null,
    onComplete = null,
    skipConfirmation = false,
  }: {
    surveyId: number;
    surveyName?: string;
    surveyRemoteId: number;
    navigator?: Navigator | null;
    confirmMessageKey?: string;
    onConfirm?: (() => void) | null;
    onCancel?: (() => void) | null;
    onComplete?: (() => void) | null;
    skipConfirmation?: boolean;
  }) =>
  async (dispatch: AppDispatch) => {
    const executeUpdate = async () => {
      onConfirm?.();
      try {
        const survey = await SurveyService.updateSurveyRemote({
          surveyId,
          surveyRemoteId,
        });
        await dispatch(_onSurveyInsertOrUpdate({ survey, navigator }));
      } finally {
        onComplete?.();
      }
    };

    if (skipConfirmation) {
      await executeUpdate();
      return;
    }

    dispatch(
      ConfirmActions.show({
        confirmButtonTextKey: "surveys:updateSurvey",
        messageKey: confirmMessageKey,
        messageParams: { surveyName },
        onConfirm: async () => {
          dispatch(ConfirmActions.dismiss());
          await executeUpdate();
        },
        onCancel,
      }),
    );
  };

const deleteSurveys =
  (surveyIds: number[]) =>
  async (dispatch: AppDispatch, getState: AppGetState) => {
    const state = getState();
    const currentSurveyId = SurveySelectors.selectCurrentSurveyId(state);
    await SurveyService.deleteSurveys(surveyIds);
    dispatch(fetchAndSetLocalSurveys());

    await PreferencesService.clearPreferencesBySurveyIds(surveyIds);

    // reset current survey if among deleted ones
    if (surveyIds.includes(currentSurveyId)) {
      dispatch(SurveySliceActions.currentSurveySet({ survey: null }));
      await PreferencesService.clearCurrentSurveyId();
    }
  };

export const SurveyActions = {
  setCurrentSurvey,
  fetchCurrentSurveyUserGroup,
  fetchCurrentSurveyUserGroupIfSurveySelected,
  resetCurrentSurveyUserGroup,
  setCurrentSurveyPreferredLanguage,
  setCurrentSurveyCycle,
  fetchAndSetCurrentSurvey,
  fetchAndSetLocalSurveys,
  fetchAndSetRemoteSurveyIfOnlyOne,
  importSurveyRemote,
  updateSurveyRemote,
  deleteSurveys,
};
