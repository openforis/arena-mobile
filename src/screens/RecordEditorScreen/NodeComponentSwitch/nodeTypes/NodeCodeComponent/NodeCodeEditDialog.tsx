import React, { useCallback } from "react";

import {
  ArenaCategoryItem,
  ArenaNodeDefCode,
  NodeDefs,
  ArenaUuid,
} from "@openforis/arena-core";

import { NodeCodeAutocomplete } from "./NodeCodeAutocomplete";
import { NodeEditDialogInternal } from "../NodeEditDialogInternal";

type NodeCodeEditDialogProps = {
  editable?: boolean;
  imagesVisible?: boolean;
  itemLabelFunction: (item: ArenaCategoryItem) => string;
  items?: ArenaCategoryItem[];
  nodeDef: ArenaNodeDefCode;
  onDismiss?: () => void;
  onItemAdd: (uuid: ArenaUuid) => void;
  onItemRemove: (uuid: ArenaUuid) => void;
  onSingleValueChange: (uuid: ArenaUuid | undefined) => void;
  parentNodeUuid?: ArenaUuid;
  selectedItems?: ArenaCategoryItem[];
};

export const NodeCodeEditDialog = (props: NodeCodeEditDialogProps) => {
  const {
    editable = true,
    itemLabelFunction,
    items = [],
    imagesVisible,
    nodeDef,
    onDismiss,
    onItemAdd,
    onItemRemove,
    onSingleValueChange: onSingleValueChangeProp,
    parentNodeUuid,
    selectedItems = [],
  } = props;

  const multiple = NodeDefs.isMultiple(nodeDef);

  const onSingleValueChange = useCallback(
    (selectedItemUuid: ArenaUuid | undefined) => {
      onSingleValueChangeProp?.(selectedItemUuid);
      if (selectedItemUuid) {
        onDismiss?.();
      }
    },
    [onDismiss, onSingleValueChangeProp],
  );

  return (
    <NodeEditDialogInternal
      nodeDef={nodeDef}
      onDismiss={onDismiss}
      parentNodeUuid={parentNodeUuid}
    >
      <NodeCodeAutocomplete
        editable={editable}
        imagesVisible={imagesVisible}
        itemLabelFunction={itemLabelFunction}
        items={items}
        onItemAdd={onItemAdd}
        onItemRemove={onItemRemove}
        onSingleValueChange={onSingleValueChange}
        selectedItems={selectedItems}
        multiple={multiple}
      />
    </NodeEditDialogInternal>
  );
};
