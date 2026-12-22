import React from "react";
import { StatusBar } from "expo-status-bar";
import { useNavigator } from "navigation/navigator";

import { GpsLockingEnabledWarning } from "appComponents/GpsLockingEnabledWarning";
import { VersionNumberInfoButton } from "appComponents/VersionNumberInfoButton";
import { WhatsNewUnseenItemsDialog } from "appComponents/WhatsNew";
import { ScreenView, VView } from "components";
import { useNavigationIsFocused } from "hooks";
import { useAppTheme } from "theme";
import { PreviewMode } from "utils";
import { HomeAccountItem } from "./HomeAccountItem";
import { HomeListItem } from "./HomeListItem";
import { NoSurveyBanner } from "./NoSurveyBanner";
import { SelectedSurveyBanner } from "./SelectedSurveyBanner";
import { SurveyUpdateProgressDialog } from "./SurveyUpdateProgressDialog";
import { useHomeScreen } from "./useHomeScreen";

import styles from "./styles";

export const HomeScreen = () => {
  const navigator = useNavigator();
  const isFocused = useNavigationIsFocused();
  const { colors, dark } = useAppTheme();

  const {
    surveySelected,
    surveyLoadingDialogTitleKey,
    surveyLoadingDialogVisible,
  } = useHomeScreen();

  return (
    <ScreenView contentContainerStyle={styles.screenContent} fullBleed>
      {/* readable on the banner */}
      {isFocused && <StatusBar style={dark ? "light" : "dark"} />}
      {surveyLoadingDialogVisible && (
        <SurveyUpdateProgressDialog titleKey={surveyLoadingDialogTitleKey} />
      )}

      {!PreviewMode.isActive && <WhatsNewUnseenItemsDialog />}

      {surveySelected ? <SelectedSurveyBanner /> : <NoSurveyBanner />}

      <VView style={styles.body}>
        <GpsLockingEnabledWarning />

        <HomeAccountItem />

        <HomeListItem
          descriptionKey="home:surveysDescription"
          icon="folder-swap-outline"
          iconBackgroundColor={colors.secondaryContainer}
          iconColor={colors.onSecondaryContainer}
          onPress={() => navigator.navigateToSurveysList()}
          testID="home-surveys-button"
          titleKey="home:surveys"
        />
      </VView>

      <VView style={styles.footer}>
        <VersionNumberInfoButton />
      </VView>
    </ScreenView>
  );
};
