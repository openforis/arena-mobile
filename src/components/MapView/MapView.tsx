import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { LayoutChangeEvent, StyleProp, View, ViewStyle } from "react-native";
import RNMapView, {
  MapPressEvent,
  MapType,
  PanDragEvent,
  PoiClickEvent,
  Region,
  UrlTile,
  UserLocationChangeEvent,
} from "react-native-maps";

import { useIsNetworkConnected } from "hooks/useIsNetworkConnected";
import { useTranslation } from "localization";
import { LatLng, MapLayers, MapProvider, ImportedMap } from "model";
import { OfflineMapTilesStorage } from "service/offlineMaps/offlineMapTilesStorage";
import { ImportedMapsStorage } from "service/importedMaps/importedMapsStorage";
import { SettingsSelectors } from "state/settings/selectors";
import { Environment } from "utils";

import { IconButton } from "../IconButton";
import { Text } from "../Text";
import { ImportedMapsPanel } from "./ImportedMapsPanel";
import styles from "./styles";
import { SurveyMapLayersOverlays } from "./SurveyMapLayersOverlays";
import { SurveyMapLayersPanel } from "./SurveyMapLayersPanel";
import { useSurveyMapLayers } from "./useSurveyMapLayers";

type EdgePadding = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

type FitToCoordinatesOptions = {
  edgePadding?: EdgePadding;
  animated?: boolean;
};

// tiles stored on the device ({tilesPath}/{z}/{x}/{y}), shown above the base map
export type MapTileOverlay = {
  key: string;
  // file system path (no file:// scheme)
  tilesPath: string;
  minZoom: number;
  maxZoom: number;
  opacity?: number;
};

type Props = {
  // when true, only the tile overlays (PDF maps) are shown, without the base map
  baseMapHidden?: boolean;
  children?: React.ReactNode;
  // buttons shown below the map type and PDF maps buttons (in the same column, so they never overlap)
  extraButtons?: React.ReactNode;
  // tile overlays shown in addition to the visible PDF maps
  extraTileOverlays?: MapTileOverlay[];
  fitToCoordinatesOnReady?: LatLng[];
  fitToCoordinatesOptions?: FitToCoordinatesOptions;
  fitOnlyOnce?: boolean;
  initialRegion: Region;
  // when specified, the given free map layer is used, ignoring the map provider in the settings
  layerId?: string;
  onMapReady?: () => void;
  onPanDrag?: (event: PanDragEvent) => void;
  // called (instead of onPress) when a point of interest of the base map is pressed
  onPoiClick?: (event: PoiClickEvent) => void;
  onPress?: (event: MapPressEvent) => void;
  onRegionChangeComplete?: (region: Region) => void;
  onUserLocationChange?: (event: UserLocationChangeEvent) => void;
  // called with the zoom level of the visible region (also with Apple Maps, that doesn't give the camera zoom)
  onZoomChange?: (zoom: number) => void;
  // PDF maps shown even when they are hidden in the settings
  importedMapIds?: string[];
  // when specified, it overrides the map provider in the settings
  provider?: MapProvider;
  showMapTypeSelector?: boolean;
  showsUserLocation?: boolean;
  style?: StyleProp<ViewStyle>;
  // when true, the areas of interest and preloaded map layers of the survey can't be shown (e.g. the screen shows them itself)
  surveyLayersHidden?: boolean;
  toolbarEnabled?: boolean;
};

const defaultEdgePadding: EdgePadding = {
  top: 24,
  right: 24,
  bottom: 24,
  left: 24,
};

const mapTypes: MapType[] = ["standard", "satellite", "hybrid"];

// pre-fetched tiles must not expire: they would be re-downloaded in background when online
const TILE_CACHE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

// PDF maps are drawn above the base map layer (zIndex -1) and below the other overlays
const IMPORTED_MAP_Z_INDEX = -0.5;
// tiles above the max zoom level of a layer are obtained scaling the ones of the max zoom
const SCALED_TILES_MAXIMUM_Z = 22;

// Android always scales the tiles above maximumNativeZ: with a higher maximumZ it would also request missing tiles
const getFreeLayerMaximumZ = (maxZoom: number): number =>
  Environment.isIOS ? Math.max(maxZoom, SCALED_TILES_MAXIMUM_Z) : maxZoom;

// time the name of the layer is shown after switching layer
const LAYER_NAME_VISIBILITY_MILLIS = 1500;

