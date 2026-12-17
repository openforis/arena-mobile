import React, { JSX } from "react";
import {
  NodeDefs,
  NodeDefType,
  RecordNodeValueFormatter,
  Objects,
} from "@openforis/arena-core";

import { Text } from "components";
import { SurveySelectors } from "state";
import { log } from "utils";

import { NodeValuePreviewProps } from "./NodeValuePreviewPropTypes";

import { CoordinateValuePreview } from "./CoordinateValuePreview";
import { BooleanValuePreview } from "./BooleanValuePreview";
import { CodeValuePreview } from "./CodeValuePreview";
import { FileValuePreview } from "./FileValuePreview";
import { NodeGeoValuePreview } from "./NodeGeoValuePreview";
import { TaxonValuePreview } from "./TaxonValuePreview";
import { TextValuePreview } from "./TextValuePreview";

const componentByNodeDefType: Partial<
  Record<NodeDefType, (props: NodeValuePreviewProps) => JSX.Element | null>
> = {
  [NodeDefType.boolean]: BooleanValuePreview,
  [NodeDefType.code]: CodeValuePreview,
  [NodeDefType.coordinate]: CoordinateValuePreview,
  [NodeDefType.file]: FileValuePreview,
  [NodeDefType.geo]: NodeGeoValuePreview,
  [NodeDefType.taxon]: TaxonValuePreview,
  [NodeDefType.text]: TextValuePreview,
};

export const NodeValuePreview = (props: NodeValuePreviewProps) => {
  const { nodeDef, value } = props;

  log.debug(`rendering NodeValuePreview for ${NodeDefs.getName(nodeDef)}`);

  const survey = SurveySelectors.useCurrentSurvey();
  const cycle = SurveySelectors.useCurrentSurveyCycle()!;
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();

  if (!survey || Objects.isEmpty(value)) {
    return <Text>---</Text>;
  }

  const valueFormatted = RecordNodeValueFormatter.format({
    survey,
    cycle,
    nodeDef,
    value,
    showLabel: true,
    lang,
  });

  const component = componentByNodeDefType[NodeDefs.getType(nodeDef)];
  if (component) {
    return React.createElement(component, { nodeDef, value, valueFormatted });
  }
  return <Text variant="bodyLarge">{valueFormatted}</Text>;
};
