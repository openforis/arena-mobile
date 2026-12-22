import { useCallback } from "react";
import { StyleSheet } from "react-native";

import { Surveys, ArenaUserGroup, Users } from "@openforis/arena-core";

import {
  HView,
  Icon,
  Link,
  LoadingIcon,
  Text,
  ViewMoreText,
  VView,
} from "components";
import { useAsyncValueEffect, useIsNetworkConnected } from "hooks";
import { useHeroColors } from "hooks/useHeroColors";
import { useTranslation } from "localization";
import { SurveyStatus, UpdateStatus } from "model";
import { RemoteConnectionSelectors, SurveySelectors } from "state";
import { URLs } from "utils";
import { log } from "utils/Logger";

import { HeroIconContainer } from "./HeroIconContainer";
import { HomeBanner } from "./HomeBanner";
import { RecordsSummaryCard } from "./RecordsSummaryCard";
import { SurveyUpdateStatusIcon } from "./SurveyUpdateStatusIcon";
import { determineSurveyUpdateStatus } from "./surveyUpdateUtils";

const styles = StyleSheet.create({
  title: { fontWeight: "700", letterSpacing: -0.5 },
  titleContainer: { alignItems: "center" },
  titleTextContainer: { flex: 1 },
  details: { gap: 6 },
  detailRow: { alignItems: "center", gap: 6 },
  fieldManualLink: {
    marginVertical: 0,
    textDecorationLine: "underline",
  },
});

type SelectedSurveyBannerState = {
  updateStatus: UpdateStatus | SurveyStatus;
  errorKey?: string | null;
};

const initialState: SelectedSurveyBannerState = {
  updateStatus: UpdateStatus.loading,
  errorKey: null,
};

const determineUserGroupStatusKey = ({
  userGroupReady,
  userGroup,
}: {
  userGroupReady: boolean;
  userGroup: ArenaUserGroup | null;
}) => {
  if (userGroupReady) {
    if (userGroup) {
      return "surveys:userGroup.label";
    }
    return "surveys:userGroup.none";
  }
  return "surveys:userGroup.fetching";
};

export const SelectedSurveyBanner = () => {
  const heroColors = useHeroColors();
  const secondaryTextStyle = { color: heroColors.textSecondary };
  const networkAvailable = useIsNetworkConnected();
  const user = RemoteConnectionSelectors.useLoggedInUser();
  const { t } = useTranslation();

  const survey = SurveySelectors.useCurrentSurvey()!;
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();

  const userAuthGroup = user
    ? Users.getAuthGroupBySurveyUuid(survey?.uuid, true)(user)
    : undefined;
  const userRoleName = userAuthGroup?.name;

  const surveyName = Surveys.getName(survey);
  const surveyLabel = Surveys.getLabel(lang)(survey) || surveyName;
  const surveyDescription = Surveys.getDescription(lang)(survey);
  const fieldManualUrl = URLs.toHttpUrlOrNull(
    Surveys.getFieldManualLink(lang)(survey),
  );
  const isDemoSurvey = SurveySelectors.useIsCurrentSurveyDemo();

  const hasQualifierDefs = Surveys.getQualifierDefs({ survey }).length > 0;
  const userGroup = SurveySelectors.useCurrentSurveyUserGroup();
  const userGroupReady = SurveySelectors.useCurrentSurveyUserGroupReady();

  const fetchStatus = useCallback(
    () =>
      determineSurveyUpdateStatus({
        networkAvailable,
        survey,
        surveyName,
        user,
      }),
    [networkAvailable, survey, surveyName, user],
  );

  const [state, setState] = useAsyncValueEffect<SelectedSurveyBannerState>(
    fetchStatus,
    [fetchStatus],
    {
      enabled: !!survey,
      initialValue: initialState,
      onError: (error) =>
        log.error("Failed to determine survey update status:", error),
    },
  );
  const { updateStatus, errorKey } = state;

  const determineStatus = useCallback(async () => {
    if (!survey) return;
    const nextState = await fetchStatus();
    setState(nextState);
    return nextState;
  }, [fetchStatus, setState, survey]);

  if (!survey) return null;

  const userGroupTextKey = determineUserGroupStatusKey({
    userGroupReady,
    userGroup,
  });

  const header = (
    <HView style={styles.titleContainer}>
      <VView style={styles.titleTextContainer}>
        <Text
          style={secondaryTextStyle}
          textKey="home:currentSurvey"
          variant="labelLarge"
        />
        <Text
          style={[styles.title, { color: heroColors.text }]}
          variant="headlineLarge"
        >
          {surveyLabel}
        </Text>
        {surveyLabel !== surveyName && (
          <Text style={secondaryTextStyle} variant="bodyMedium">
            {surveyName}
          </Text>
        )}
      </VView>
      {!isDemoSurvey && (
        <HeroIconContainer>
          <SurveyUpdateStatusIcon
            errorKey={errorKey}
            onPress={determineStatus}
            updateStatus={updateStatus}
          />
        </HeroIconContainer>
      )}
    </HView>
  );

  const showUserRole = !!user && !!userRoleName;
  const showUserGroup = hasQualifierDefs && !!user;
  const hasDetails =
    !!surveyDescription || !!fieldManualUrl || showUserRole || showUserGroup;

  return (
    <HomeBanner header={header}>
      {hasDetails && (
        <VView style={styles.details}>
          {surveyDescription && (
            <ViewMoreText numberOfLines={2} textStyle={secondaryTextStyle}>
              <Text style={secondaryTextStyle} variant="bodyMedium">
                {surveyDescription}
              </Text>
            </ViewMoreText>
          )}
          {fieldManualUrl && (
            <HView style={styles.detailRow}>
              <Icon
                color={heroColors.text}
                size={18}
                source="book-open-variant"
              />
              <Link
                labelKey="surveys:fieldManual"
                style={[styles.fieldManualLink, { color: heroColors.text }]}
                url={fieldManualUrl}
              />
            </HView>
          )}
          {showUserRole && (
            <HView style={styles.detailRow}>
              <Icon color={heroColors.text} size={18} source="account-key" />
              <Text
                style={secondaryTextStyle}
                textKey="surveys:role.label"
                textParams={{
                  role: t(`surveys:authGroupName.${userRoleName}`),
                }}
              />
            </HView>
          )}
          {showUserGroup && (
            <HView style={styles.detailRow}>
              {userGroupReady ? (
                <Icon
                  color={heroColors.text}
                  size={18}
                  source={userGroup ? "account-group" : "account-off"}
                />
              ) : (
                <LoadingIcon />
              )}
              <Text
                style={secondaryTextStyle}
                textKey={userGroupTextKey}
                textParams={
                  userGroupReady && userGroup
                    ? { name: userGroup.props.name }
                    : undefined
                }
              />
            </HView>
          )}
        </VView>
      )}
      <RecordsSummaryCard />
    </HomeBanner>
  );
};
