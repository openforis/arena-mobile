import React, { useCallback, useEffect, useMemo, useRef } from "react";
import RNMapView, { Marker, MarkerDragStartEndEvent } from "react-native-maps";
import { useNavigator, useScreenParams } from "navigation/navigator";
import { screenKeys } from "screens/screenKeys";

import { Button, IconButton, MapView, Text, VView } from "components";
import { CurrentLocationDot } from "components/MapView/CurrentLocationDot";
import { useCurrentLocationWatch } from "hooks";
import { LatLng } from "model";
import { DataEntryActions, useAppDispatch } from "state";
import { log } from "utils";

import styles from "./styles";
import { ArenaUuid } from "@openforis/arena-core";

export type LocationMapViewerParams = {
  latitude: number;
  longitude: number;
  nodeUuid?: ArenaUuid; // when set, the marker can be dragged to update the coordinate
  titleKey?: string;
  titleParams?: Record<string, string>;
};

export const LocationMapViewerScreen = () => {
  log.debug("rendering LocationMapViewerScreen");

  const params = useScreenParams<screenKeys.locationMapViewer>();
  const { nodeUuid, titleKey, titleParams } = params;
  const navigator = useNavigator();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (titleKey) {
      navigator.setOptions({ title: titleKey, titleParams });
    }
  }, [navigator, titleKey, titleParams]);

  const [savedPosition, setSavedPosition] = React.useState<LatLng>({
    latitude: Number(params.latitude),
    longitude: Number(params.longitude),
  });
  const [markerPosition, setMarkerPosition] =
    React.useState<LatLng>(savedPosition);

  const mapRef = useRef<RNMapView | null>(null);
  const currentLocation = useCurrentLocationWatch();

  const target = markerPosition;

  const initialRegion = useMemo(
    () => ({ ...savedPosition, latitudeDelta: 0.005, longitudeDelta: 0.005 }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const relocated =
    markerPosition.latitude !== savedPosition.latitude ||
    markerPosition.longitude !== savedPosition.longitude;

  const onMarkerDragEnd = useCallback((event: MarkerDragStartEndEvent) => {
    const { latitude: lat, longitude: lng } = event.nativeEvent.coordinate;
    setMarkerPosition({ latitude: lat, longitude: lng });
  }, []);

  const onSavePress = useCallback(() => {
    if (!nodeUuid) return;
    dispatch(
      DataEntryActions.updateCoordinateValueFromLatLong({
        nodeUuid,
        ...markerPosition,
      }),
    );
    setSavedPosition(markerPosition);
  }, [dispatch, markerPosition, nodeUuid]);

  const onFitPress = useCallback(() => {
    const coordinates = currentLocation ? [target, currentLocation] : [target];
    if (coordinates.length === 1) {
      mapRef.current?.animateToRegion(initialRegion);
      return;
    }
    mapRef.current?.fitToCoordinates(coordinates, {
      edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
      animated: true,
    });
  }, [currentLocation, initialRegion, target]);

  return (
    <VView style={styles.container}>
      <MapView
        ref={mapRef}
        initialRegion={initialRegion}
        style={styles.map}
        toolbarEnabled={false}
      >
        <Marker
          coordinate={target}
          draggable={!!nodeUuid}
          onDragEnd={onMarkerDragEnd}
        />
        {currentLocation && (
          <CurrentLocationDot
            accuracy={currentLocation.accuracy}
            coordinate={currentLocation}
          />
        )}
      </MapView>
      {nodeUuid && (
        <VView style={styles.bottomPanel}>
          {relocated ? (
            <Button
              icon="content-save"
              onPress={onSavePress}
              textKey="dataEntry:coordinate.saveNewPosition"
            />
          ) : (
            <Text
              style={styles.hint}
              textKey="dataEntry:coordinate.longPressMarkerToMove"
            />
          )}
        </VView>
      )}
      <IconButton
        icon="crosshairs-gps"
        onPress={onFitPress}
        style={[styles.fitButton, nodeUuid && styles.fitButtonAbovePanel]}
      />
    </VView>
  );
};
