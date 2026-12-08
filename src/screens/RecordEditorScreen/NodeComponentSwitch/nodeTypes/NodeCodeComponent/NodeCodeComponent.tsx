import { memo } from "react";

import { ArenaNodeDefCode, NodeDefs } from "@openforis/arena-core";

import {
  DataEntrySelectors,
  SurveyOptionsSelectors,
  SurveySelectors,
} from "state";
import { log } from "utils";

import { ItemImages, ItemImagesDisplay } from "model";
import { RecordEditViewMode } from "model/RecordEditViewMode";

import { useNodeCodeComponentLocalState } from "./useNodeCodeComponentLocalState";
import { NodeCodeSingleRadioComponent } from "./NodeCodeSingleRadioComponent";
import { NodeCodeMultipleCheckboxComponent } from "./NodeCodeMultipleCheckboxComponent";
import { NodeCodeReadOnlyValue } from "./NodeCodeReadOnlyValue";
import { NodeCodeEditDialog } from "./NodeCodeEditDialog";
import { NodeCodePreview } from "./NodeCodePreview";
import { NodeCodeAutocomplete } from "./NodeCodeAutocomplete";
import { NodeCodeFindClosestSamplingPointDialog } from "./NodeCodeFindClosestSamplingPointDialog";
import { NodeComponentProps } from "../nodeComponentPropTypes";

const MAX_VISIBLE_ITEMS = 10;

type Props = NodeComponentProps<ArenaNodeDefCode>;

export const NodeCodeComponent = memo((props: Props) => {
  const { parentNodeUuid, nodeDef } = props;

  log.debug(`rendering NodeCodeComponent for ${NodeDefs.getName(nodeDef)}`);

  const {
    closeEditDialog,
    closeFindClosestSamplingPointDialog,
    editDialogOpen,
    findClosestSamplingPointDialogOpen,
    itemLabelFunction,
    items,
    onItemAdd,
    onItemRemove,
    onSingleValueChange,
    openEditDialog,
    openFindClosestSamplingPointDialog,
    selectedItems,
    selectedItemUuid,
  } = useNodeCodeComponentLocalState({
    parentNodeUuid,
    nodeDef,
  });

  const cycle = DataEntrySelectors.useRecordCycle();
  const isNodeDefEnumerator = SurveySelectors.useIsNodeDefEnumerator(nodeDef);
  const viewMode = SurveyOptionsSelectors.useRecordEditViewMode();

  const editable = !NodeDefs.isReadOnly(nodeDef) && !isNodeDefEnumerator;
  const multiple = NodeDefs.isMultiple(nodeDef);
  const imagesDisplay = ItemImages.getDisplay(cycle)(nodeDef);
  const imagesVisible = imagesDisplay !== ItemImagesDisplay.none;

  if (!editable) {
    return (
      <NodeCodeReadOnlyValue
        imagesDisplay={imagesDisplay}
        itemLabelFunction={itemLabelFunction}
        selectedItems={selectedItems}
      />
    );
  }

  if (
    items.length > MAX_VISIBLE_ITEMS ||
    NodeDefs.getLayoutRenderType(cycle)(nodeDef) === "dropdown"
  ) {
    if (viewMode === RecordEditViewMode.form) {
      return (
        <>
          <NodeCodePreview
            imagesDisplay={imagesDisplay}
            itemLabelFunction={itemLabelFunction}
            nodeDef={nodeDef}
            openEditDialog={openEditDialog}
            openFindClosestSamplingPointDialog={
              openFindClosestSamplingPointDialog
            }
            selectedItems={selectedItems}
          />
          {editDialogOpen && (
            <NodeCodeEditDialog
              editable={editable}
              imagesVisible={imagesVisible}
              itemLabelFunction={itemLabelFunction}
              items={items}
              nodeDef={nodeDef}
              onDismiss={closeEditDialog}
              onItemAdd={onItemAdd}
              onItemRemove={onItemRemove}
              onSingleValueChange={onSingleValueChange}
              parentNodeUuid={parentNodeUuid}
              selectedItems={selectedItems}
            />
          )}
          {findClosestSamplingPointDialogOpen && (
            <NodeCodeFindClosestSamplingPointDialog
              itemLabelFunction={itemLabelFunction}
              items={items}
              onDismiss={closeFindClosestSamplingPointDialog}
              onItemSelected={(selectedMinDistanceItem) => {
                onItemAdd(selectedMinDistanceItem.uuid);
                closeFindClosestSamplingPointDialog();
              }}
            />
          )}
        </>
      );
    }
    return (
      <NodeCodeAutocomplete
        editable={editable}
        imagesVisible={imagesVisible}
        itemLabelFunction={itemLabelFunction}
        items={items}
        multiple={multiple}
        onItemAdd={onItemAdd}
        onItemRemove={onItemRemove}
        onSingleValueChange={onSingleValueChange}
        selectedItems={selectedItems}
      />
    );
  }
  if (multiple) {
    return (
      <NodeCodeMultipleCheckboxComponent
        imagesDisplay={imagesDisplay}
        editable={editable}
        itemLabelFunction={itemLabelFunction}
        items={items}
        onItemAdd={onItemAdd}
        onItemRemove={onItemRemove}
        selectedItems={selectedItems}
      />
    );
  }
  return (
    <NodeCodeSingleRadioComponent
      imagesDisplay={imagesDisplay}
      editable={editable}
      itemLabelFunction={itemLabelFunction}
      items={items}
      onChange={onSingleValueChange}
      value={selectedItemUuid ?? undefined}
    />
  );
});

NodeCodeComponent.displayName = "NodeCodeComponent";