// zoom level (web mercator tiles of 256 px) of the region shown in a map of the specified width;
// computed from the region because the camera zoom is not available with Apple Maps
const computeZoom = (region: Region, mapWidth: number): number | null =>
  region.longitudeDelta > 0 && mapWidth > 0
    ? Math.log2((360 * mapWidth) / (region.longitudeDelta * 256))
    : null;

const getNextItem = <T,>(items: T[], current: T): T => {
  const currentIndex = items.indexOf(current);
  const nextIndex = (currentIndex + 1) % items.length;
  return items[nextIndex] ?? items[0]!;
};

export const MapView = forwardRef<RNMapView | null, Props>(
  (
    {
      baseMapHidden = false,
      children,
      extraButtons,
      extraTileOverlays,
      fitOnlyOnce = true,
      fitToCoordinatesOnReady,
      fitToCoordinatesOptions,
      layerId: layerIdProp,
      onMapReady,
      onRegionChangeComplete,
      onZoomChange,
      importedMapIds,
      provider: providerProp,
      showMapTypeSelector = true,
      style,
      surveyLayersHidden = false,
      initialRegion,
      onPress,
      onPanDrag,
      onPoiClick,
      onUserLocationChange,
      toolbarEnabled,
      showsUserLocation,
    },
    ref,
  ) => {
    const internalRef = useRef<RNMapView | null>(null);
    const [isMapReady, setIsMapReady] = useState(false);
    const hasAppliedFitRef = useRef(false);
    const [mapType, setMapType] = useState<MapType>("standard");
    const regionRef = useRef<Region>(initialRegion);
    const [mapWidth, setMapWidth] = useState(0);

    const { t } = useTranslation();
    const settings = SettingsSelectors.useSettings();
    const useFreeLayers =
      !!layerIdProp ||
      (providerProp ?? settings.mapProvider) === MapProvider.freeLayers;
    const [selectedLayerId, setSelectedLayerId] = useState<string>(
      () => layerIdProp ?? settings.mapLayer,
    );
    const layer = MapLayers.getLayer(layerIdProp ?? selectedLayerId);
    const hasAttribution = !!layer.attribution;
    const [attributionHeight, setAttributionHeight] = useState(0);
    const [layerNameVisible, setLayerNameVisible] = useState(false);
    const layerNameTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
      null,
    );
    const visibleImportedMaps = useMemo(
      () =>
        (settings.importedMaps ?? []).filter(
          (importedMap) =>
            importedMap.visible || importedMapIds?.includes(importedMap.id),
        ),
      [importedMapIds, settings.importedMaps],
    );
    const tileOverlays = useMemo<MapTileOverlay[]>(
      () => [
        ...visibleImportedMaps.map((importedMap) => ({
          key: importedMap.id,
          tilesPath: ImportedMapsStorage.getTilesCachePath(importedMap.id),
          minZoom: importedMap.minZoom,
          maxZoom: importedMap.maxZoom,
          opacity: importedMap.opacity,
        })),
        ...(extraTileOverlays ?? []),
      ],
      [extraTileOverlays, visibleImportedMaps],
    );
    const hasImportedMaps = (settings.importedMaps?.length ?? 0) > 0;
    const mapTypeSelectorVisible =
      showMapTypeSelector && (!layerIdProp || hasImportedMaps);
    const freeLayerVisible = useFreeLayers && !baseMapHidden;
    const [importedMapsPanelVisible, setImportedMapsPanelVisible] =
      useState(false);
    const {
      layers: surveyLayers,
      visibleLayerKeys: visibleSurveyLayerKeys,
      toggleLayer: toggleSurveyLayer,
      visibleLayersWithGeometries: visibleSurveyLayers,
    } = useSurveyMapLayers();
    const surveyLayersButtonVisible =
      showMapTypeSelector && !surveyLayersHidden && surveyLayers.length > 0;
    const [surveyLayersPanelVisible, setSurveyLayersPanelVisible] =
      useState(false);
    const networkConnected = useIsNetworkConnected();
    const offlineMode = !networkConnected;

    useImperativeHandle<RNMapView | null, RNMapView | null>(
      ref,
      () => internalRef.current,
    );

    useEffect(() => {
      if (!isMapReady || (fitOnlyOnce && hasAppliedFitRef.current)) return;
      if (!fitToCoordinatesOnReady || fitToCoordinatesOnReady.length < 3)
        return;

      internalRef.current?.fitToCoordinates(fitToCoordinatesOnReady, {
        edgePadding: fitToCoordinatesOptions?.edgePadding ?? defaultEdgePadding,
        animated: fitToCoordinatesOptions?.animated ?? false,
      });

      if (fitOnlyOnce) {
        hasAppliedFitRef.current = true;
      }
    }, [
      fitOnlyOnce,
      fitToCoordinatesOnReady,
      fitToCoordinatesOptions?.animated,
      fitToCoordinatesOptions?.edgePadding,
      isMapReady,
    ]);

    const onAttributionLayout = useCallback((event: LayoutChangeEvent) => {
      setAttributionHeight(Math.ceil(event.nativeEvent.layout.height));
    }, []);

    // the layer attribution is shown at the bottom of the map: the padding moves the logo
    // of the native map (Google/Apple) above it, so that it is not covered;
    // the padding must be set only when the map is ready (on Android it throws an error otherwise)
    const mapPadding = useMemo(
      () =>
        isMapReady &&
        freeLayerVisible &&
        hasAttribution &&
        attributionHeight > 0
          ? { top: 0, right: 0, bottom: attributionHeight, left: 0 }
          : undefined,
      [attributionHeight, freeLayerVisible, hasAttribution, isMapReady],
    );

    const onMapReadyCallback = useCallback(() => {
      setIsMapReady(true);
      onMapReady?.();
    }, [onMapReady]);

    // shows the name of the layer just selected for a short time
    const showLayerName = useCallback(() => {
      if (layerNameTimeoutRef.current) {
        clearTimeout(layerNameTimeoutRef.current);
      }
      setLayerNameVisible(true);
      layerNameTimeoutRef.current = setTimeout(() => {
        layerNameTimeoutRef.current = null;
        setLayerNameVisible(false);
      }, LAYER_NAME_VISIBILITY_MILLIS);
    }, []);

    useEffect(
      () => () => {
        if (layerNameTimeoutRef.current) {
          clearTimeout(layerNameTimeoutRef.current);
        }
      },
      [],
    );

    const handleMapTypeChange = useCallback(() => {
      showLayerName();
      if (useFreeLayers) {
        setSelectedLayerId((prevLayerId) =>
          getNextItem(
            MapLayers.getLayers().map((l) => l.id),
            prevLayerId,
          ),
        );
      } else {
        setMapType((prevMapType) => getNextItem(mapTypes, prevMapType));
      }
    }, [showLayerName, useFreeLayers]);

    const openImportedMapsPanel = useCallback(
      () => setImportedMapsPanelVisible(true),
      [],
    );
    const closeImportedMapsPanel = useCallback(
      () => setImportedMapsPanelVisible(false),
      [],
    );
    const openSurveyLayersPanel = useCallback(
      () => setSurveyLayersPanelVisible(true),
      [],
    );
    const closeSurveyLayersPanel = useCallback(
      () => setSurveyLayersPanelVisible(false),
      [],
    );
    const onZoomToImportedMap = useCallback((importedMap: ImportedMap) => {
      internalRef.current?.fitToCoordinates(importedMap.neatline, {
        edgePadding: defaultEdgePadding,
        animated: true,
      });
    }, []);

    const layerName = useFreeLayers
      ? MapLayers.getLayerLabel(layer, t)
      : t(`offlineMaps:mapTypes.${mapType}`);

    const notifyZoomChange = useCallback(
      (region: Region, width: number) => {
        if (!onZoomChange) return;
        const zoom = computeZoom(region, width);
        if (zoom !== null) onZoomChange(zoom);
      },
      [onZoomChange],
    );

    const onContainerLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const width = event.nativeEvent.layout.width;
        setMapWidth(width);
        notifyZoomChange(regionRef.current, width);
      },
      [notifyZoomChange],
    );

    const onRegionChangeCompleteInternal = useCallback(
      (region: Region) => {
        regionRef.current = region;
        notifyZoomChange(region, mapWidth);
        onRegionChangeComplete?.(region);
      },
      [mapWidth, notifyZoomChange, onRegionChangeComplete],
    );

    // on Android the Google base map is hidden (mapType "none"); on iOS the UrlTile replaces the Apple map content
    const effectiveMapType: MapType =
      (useFreeLayers || baseMapHidden) && Environment.isAndroid
        ? "none"
        : mapType;

    return (
      <View style={styles.container} onLayout={onContainerLayout}>
        <RNMapView
          ref={internalRef}
          style={style}
          initialRegion={initialRegion}
          onPress={onPress}
          onPanDrag={onPanDrag}
          onPoiClick={onPoiClick}
          onMapReady={onMapReadyCallback}
          onRegionChangeComplete={onRegionChangeCompleteInternal}
          mapPadding={mapPadding}
          mapType={effectiveMapType}
          toolbarEnabled={toolbarEnabled}
          onUserLocationChange={onUserLocationChange}
          showsUserLocation={showsUserLocation}
        >
          {freeLayerVisible && (
            <UrlTile
              // remount the tile overlay when the layer or the network status change
              key={`${layer.id}_${offlineMode}`}
              urlTemplate={layer.urlTemplate}
              minimumZ={layer.minZoom}
              maximumZ={getFreeLayerMaximumZ(layer.maxZoom)}
              maximumNativeZ={layer.maxZoom}
              offlineMode={offlineMode}
              shouldReplaceMapContent
              tileCacheMaxAge={TILE_CACHE_MAX_AGE_SECONDS}
              tileCachePath={OfflineMapTilesStorage.getLayerTileCachePath(
                layer.id,
              )}
              zIndex={-1}
            />
          )}
          {tileOverlays.map((overlay) => (
            <UrlTile
              // remount when the base map is hidden/shown (shouldReplaceMapContent is applied on creation)
              key={`${overlay.key}_${baseMapHidden}`}
              // tiles are only read from the device (offline mode): the url is never used
              urlTemplate={`file://${overlay.tilesPath}/{z}/{x}/{y}`}
              minimumZ={overlay.minZoom}
              maximumZ={SCALED_TILES_MAXIMUM_Z}
              maximumNativeZ={overlay.maxZoom}
              offlineMode
              opacity={overlay.opacity ?? 1}
              // on iOS it hides the Apple base map
              shouldReplaceMapContent={baseMapHidden}
              tileCacheMaxAge={TILE_CACHE_MAX_AGE_SECONDS}
              tileCachePath={overlay.tilesPath}
              zIndex={IMPORTED_MAP_Z_INDEX}
            />
          ))}
          {/* before the children: below the overlays of the screen */}
          <SurveyMapLayersOverlays items={visibleSurveyLayers} />
          {children}
        </RNMapView>
        {freeLayerVisible && hasAttribution && (
          <View
            onLayout={onAttributionLayout}
            pointerEvents="none"
            style={styles.attribution}
          >
            <Text style={styles.attributionText} numberOfLines={2}>
              {layer.attribution}
            </Text>
          </View>
        )}
        {freeLayerVisible && offlineMode && (
          <View style={styles.offlineBadge} pointerEvents="none">
            <Text
              style={styles.offlineBadgeText}
              textKey="offlineMaps:offlineMode"
            />
          </View>
        )}
        {layerNameVisible && (
          <View style={styles.layerNameContainer} pointerEvents="none">
            <Text style={styles.layerName}>{layerName}</Text>
          </View>
        )}
        {(mapTypeSelectorVisible ||
          surveyLayersButtonVisible ||
          !!extraButtons) && (
          <View style={styles.mapTypeSelector}>
            {mapTypeSelectorVisible && !layerIdProp && !baseMapHidden && (
              <IconButton
                icon="layers-outline"
                mode="contained"
                onPress={handleMapTypeChange}
                size={18}
              />
            )}
            {mapTypeSelectorVisible && hasImportedMaps && (
              <IconButton
                icon="map-legend"
                mode="contained"
                onPress={openImportedMapsPanel}
                size={18}
              />
            )}
            {surveyLayersButtonVisible && (
              <IconButton
                icon="vector-polygon"
                mode="contained"
                onPress={openSurveyLayersPanel}
                size={18}
                testID="map-survey-layers-button"
              />
            )}
            {extraButtons}
          </View>
        )}
        {importedMapsPanelVisible && (
          <ImportedMapsPanel
            onDismiss={closeImportedMapsPanel}
            onZoomToMap={onZoomToImportedMap}
          />
        )}
        {surveyLayersPanelVisible && (
          <SurveyMapLayersPanel
            layers={surveyLayers}
            onDismiss={closeSurveyLayersPanel}
            onLayerToggle={toggleSurveyLayer}
            visibleLayerKeys={visibleSurveyLayerKeys}
          />
        )}
      </View>
    );
  },
);

MapView.displayName = "MapViewWithInitialFit";
