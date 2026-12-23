import React, { ReactNode } from "react";

import {
  ArenaAnyNodeDef,
  NodeDefs,
  Objects,
  ArenaUuid,
} from "@openforis/arena-core";

import { HView, Icon, Text, View, ViewMoreText } from "components";
import { useIsTextDirectionRtl } from "localization";
import { SurveySelectors } from "state/survey";
import { useAppTheme } from "theme";

import { NodeValidationIcon } from "../NodeValidationIcon";

import { useStyles } from "./styles";

type NodeDefFormItemHeaderProps = {
  endAccessory?: ReactNode;
  labelAccessory?: ReactNode;
  nodeDef: ArenaAnyNodeDef;
  parentNodeUuid?: ArenaUuid;
};

export const NodeDefFormItemHeader = (props: NodeDefFormItemHeaderProps) => {
  const { endAccessory, labelAccessory, nodeDef, parentNodeUuid } = props;

  const isRtl = useIsTextDirectionRtl();
  const styles = useStyles();
  const theme = useAppTheme();
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();

  const labelOrName = NodeDefs.getLabelOrName(nodeDef, lang);
  const description = NodeDefs.getDescription(nodeDef, lang);
  const showKeyIcon = NodeDefs.isKey(nodeDef);

  return (
    <>
      <HView
        fullWidth
        style={styles.nodeDefLabelContainer}
        textDirectionAware={false}
      >
        {showKeyIcon && (
          <View style={styles.keyIcon}>
            <Icon color={theme.colors.primary} size={18} source="key" />
          </View>
        )}
        <Text style={styles.nodeDefLabel} variant="titleMedium">
          {labelOrName}
        </Text>
        <NodeValidationIcon nodeDef={nodeDef} parentNodeUuid={parentNodeUuid} />
        {labelAccessory}
        {endAccessory}
      </HView>
      {!Objects.isEmpty(description) && (
        <ViewMoreText
          textStyle={
            isRtl
              ? styles.nodeDefDescriptionViewMoreTextRtl
              : styles.nodeDefDescriptionViewMoreText
          }
        >
          <Text style={styles.nodeDefDescriptionText}>{description}</Text>
        </ViewMoreText>
      )}
    </>
  );
};
