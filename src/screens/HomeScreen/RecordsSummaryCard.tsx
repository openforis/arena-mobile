import { useNavigator } from "navigation/navigator";
import { useCallback } from "react";
import { StyleSheet } from "react-native";

import { AutoSyncStatusIcon } from "appComponents/AutoSyncStatus";
import { Button, HView, Text, VView } from "components";
import { SurveySelectors } from "state";
import { useAppTheme } from "theme";
import { statusColors } from "theme/statusColors";

import { StatTile } from "./StatTile";
import { useHomeSync } from "./useHomeSync";
import { useRecordsSummary } from "./useRecordsSummary";

const styles = StyleSheet.create({
  container: { borderRadius: 20, gap: 14, padding: 16 },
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
  const { colors } = useAppTheme();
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
    <VView style={[styles.container, { backgroundColor: colors.surface }]}>
      <HView style={styles.header}>
        <Text textKey="home:records" variant="titleSmall" />
        <HView style={styles.headerRight}>
          {lastModified && (
            <Text
              numberOfLines={1}
              style={{ color: colors.onSurfaceVariant }}
              textKey="home:lastEdit"
              textParams={{ date: lastModified }}
              variant="bodySmall"
            />
          )}
          {autoSyncEnabled && !isDemoSurvey && <AutoSyncStatusIcon />}
        </HView>
      </HView>
      <HView style={[styles.tiles, { borderColor: colors.outlineVariant }]}>
        <StatTile
          icon="file-document-multiple-outline"
          labelKey="home:recordsTotal"
          value={totalCount}
        />
        <StatTile
          highlightColor={statusColors.warning}
          icon="cloud-upload-outline"
          labelKey="home:recordsToUpload"
          value={notUploadedCount}
        />
        <StatTile
          highlightColor={colors.error}
          icon="alert-circle-outline"
          labelKey="home:recordsWithErrors"
          value={withErrorsCount}
        />
      </HView>
      <HView style={styles.buttonsContainer}>
        <Button
          icon="format-list-bulleted"
          labelVariant="titleMedium"
          onPress={onGoToDataEntryPress}
          style={styles.goToDataEntryButton}
          textKey="dataEntry:goToDataEntry"
        />
        {syncAvailable && (
          <Button
            color="secondary"
            icon="cloud-sync-outline"
            labelVariant="bodyLarge"
            loading={syncing}
            onPress={onSyncPress}
            style={styles.syncButton}
            textKey="home:sync"
          />
        )}
      </HView>
    </VView>
  );
};
