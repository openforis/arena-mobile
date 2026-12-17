import { useCallback, useMemo, useState } from "react";

import { Button, Loader, Searchbar, Text, VView } from "components";
import { AutoSyncStatus, RemoteConnectionSelectors } from "state";

import { RecordsDataVisualizer } from "./RecordsDataVisualizer";
import { RecordsListLegend } from "./RecordsListLegend";
import { RecordsListOptions } from "./RecordsListOptions";
import { RecordsListContinueCard } from "./RecordsListContinueCard";
import { RecordsListDock } from "./RecordsListDock";
import { RecordsListFilterChips } from "./RecordsListFilterChips";
import {
  countRecordsByFilter,
  filterRecords,
  RecordsListFilter,
} from "./recordsListFilters";
import { minRecordsToShowSearchBar } from "./recordsListUtils";
import { useContinueLastRecord } from "./useContinueLastRecord";
import { useRecordsExport } from "./useRecordsExport";
import { useRecordsList } from "./useRecordsList";

import styles from "./styles";
import { ArenaUuid } from "@openforis/arena-core";

export const RecordsListScreen = () => {
  const {
    autoSyncEnabled,
    autoSyncStatus,
    cycle,
    defaultCycleKey,
    isDemoSurvey,
    loading,
    loadRecordsWithSyncStatus,
    networkAvailable,
    onCloneSelectedRecordUuids,
    onDeleteSelectedRecordUuids,
    onFetchSelectedRecordUuids,
    onImportRecordsFromFilePress,
    onlyLocal,
    onNewRecordPress,
    onOnlyLocalChange,
    onRevalidateAllRecordsPress,
    onRevalidateSelectedRecordUuids,
    onSearchValueChange,
    records,
    recordsFiltered,
    searchValue,
    setLoading,
    survey,
    syncStatusFetched,
    syncStatusLoading,
  } = useRecordsList();

  const { downloadMenuItems, onExportSelectedRecordUuids, onSendDataPress } =
    useRecordsExport({
      cycle,
      isDemoSurvey,
      loadRecordsWithSyncStatus,
      networkAvailable,
      records,
      setLoading,
      survey,
      syncStatusFetched,
    });

  const [selectedRecordUuids, setSelectedRecordUuids] = useState<ArenaUuid[]>(
    [],
  );
  const [selectedFilters, setSelectedFilters] = useState<RecordsListFilter[]>(
    [],
  );

  // demo survey records can't be sent
  const availableFilters = useMemo(
    () =>
      Object.values(RecordsListFilter).filter(
        (filter) => !isDemoSurvey || filter !== RecordsListFilter.toSend,
      ),
    [isDemoSurvey],
  );
  const countByFilter = useMemo(
    () =>
      countRecordsByFilter({
        records: recordsFiltered,
        filters: availableFilters,
      }),
    [availableFilters, recordsFiltered],
  );
  const recordsFilteredWithFilters = useMemo(
    () => filterRecords({ records: recordsFiltered, filters: selectedFilters }),
    [recordsFiltered, selectedFilters],
  );

  const onSendDataButtonPress = useCallback(
    () => onSendDataPress(selectedRecordUuids),
    [onSendDataPress, selectedRecordUuids],
  );

  const canCreateRecords =
    RemoteConnectionSelectors.useLoggedInUserCanCreateRecords();
  const canCreateNewRecord = canCreateRecords && defaultCycleKey === cycle;

  const newRecordButton = useMemo(
    () =>
      canCreateNewRecord ? (
        <Button
          icon="plus"
          onPress={onNewRecordPress}
          style={styles.newRecordButton}
          labelVariant="bodyLarge"
          textKey="dataEntry:newRecord"
        />
      ) : null,
    [canCreateNewRecord, onNewRecordPress],
  );

  const continueLastRecord = useContinueLastRecord({ records });
  // hidden while searching, to leave room for the results
  const continueCardVisible =
    !!continueLastRecord && canCreateRecords && !searchValue;

  const recordsLength = records?.length ?? 0;
  const noRecordsMatchingFilters =
    selectedFilters.length > 0 && recordsFilteredWithFilters.length === 0;

  // with auto-sync on, records needing a manual merge/overwrite decision (conflicts, modified
  // on the server too, ...) are never uploaded automatically: keep "Send data" available only
  // for them, so they can be resolved without having to turn auto-sync off first
  const showSendDataButton =
    !autoSyncEnabled || autoSyncStatus === AutoSyncStatus.error;

  return (
    <VView style={styles.container}>
      <VView style={styles.innerContainer}>
        <RecordsListOptions
          onImportRecordsFromFilePress={onImportRecordsFromFilePress}
          onlyLocal={onlyLocal}
          onOnlyLocalChange={onOnlyLocalChange}
          onRevalidateAllRecordsPress={onRevalidateAllRecordsPress}
        />
        {loading ? (
          <Loader />
        ) : (
          <>
            {continueCardVisible && (
              <RecordsListContinueCard {...continueLastRecord!} />
            )}
            {recordsLength > minRecordsToShowSearchBar && (
              <Searchbar value={searchValue} onChange={onSearchValueChange} />
            )}
            {recordsLength === 0 && (
              <>
                <Text
                  textKey="dataEntry:noRecordsFound"
                  variant="titleMedium"
                />
                {newRecordButton}
              </>
            )}
            {recordsLength > 0 && (
              <RecordsListFilterChips
                countByFilter={countByFilter}
                filters={availableFilters}
                onChange={setSelectedFilters}
                selectedFilters={selectedFilters}
              />
            )}
            {recordsLength > 0 && noRecordsMatchingFilters && (
              <Text
                textKey="recordsList:noRecordsMatchingFilters"
                variant="titleMedium"
              />
            )}
            {recordsLength > 0 && !noRecordsMatchingFilters && (
              <RecordsDataVisualizer
                onCloneSelectedRecordUuids={onCloneSelectedRecordUuids}
                onDeleteSelectedRecordUuids={onDeleteSelectedRecordUuids}
                onExportSelectedRecordUuids={onExportSelectedRecordUuids}
                onFetchSelectedRecordUuids={onFetchSelectedRecordUuids}
                onRevalidateSelectedRecordUuids={
                  onRevalidateSelectedRecordUuids
                }
                onSelectedRecordUuidsChange={setSelectedRecordUuids}
                records={recordsFilteredWithFilters}
                showRemoteProps={!onlyLocal}
                syncStatusFetched={syncStatusFetched}
                syncStatusLoading={syncStatusLoading}
              />
            )}
          </>
        )}
      </VView>
      {syncStatusFetched && <RecordsListLegend />}
      <RecordsListDock
        downloadMenuItems={downloadMenuItems}
        onNewRecordPress={canCreateNewRecord ? onNewRecordPress : undefined}
        onSendDataPress={onSendDataButtonPress}
        showRecordActions={recordsLength > 0}
        showSendDataButton={showSendDataButton}
      />
    </VView>
  );
};
