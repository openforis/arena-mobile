import React, { memo, ReactNode, useMemo } from "react";

import { NodeDefs, Objects } from "@openforis/arena-core";

import { Fade, VView } from "components";
import { RecordEditViewMode } from "model";
import {
  DataEntrySelectors,
  SettingsSelectors,
  SurveyOptionsSelectors,
  SurveySelectors,
} from "state";
import { log } from "utils";

import { CurrentRecordNodeValuePreview } from "../CurrentRecordNodeValuePreview";
import { NodeComponentSwitch } from "../NodeComponentSwitch/NodeComponentSwitch";
import { NodeComponentProps } from "../NodeComponentSwitch/nodeTypes/nodeComponentPropTypes";
import { PreviousCycleNodeValuePreview } from "../PreviousCycleNodeValuePreview";

import { KeyAttributeLockButton } from "./KeyAttributeLockButton";
import { NodeDefFormItemHeader } from "./NodeDefFormItemHeader";
import { useKeyAttributeLock } from "./useKeyAttributeLock";
import { useQualifierAttributeLocked } from "./useQualifierAttributeLock";

import { useStyles } from "./styles";

type NodeDefFormItemProps = NodeComponentProps & {
  headerEndAccessory?: ReactNode;
};

export const NodeDefFormItem = memo((props: NodeDefFormItemProps) => {
  const { headerEndAccessory, nodeDef, parentNodeUuid } = props;

  log.debug(`rendering NodeDefFormItem for ${NodeDefs.getName(nodeDef)}`);

  const { uuid: nodeDefUuid } = nodeDef;

  const styles = useStyles();
  const animationsEnabled = SettingsSelectors.useAnimationsEnabled();

  const viewMode = SurveyOptionsSelectors.useRecordEditViewMode();
  const cycle = DataEntrySelectors.useRecordCycle();
  const isNodeDefEnumerator = SurveySelectors.useIsNodeDefEnumerator(nodeDef);
  const visible = DataEntrySelectors.useRecordNodePointerVisibility({
    parentNodeUuid,
    nodeDefUuid,
  });
  const editable = DataEntrySelectors.useRecordNodePointerEditable({
    parentNodeUuid,
    nodeDefUuid,
  });
  const qualifierAttributeLocked = useQualifierAttributeLocked({ nodeDef });
  const keyAttributeLockAvailable =
    editable &&
    !qualifierAttributeLocked &&
    NodeDefs.isKey(nodeDef) &&
    !NodeDefs.isEntity(nodeDef) &&
    !NodeDefs.isReadOnly(nodeDef) &&
    !isNodeDefEnumerator;
  const keyAttributeFilled = DataEntrySelectors.useIsRecordAttributeFilled({
    parentNodeUuid,
    nodeDef,
  });
  // the edit lock is available only for records opened from the list, not for the ones just created
  const existingRecord = DataEntrySelectors.useRecordEditLockAvailable();
  const recordEditLocked = DataEntrySelectors.useRecordEditLocked();
  const lockKey = `${parentNodeUuid ?? "root"}:${nodeDefUuid}:${recordEditLocked}`;
  const isLinkedToPreviousCycleRecord =
    DataEntrySelectors.useIsLinkedToPreviousCycleRecord();
  const canEditRecord = DataEntrySelectors.useCanEditRecord();
  const hasRelevantIf = Objects.isNotEmpty(NodeDefs.getApplicable(nodeDef));
  const hasVisibleIf = Objects.isNotEmpty(NodeDefs.getVisibleIf(nodeDef));
  const canDisappear = hasRelevantIf || hasVisibleIf;

  const includedInPreviousCycleLink =
    !NodeDefs.isKey(nodeDef) &&
    NodeDefs.isIncludedInPreviousCycleLink(cycle)(nodeDef);

  const { canDisplayKeyLockButton, keyAttributeLocked, onKeyLockButtonPress } =
    useKeyAttributeLock({
      canEditRecord,
      existingRecord,
      keyAttributeFilled,
      keyAttributeLockAvailable,
      lockKey,
    });

  const keyAttributeLockButton = useMemo(
    () =>
      canDisplayKeyLockButton ? (
        <KeyAttributeLockButton
          keyAttributeLocked={keyAttributeLocked}
          nodeDefName={NodeDefs.getName(nodeDef)}
          onPress={onKeyLockButtonPress}
        />
      ) : null,
    [
      canDisplayKeyLockButton,
      keyAttributeLocked,
      nodeDef,
      onKeyLockButtonPress,
    ],
  );

  const formItemComponentStyle = useMemo(
    () => [
      styles.formItem,
      viewMode === RecordEditViewMode.oneNode ? styles.formItemOneNode : {},
    ],
    [viewMode, styles.formItem, styles.formItemOneNode],
  );

  const internalContainerStyle = useMemo(
    () => [
      styles.internalContainer,
      viewMode === RecordEditViewMode.oneNode ? { flex: 1 } : {},
    ],
    [viewMode, styles.internalContainer],
  );

  const editableFinal =
    canEditRecord &&
    !NodeDefs.isReadOnly(nodeDef) &&
    editable &&
    !keyAttributeLocked &&
    !qualifierAttributeLocked;

  const showNodeComponentSwitch = NodeDefs.isEntity(nodeDef) || editableFinal;

  const formItemComponent = useMemo(
    () => (
      <VView style={formItemComponentStyle}>
        <NodeDefFormItemHeader
          endAccessory={headerEndAccessory}
          nodeDef={nodeDef}
          parentNodeUuid={parentNodeUuid}
          labelAccessory={keyAttributeLockButton}
        />
        <VView style={internalContainerStyle}>
          {isLinkedToPreviousCycleRecord && includedInPreviousCycleLink && (
            <PreviousCycleNodeValuePreview nodeDef={nodeDef} />
          )}
          {showNodeComponentSwitch ? (
            <NodeComponentSwitch
              nodeDef={nodeDef}
              parentNodeUuid={parentNodeUuid}
            />
          ) : (
            <CurrentRecordNodeValuePreview
              nodeDef={nodeDef}
              parentNodeUuid={parentNodeUuid}
            />
          )}
        </VView>
      </VView>
    ),
    [
      showNodeComponentSwitch,
      formItemComponentStyle,
      headerEndAccessory,
      includedInPreviousCycleLink,
      internalContainerStyle,
      isLinkedToPreviousCycleRecord,
      keyAttributeLockButton,
      nodeDef,
      parentNodeUuid,
    ],
  );

  if (!visible) {
    return null;
  }

  if (
    canDisappear &&
    animationsEnabled &&
    viewMode !== RecordEditViewMode.oneNode
  ) {
    return <Fade visible={visible}>{formItemComponent}</Fade>;
  }

  return formItemComponent;
});

NodeDefFormItem.displayName = "NodeDefFormItem";
