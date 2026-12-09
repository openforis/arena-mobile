import * as Location from "expo-location";

import { changeLanguage } from "localization";
import {
  CustomMapLayer,
  ImportedMap,
  SettingsModel,
  SettingsObject,
} from "model";
import {
  CustomMapLayersService,
  ImportedMapsService,
  SettingsService,
} from "service";
import { Permissions } from "utils";

import { ToastActions } from "../toast";
import type { AppDispatch } from "../store";
import { SettingsSliceActions } from "./reducer";

const setSettings =
  (settings: Partial<SettingsObject>) => (dispatch: AppDispatch) => {
    dispatch(SettingsSliceActions.set(settings));
  };

const initSettings = () => async (dispatch: AppDispatch) => {
  const settings = await SettingsService.fetchSettings();
  dispatch(setSettings(settings));
};

// web preview: no stored settings, the ones of a new installation are used (not saved)
const initDefaultSettings = () => (dispatch: AppDispatch) => {
  dispatch(setSettings(SettingsService.getDefaultSettings()));
};

const updateSetting =
  <K extends keyof SettingsObject>({
    key,
    value,
  }: {
    key: K;
    value: SettingsObject[K];
  }) =>
  async (dispatch: AppDispatch) => {
    let canPersist = true;

    if (key === SettingsModel.SettingKey.locationGpsLocked) {
      if (value) {
        canPersist = await dispatch(startGpsLocking());
      } else {
        _stopGpsLocking();
      }
    } else if (key === SettingsModel.SettingKey.language) {
      changeLanguage(value as SettingsObject["language"]);
    }
    if (canPersist) {
      const settingsUpdated = await SettingsService.updateSetting({
        key,
        value,
      });
      dispatch(setSettings(settingsUpdated));
    }
  };

const updateSettings =
  (settings: SettingsObject) => async (dispatch: AppDispatch) => {
    const settingsUpdated = { ...settings };
    delete settingsUpdated["password"];
    await SettingsService.saveSettings(settingsUpdated);
    dispatch(setSettings(settingsUpdated));
  };

const saveCustomMapLayer =
  ({ layer, apiKey }: { layer: CustomMapLayer; apiKey: string }) =>
  async (dispatch: AppDispatch) => {
    const settingsUpdated = await CustomMapLayersService.saveLayer({
      layer,
      apiKey,
    });
    dispatch(setSettings(settingsUpdated));
  };

const deleteCustomMapLayer =
  (layerId: string) => async (dispatch: AppDispatch) => {
    const settingsUpdated = await CustomMapLayersService.deleteLayer(layerId);
    dispatch(setSettings(settingsUpdated));
  };

const updateImportedMap =
  ({
    mapId,
    changes,
  }: {
    mapId: string;
    changes: Partial<Pick<ImportedMap, "name" | "visible" | "opacity">>;
  }) =>
  async (dispatch: AppDispatch) => {
    const settingsUpdated = await ImportedMapsService.updateMap(mapId, changes);
    if (settingsUpdated) {
      dispatch(setSettings(settingsUpdated));
    }
  };

const deleteImportedMap = (mapId: string) => async (dispatch: AppDispatch) => {
  const settingsUpdated = await ImportedMapsService.deleteMap(mapId);
  dispatch(setSettings(settingsUpdated));
};

// one fix per second (GPS receivers' usual rate) is enough to keep the GPS locked
const gpsLockingTimeInterval = 1000;

let gpsLockingSubscription: Location.LocationSubscription | null = null;
// incremented on every start/stop: a start superseded while awaiting drops its watch
let gpsLockingRequestId = 0;

const _startGpsLocking = async () => {
  const requestId = ++gpsLockingRequestId;
  if (!(await Permissions.requestLocationForegroundPermission())) return false;

  const subscription = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.BestForNavigation,
      distanceInterval: 0,
      timeInterval: gpsLockingTimeInterval,
    },
    (_location) => {},
  );
  if (requestId !== gpsLockingRequestId) {
    subscription.remove();
    return true;
  }
  gpsLockingSubscription?.remove();
  gpsLockingSubscription = subscription;
  return true;
};

const startGpsLocking = () => async (dispatch: AppDispatch) => {
  const started = await _startGpsLocking();
  if (!started) {
    dispatch(ToastActions.show("settings:locationGpsLocked.error"));
  }
  return started;
};

const _stopGpsLocking = () => {
  gpsLockingRequestId++;
  gpsLockingSubscription?.remove();
  gpsLockingSubscription = null;
};

export const SettingsActions = {
  initSettings,
  initDefaultSettings,
  updateSetting,
  updateSettings,
  saveCustomMapLayer,
  deleteCustomMapLayer,
  updateImportedMap,
  deleteImportedMap,

  startGpsLocking,
};
