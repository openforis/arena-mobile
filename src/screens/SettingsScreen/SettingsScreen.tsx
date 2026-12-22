import { useCallback, useMemo, useState } from "react";
import { useNavigator } from "navigation/navigator";

import { ConnectionToRemoteServerButton } from "appComponents/ConnectionToRemoteServerButton";
import { FullBackupButton } from "appComponents/FullBackupButton";

import { Button, FieldSet, HView, ScreenView, Text, VView } from "components";
import { MapProvider, SettingsModel, SettingsObject } from "model";
import { OfflineMapsTab } from "screens/OfflineMapsScreen/OfflineMapsScreen";
import { AppService } from "service/app/appService";
import {
  SettingsActions,
  SettingsSelectors,
  useAppDispatch,
  useConfirm,
} from "state";
import { useAppTheme } from "theme";
import { log, clearLogs } from "utils";

import { GpsSourceSettingsField } from "./GpsSourceSettingsField";
import { MapLayerSettingsField } from "./MapLayerSettingsField";
import { SettingsItem } from "./SettingsItem";
import styles from "./styles";

const settingsPropertiesEntries = Object.entries(SettingsModel.properties);

const settingGroupsOrder = [
  SettingsModel.SettingGroup.appearance,
  SettingsModel.SettingGroup.dataEntry,
  SettingsModel.SettingGroup.location,
  SettingsModel.SettingGroup.maps,
  SettingsModel.SettingGroup.images,
];

const settingsEntriesByGroup = settingGroupsOrder.map((group) => ({
  group,
  entries: settingsPropertiesEntries.filter(([, prop]) => prop.group === group),
}));

export const SettingsScreen = () => {
  log.debug(`rendering SettingsScreen`);
  const dispatch = useAppDispatch();
  const confirm = useConfirm();
  const navigator = useNavigator();
  const theme = useAppTheme();

  // same color as the FieldSet border
  const itemWrapperStyle = useMemo(
    () => [
      styles.settingsItemWrapper,
      { borderColor: theme.colors.outlineVariant },
    ],
    [theme.colors.outlineVariant],
  );

  const settingsStored = SettingsSelectors.useSettings();

  // values being saved, shown until the store is updated (or the change is rejected, e.g. GPS locking)
  const [pendingValues, setPendingValues] = useState<Partial<SettingsObject>>(
    {},
  );

  const settings: SettingsObject = useMemo(
    () => ({ ...settingsStored, ...pendingValues }),
    [pendingValues, settingsStored],
  );

  const onPropValueChange =
    ({ key }: { key: keyof SettingsObject }) =>
    async (value: unknown) => {
      const oldValue = settings[key];
      if (value === oldValue) return;
      setPendingValues((prev) => ({ ...prev, [key]: value }));
      try {
        // the value edited by the item of this setting
        await dispatch(
          SettingsActions.updateSetting({
            key,
            value: value as SettingsObject[typeof key],
          }),
        );
      } finally {
        setPendingValues((prev) => {
          if (!Object.is(prev[key], value)) return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }
    };

  const onExportLogsPress = useCallback(async () => {
    await AppService.exportLogsAndShareThem();
  }, []);

  const onClearLogsPress = useCallback(async () => {
    if (
      await confirm({
        messageKey: "app:logs.clear.confirmMessage",
      })
    ) {
      await clearLogs();
    }
  }, [confirm]);

  return (
    <ScreenView>
      <VView style={styles.settingsWrapper}>
        <ConnectionToRemoteServerButton style={styles.button} />
        {settingsEntriesByGroup.map(({ group, entries }) => {
          const visibleEntries = entries.filter(
            ([, prop]) => !prop.isDisabled?.({ settings }),
          );
          const isLocationGroup = group === SettingsModel.SettingGroup.location;
          const isMapsGroup = group === SettingsModel.SettingGroup.maps;
          if (visibleEntries.length === 0 && !isLocationGroup && !isMapsGroup)
            return null;
          return (
            <FieldSet
              key={group}
              headerKey={`settings:group.${group}`}
              headerStyle={styles.settingsGroupHeader}
            >
              {visibleEntries.map(([key, prop]) => (
                <VView key={key} style={itemWrapperStyle}>
                  <SettingsItem
                    settings={settings}
                    settingKey={key as keyof SettingsObject}
                    prop={prop}
                    onPropValueChange={onPropValueChange}
                  />
                </VView>
              ))}
              {isLocationGroup && (
                <VView style={itemWrapperStyle}>
                  <GpsSourceSettingsField />
                </VView>
              )}
              {isMapsGroup &&
                settings.mapProvider === MapProvider.freeLayers && (
                  <VView style={itemWrapperStyle}>
                    <MapLayerSettingsField />
                  </VView>
                )}
              {isMapsGroup && (
                <Button
                  icon="layers-plus"
                  onPress={() => navigator.navigateToCustomMapLayers()}
                  style={styles.offlineMapsButton}
                  textKey="offlineMaps:customLayers.title"
                />
              )}
              {isMapsGroup && (
                <Button
                  icon="map-marker-down"
                  onPress={() => navigator.navigateToOfflineMaps()}
                  style={styles.offlineMapsButton}
                  textKey="offlineMaps:title"
                />
              )}
              {isMapsGroup && (
                <Button
                  icon="map-legend"
                  onPress={() =>
                    navigator.navigateToOfflineMaps({
                      initialTab: OfflineMapsTab.importedMaps,
                    })
                  }
                  style={styles.offlineMapsButton}
                  textKey="importedMaps:title"
                />
              )}
            </FieldSet>
          );
        })}
        <FieldSet
          headerKey="app:backup"
          headerStyle={styles.settingsGroupHeader}
        >
          <FullBackupButton />
        </FieldSet>
        <FieldSet
          headerKey="app:logs.title"
          headerStyle={styles.settingsGroupHeader}
        >
          <Text
            style={styles.settingsItemDescription}
            textKey="app:logs.subtitle"
          />
          <HView style={styles.logsCardContent}>
            <Button
              icon="download"
              onPress={onExportLogsPress}
              textKey="app:logs.exportLabel"
            />
            <Button
              icon="trash-can-outline"
              onPress={onClearLogsPress}
              textKey="app:logs.clear.label"
            />
          </HView>
        </FieldSet>
      </VView>
    </ScreenView>
  );
};
