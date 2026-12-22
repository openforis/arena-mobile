import { useNavigator } from "navigation/navigator";
import { useCallback } from "react";
import { StyleSheet } from "react-native";

import { AutoSyncStatusIcon } from "appComponents/AutoSyncStatus";
import { Button, HView, Text, VView } from "components";
import { useHeroColors } from "hooks/useHeroColors";
import { SurveySelectors } from "state";

import { HeroIconContainer } from "./HeroIconContainer";
import { StatTile } from "./StatTile";
import { useHomeSync } from "./useHomeSync";
import { useRecordsSummary } from "./useRecordsSummary";

const styles = StyleSheet.create({
  container: { gap: 16 },
  header: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  tiles: {
    borderBottomWidth: 1,
    borderTopWidth: 1,
    gap: 0,
    paddingVertical: 14,
  },
  headerRight: { alignItems: "center", flexShrink: 1 },
  buttonsContainer: { gap: 10 },
  goToDataEntryButton: { borderRadius: 16, flex: 1, paddingVertical: 6 },
  syncButton: {
    borderRadius: 16,
    paddingVertical: 6,
  },
});

export const RecordsSummaryCard = () => {
  const navigator = useNavigator();
  const heroColors = useHeroColors();
  const isDemoSurvey = SurveySelectors.useIsCurrentSurveyDemo();
  const {
    lastModified,
    notUploadedCount,
    records,
    reload,
    totalCount,
    withErrorsCount,
  } = useRecordsSummary();
  const { autoSyncEnabled, onSyncPress, syncAvailable, syncing } = useHomeSync({
    onSyncEnd: reload,
    records,
  });

  const onGoToDataEntryPress = useCallback(
    () => navigator.navigateToRecordsList(),
    [navigator],
  );

  return (
    <VView style={styles.container}>
      <HView style={styles.header}>
        <Text
          style={{ color: heroColors.text }}
          textKey="home:records"
          variant="titleSmall"
        />
        <HView style={styles.headerRight}>
          {lastModified && (
            <Text
              numberOfLines={1}
              style={{ color: heroColors.textSecondary }}
              textKey="home:lastEdit"
              textParams={{ date: lastModified }}
              variant="bodySmall"
            />
          )}
          {autoSyncEnabled && !isDemoSurvey && (
            <HeroIconContainer>
              <AutoSyncStatusIcon />
            </HeroIconContainer>
          )}
        </HView>
      </HView>
      <HView style={[styles.tiles, { borderColor: heroColors.divider }]}>
        <StatTile
          icon="file-document-multiple-outline"
          labelKey="home:recordsTotal"
          value={totalCount}
        />
        <StatTile
          highlightColor={heroColors.warning}
          icon="cloud-upload-outline"
          labelKey="home:recordsToUpload"
          value={notUploadedCount}
        />
        <StatTile
          highlightColor={heroColors.error}
          icon="alert-circle-outline"
          labelKey="home:recordsWithErrors"
          value={withErrorsCount}
        />
      </HView>
      <HView style={styles.buttonsContainer}>
        <Button
          buttonColor={heroColors.accent}
          icon="format-list-bulleted"
          labelVariant="titleMedium"
          onPress={onGoToDataEntryPress}
          style={styles.goToDataEntryButton}
          textColor={heroColors.onAccent}
          textKey="dataEntry:goToDataEntry"
        />
        {syncAvailable && (
          <Button
            color="secondary"
            icon="cloud-sync-outline"
            labelVariant="bodyLarge"
            loading={syncing}
            onPress={onSyncPress}
            style={[
              styles.syncButton,
              { borderColor: heroColors.textSecondary },
            ]}
            textColor={heroColors.text}
            textKey="home:sync"
          />
        )}
      </HView>
    </VView>
  );
};
