import React, { memo, useCallback } from "react";
import { StyleProp, TextStyle } from "react-native";

import {
  ArenaNodeDefCoordinate,
  NodeDefs,
  Objects,
} from "@openforis/arena-core";

import {
  DeleteIconButton,
  HView,
  IconButton,
  OpenMapButton,
  Text,
  TextInput,
  VView,
} from "components";
import { LocationWatchingMonitor } from "components/LocationWatchingMonitor";
import { log } from "utils";
import { SrsDropdown } from "../../../SrsDropdown";
import { useNodeCoordinateComponent } from "./useNodeCoordinateComponent";
import { LocationNavigator } from "./LocationNavigator";
import { CoordinateTargetMapButton } from "./CoordinateTargetMapButton";
import { useCoordinateMapTitleParams } from "./useCoordinateMapTitleParams";
import { NodeComponentProps } from "../nodeComponentPropTypes";
import { CoordinateUiField } from "./coordinateValueTypes";

import styles from "./styles";

const buttonSize = 24;
const deleteButtonSize = 20;

type Props = NodeComponentProps<ArenaNodeDefCoordinate>;

export const NodeCoordinateComponent = memo((props: Props) => {
  const { nodeDef, nodeUuid } = props;

  log.debug(
    `rendering NodeCoordinateComponent for ${NodeDefs.getName(nodeDef)}`,
  );

  const {
    accuracy,
    activeLocationSourceId,
    applicable,
    availableGpsSources,
    compassNavigatorVisible,
    connectingSourceId,
    deleteButtonVisible,
    distanceTarget,
    editable,
    gpsSourcesLoading,
    hideCompassNavigator,
    includedExtraFields,
    inputFieldsEditable,
    locationAccuracyThreshold,
    locationSourceUnavailable,
    locationWatchElapsedTime,
    locationWatchStatus,
    locationWatchTimeout,
    onCancelGpsConnectPress,
    onChangeSrs,
    onChangeValueField,
    onClearPress,
    onCompassNavigatorUseCurrentLocation,
    onGpsDevicePaired,
    onSelectGpsSource,
    onStartGpsPress,
    onStopGpsPress,
    preferredGpsSourceId,
    showCompassNavigator,
    srs,
    srsIndex,
    uiValue,
    watchingLocation,
  } = useNodeCoordinateComponent(props);

  const mapTitleParams = useCoordinateMapTitleParams(nodeDef);

  const actionsVisible =
    !watchingLocation && (uiValue || distanceTarget || deleteButtonVisible);

  const createNumericFieldFormItem = useCallback(
    ({
      fieldKey,
      labelStyle = styles.formItemLabel,
    }: {
      fieldKey: CoordinateUiField;
      labelStyle?: StyleProp<TextStyle>;
    }) => (
      <HView key={fieldKey} style={styles.formItem}>
        <Text style={labelStyle} textKey={`dataEntry:coordinate.${fieldKey}`} />
        <TextInput
          editable={inputFieldsEditable && !watchingLocation}
          keyboardType="numeric"
          style={[
            styles.numericTextInput,
            ...(applicable ? [] : [styles.textInputNotApplicable]),
          ]}
          onChange={onChangeValueField(fieldKey)}
          value={uiValue?.[fieldKey] ?? ""}
        />
      </HView>
    ),
    [
      applicable,
      inputFieldsEditable,
      onChangeValueField,
      uiValue,
      watchingLocation,
    ],
  );

  return (
    <VView style={styles.mainContainer}>
      <VView style={styles.fieldsWrapper}>
        {createNumericFieldFormItem({ fieldKey: "x" })}
        {createNumericFieldFormItem({ fieldKey: "y" })}
      </VView>
      <HView style={styles.formItem}>
        <Text style={styles.formItemLabel} textKey="common:srs" />
        <SrsDropdown
          editable={editable && !watchingLocation}
          onChange={onChangeSrs}
          value={srs}
        />
      </HView>
      {includedExtraFields.map((fieldKey) =>
        createNumericFieldFormItem({
          fieldKey,
          labelStyle: styles.extraFieldFormItemLabel,
        }),
      )}
      {
        // always show accuracy (as read-only if not included in extra fields)
        !Objects.isEmpty(accuracy) &&
          !includedExtraFields.includes("accuracy") &&
          createNumericFieldFormItem({
            fieldKey: "accuracy",
            labelStyle: styles.extraFieldFormItemLabel,
          })
      }
      {actionsVisible && (
        <HView style={styles.actionsRow}>
          <HView style={styles.mapActions}>
            {uiValue && (
              <OpenMapButton
                labelKey="dataEntry:coordinate.openMap"
                nodeUuid={inputFieldsEditable ? nodeUuid : undefined}
                point={uiValue}
                srsIndex={srsIndex}
                testID="coordinate-open-map-button"
                titleKey="dataEntry:coordinate.map.attributeViewerTitle"
                titleParams={mapTitleParams}
              />
            )}
            {distanceTarget && (
              <>
                <IconButton
                  icon="compass-outline"
                  onPress={showCompassNavigator}
                  size={buttonSize}
                  testID="coordinate-navigate-to-target-button"
                />
                <CoordinateTargetMapButton
                  nodeDef={nodeDef}
                  size={buttonSize}
                  targetPoint={distanceTarget}
                />
              </>
            )}
          </HView>
          {deleteButtonVisible && (
            // small and far from the other buttons: not to be pressed by mistake
            <DeleteIconButton
              mode="text"
              onPress={onClearPress}
              size={deleteButtonSize}
            />
          )}
        </HView>
      )}
      {editable && (
        <LocationWatchingMonitor
          activeLocationSourceId={activeLocationSourceId}
          availableGpsSources={availableGpsSources}
          connectingSourceId={connectingSourceId}
          gpsSourcesLoading={gpsSourcesLoading}
          locationAccuracy={accuracy}
          locationAccuracyThreshold={locationAccuracyThreshold}
          locationSourceUnavailable={locationSourceUnavailable}
          locationWatchElapsedTime={locationWatchElapsedTime}
          locationWatchStatus={locationWatchStatus}
          locationWatchTimeout={locationWatchTimeout}
          onCancelConnecting={onCancelGpsConnectPress}
          onGpsDevicePaired={onGpsDevicePaired}
          onSelectGpsSource={onSelectGpsSource}
          onStart={onStartGpsPress}
          onStop={onStopGpsPress}
          preferredGpsSourceId={preferredGpsSourceId}
        />
      )}
      {compassNavigatorVisible && (
        <LocationNavigator
          onDismiss={hideCompassNavigator}
          onUseCurrentLocation={onCompassNavigatorUseCurrentLocation}
          // opened only from the button shown when the target exists
          targetPoint={distanceTarget!}
        />
      )}
    </VView>
  );
});

NodeCoordinateComponent.displayName = "NodeCoordinateComponent";
