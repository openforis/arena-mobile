import React from "react";

import { ArenaAnyNodeDef, ArenaPoint, ArenaUuid } from "@openforis/arena-core";

import { OpenMapButton } from "components";
import { SurveySelectors } from "state";
import { useCoordinateDistanceTarget } from "./useCoordinateDistanceTarget";
import { useCoordinateMapTitleParams } from "./useCoordinateMapTitleParams";

type Props = {
  labelKey?: string;
  nodeDef: ArenaAnyNodeDef;
  targetPoint: ArenaPoint | null;
};

export const CoordinateTargetMapButton = (props: Props) => {
  const { labelKey, nodeDef, targetPoint } = props;
  const srsIndex = SurveySelectors.useCurrentSurveySrsIndex();
  const titleParams = useCoordinateMapTitleParams(nodeDef);
  if (!targetPoint) return null;
  return (
    <OpenMapButton
      icon="map-marker-radius"
      labelKey={labelKey}
      point={targetPoint}
      srsIndex={srsIndex}
      testID="coordinate-open-target-map-button"
      titleKey="dataEntry:coordinate.map.targetViewerTitle"
      titleParams={titleParams}
    />
  );
};

export const NodeCoordinateTargetMapButton = (props: {
  nodeDef: ArenaAnyNodeDef;
  nodeUuid: ArenaUuid;
}) => {
  const { nodeDef, nodeUuid } = props;
  const targetPoint = useCoordinateDistanceTarget({ nodeDef, nodeUuid });
  return (
    <CoordinateTargetMapButton nodeDef={nodeDef} targetPoint={targetPoint} />
  );
};
