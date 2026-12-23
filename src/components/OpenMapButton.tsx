import React, { useCallback, useMemo, useState } from "react";
import { useNavigator } from "navigation/navigator";

import {
  ArenaPoint,
  ArenaSRSIndex,
  Points,
  ArenaUuid,
} from "@openforis/arena-core";

import { Button } from "components/Button";
import { IconButton } from "components/IconButton";
import { MapAppChooserDialog } from "components/MapAppChooserDialog";
import { MapApp, MapAppsService } from "service/mapApps";
import { log } from "utils";

// coordinates can still be strings while being edited
type MapPoint = {
  srs?: string;
  x?: number | string | null;
  y?: number | string | null;
};

type Props = {
  icon?: string;
  // when set, a button with icon and text is shown
  labelKey?: string;
  nodeUuid?: ArenaUuid; // when set, the point can be moved in the in-app map
  point?: ArenaPoint | MapPoint | null;
  size?: number;
  srsIndex?: ArenaSRSIndex;
  testID?: string;
  titleKey?: string;
  titleParams?: Record<string, string>;
};

type ChooserState = { apps: MapApp[]; selectedId: string };

export const OpenMapButton = (props: Props) => {
  const {
    icon = "map",
    labelKey,
    nodeUuid,
    point,
    size = 30,
    srsIndex = undefined,
    testID,
    titleKey,
    titleParams,
  } = props;

  const navigator = useNavigator();
  const [chooser, setChooser] = useState<ChooserState | null>(null);

  const pointLatLng = useMemo(
    () => Points.toLatLong(point as ArenaPoint, srsIndex),
    [point, srsIndex],
  );

  // coordinates can be strings, but native maps require numbers
  const latitude = pointLatLng ? Number(pointLatLng.y) : undefined;
  const longitude = pointLatLng ? Number(pointLatLng.x) : undefined;

  const onPress = useCallback(async () => {
    if (latitude == null || longitude == null) return;
    try {
      setChooser(await MapAppsService.loadChoices({ latitude, longitude }));
    } catch (error) {
      log.error("error loading map apps", error);
      setChooser({ apps: [], selectedId: MapAppsService.inAppChoiceId });
    }
  }, [latitude, longitude]);

  const onClose = useCallback(() => setChooser(null), []);

  const onSelect = useCallback(
    (selectedId: string) =>
      setChooser((prev) => (prev ? { ...prev, selectedId } : prev)),
    [],
  );

  const onConfirm = useCallback(async () => {
    if (!chooser || latitude == null || longitude == null) return;
    const { selectedId } = chooser;
    setChooser(null);
    try {
      await MapAppsService.rememberChoice(selectedId);
      if (selectedId === MapAppsService.inAppChoiceId) {
        navigator.navigateToLocationMapViewer({
          latitude,
          longitude,
          nodeUuid,
          titleKey,
          titleParams,
        });
      } else {
        await MapAppsService.openApp(selectedId, { latitude, longitude });
      }
    } catch (error) {
      log.error("error opening map", error);
    }
  }, [
    chooser,
    latitude,
    longitude,
    navigator,
    nodeUuid,
    titleKey,
    titleParams,
  ]);

  if (!pointLatLng) return null;

  return (
    <>
      {labelKey ? (
        <Button
          icon={icon}
          mode="contained-tonal"
          onPress={onPress}
          testID={testID}
          textKey={labelKey}
        />
      ) : (
        <IconButton icon={icon} onPress={onPress} size={size} testID={testID} />
      )}
      {chooser && (
        <MapAppChooserDialog
          apps={chooser.apps}
          onClose={onClose}
          onConfirm={onConfirm}
          onSelect={onSelect}
          relocationAllowed={!!nodeUuid}
          selectedId={chooser.selectedId}
        />
      )}
    </>
  );
};
