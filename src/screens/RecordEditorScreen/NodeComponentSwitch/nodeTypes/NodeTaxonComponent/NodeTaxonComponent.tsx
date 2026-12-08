import { memo, useState } from "react";

import {
  ArenaNodeDefTaxon,
  ArenaRecordNodeValueTaxon,
  NodeDefs,
} from "@openforis/arena-core";

import { Button, CloseIconButton, HView, Text, VView, View } from "components";
import { ItemImages, ItemImagesDisplay, RecordEditViewMode, Taxa } from "model";
import { DataEntrySelectors, SurveyOptionsSelectors } from "state";
import { log } from "utils";

import { useNodeComponentLocalState } from "../../../useNodeComponentLocalState";
import { NodeTaxonEditDialog } from "./NodeTaxonEditDialog";
import { NodeTaxonAutocomplete } from "./NodeTaxonAutocomplete";
import { TaxonValuePreview } from "../../../NodeValuePreview/TaxonValuePreview";
import { useTaxonByNodeValue } from "../../../NodeValuePreview/useTaxonByNodeValue";
import { ItemImageThumbnail } from "../ItemImages";
import { useDynamicStyles } from "./useDynamicStyles";
import { NodeComponentProps } from "../nodeComponentPropTypes";
import styles from "./styles";

type Props = NodeComponentProps<ArenaNodeDefTaxon>;

export const NodeTaxonComponent = memo((props: Props) => {
  const { nodeDef, nodeUuid, parentNodeUuid } = props;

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

  return (
    <VView style={containerStyle}>
      <View style={styles.selectedTaxonWrapper}>
        {selectedTaxon ? (
          <HView style={selectedTaxonContainerStyle}>
            {imagesVisible && (
              <ItemImageThumbnail
                item={selectedTaxon}
                itemLabel={
                  Taxa.taxonToString({ nodeDef, taxon: selectedTaxon })
                    ?.fullText ?? ""
                }
                size={48}
              />
            )}
            <TaxonValuePreview nodeDef={nodeDef} value={value} />
            <CloseIconButton onPress={onClearPress} />
          </HView>
        ) : (
          <Text textKey="dataEntry:taxon.taxonNotSelected" />
        )}
      </View>
      {viewMode === RecordEditViewMode.oneNode && (
        <NodeTaxonAutocomplete
          nodeDef={nodeDef}
          parentNodeUuid={parentNodeUuid}
          updateNodeValue={updateNodeValue}
        />
      )}
      {viewMode === RecordEditViewMode.form && (
        <>
          <Button
            icon="magnify"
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
