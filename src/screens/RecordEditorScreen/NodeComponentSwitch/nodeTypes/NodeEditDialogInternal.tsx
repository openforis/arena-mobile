import * as React from "react";

import { ArenaAnyNodeDef, ArenaUuid } from "@openforis/arena-core";

import { Modal } from "components";

import { NodeDefFormItemHeader } from "screens/RecordEditorScreen/NodeDefFormItem/NodeDefFormItemHeader";
import { Functions } from "utils/Functions";

type Props = {
  children?: React.ReactNode;
  nodeDef: ArenaAnyNodeDef;
  onDismiss?: () => void;
  parentNodeUuid?: ArenaUuid;
};

export const NodeEditDialogInternal = (props: Props) => {
  const { children, nodeDef, onDismiss, parentNodeUuid } = props;

  return (
    <Modal
      onDismiss={onDismiss ?? Functions.voidFn}
      title={
        <NodeDefFormItemHeader
          nodeDef={nodeDef}
          parentNodeUuid={parentNodeUuid}
        />
      }
    >
      {children}
    </Modal>
  );
};
