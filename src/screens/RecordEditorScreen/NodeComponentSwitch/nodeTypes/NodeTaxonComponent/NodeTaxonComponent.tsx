import { memo, useState } from "react";

import {
  ArenaNodeDefTaxon,
  ArenaRecordNodeValueTaxon,
  NodeDefs,
} from "@openforis/arena-core";

import { Button, CloseIconButton, HView, Text, VView, View } from "components";
import { ItemImages, ItemImagesDisplay, RecordEditViewMode } from "model";
import { DataEntrySelectors, SurveyOptionsSelectors } from "state";
import { log } from "utils";

import { useNodeComponentLocalState } from "../../../useNodeComponentLocalState";
import { NodeTaxonEditDialog } from "./NodeTaxonEditDialog";
import { NodeTaxonAutocomplete } from "./NodeTaxonAutocomplete";
import { SelectedTaxonCard } from "./SelectedTaxonCard";
import { TaxonValuePreview } from "../../../NodeValuePreview/TaxonValuePreview";
import { useTaxonByNodeValue } from "../../../NodeValuePreview/useTaxonByNodeValue";
import { useDynamicStyles } from "./useDynamicStyles";
import { NodeComponentProps } from "../nodeComponentPropTypes";
import styles from "./styles";

type Props = NodeComponentProps<ArenaNodeDefTaxon>;

export const NodeTaxonComponent = memo((props: Props) => {
  const {
    nodeDef,
    nodeUuid,
    parentNodeUuid,
    style,
    valueReplaceable = true,
  } = props;

  log.debug(`rendering NodeTaxonComponent for ${NodeDefs.getName(nodeDef)}`);
  const viewMode = SurveyOptionsSelectors.useRecordEditViewMode();
  const cycle = DataEntrySelectors.useRecordCycle();
  const imagesVisible =
    ItemImages.getDisplay(cycle)(nodeDef) !== ItemImagesDisplay.none;

  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const openEditDialog = () => setEditDialogOpen(true);
  const closeEditDialog = () => setEditDialogOpen(false);

  const { value, updateNodeValue, onClearPress } =
    useNodeComponentLocalState<ArenaRecordNodeValueTaxon>({
      nodeUuid,
    });

  const selectedTaxon = useTaxonByNodeValue({ value });
  const selectedTaxonVernacularName = selectedTaxon?.vernacularName;
  const { containerStyle, selectedTaxonContainerStyle } = useDynamicStyles({
    selectedTaxonVernacularName,
  });

  const renderSelectedTaxon = () => {
    if (!selectedTaxon) {
      return <Text textKey="dataEntry:taxon.taxonNotSelected" />;
    }
    if (imagesVisible && ItemImages.getImages(selectedTaxon).length > 0) {
      return (
        <SelectedTaxonCard
          nodeDef={nodeDef}
          onClearPress={valueReplaceable ? onClearPress : undefined}
          taxon={selectedTaxon}
        />
      );
    }
    return (
      <HView style={selectedTaxonContainerStyle}>
        <TaxonValuePreview nodeDef={nodeDef} value={value} />
        {valueReplaceable && (
          <CloseIconButton mode="text" onPress={onClearPress} />
        )}
      </HView>
    );
  };

  return (
    <VView style={[containerStyle, style]}>
      <View style={styles.selectedTaxonWrapper}>{renderSelectedTaxon()}</View>
      {valueReplaceable && viewMode === RecordEditViewMode.oneNode && (
        <NodeTaxonAutocomplete
          nodeDef={nodeDef}
          parentNodeUuid={parentNodeUuid}
          updateNodeValue={updateNodeValue}
        />
      )}
      {valueReplaceable && viewMode === RecordEditViewMode.form && (
        <>
          <Button
            icon="magnify"
            mode="contained-tonal"
            onPress={openEditDialog}
            style={styles.searchButton}
            textKey="dataEntry:taxon.search"
          />
          {editDialogOpen && (
            <NodeTaxonEditDialog
              onDismiss={closeEditDialog}
              nodeDef={nodeDef}
              parentNodeUuid={parentNodeUuid}
              selectedTaxon={selectedTaxon}
              updateNodeValue={updateNodeValue}
            />
          )}
        </>
      )}
    </VView>
  );
});

NodeTaxonComponent.displayName = "NodeTaxonComponent";
