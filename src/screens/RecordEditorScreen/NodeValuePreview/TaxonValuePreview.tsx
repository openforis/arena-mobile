import React from "react";

import {
  ArenaNodeDefTaxon,
  ArenaRecordNodeValueTaxon,
} from "@openforis/arena-core";

import { Text, VView } from "components";
import { ItemImages, ItemImagesDisplay } from "model";
import { Taxa } from "model/utils/Taxa";
import { DataEntrySelectors } from "state";

import { SelectedTaxonCard } from "../NodeComponentSwitch/nodeTypes/NodeTaxonComponent/SelectedTaxonCard";
import { NodeValuePreviewProps } from "./NodeValuePreviewPropTypes";
import { useTaxonByNodeValue } from "./useTaxonByNodeValue";

export const TaxonValuePreview = (props: NodeValuePreviewProps) => {
  const { nodeDef } = props;
  const value = props.value as ArenaRecordNodeValueTaxon | undefined;

  const taxon = useTaxonByNodeValue({ value });
  const cycle = DataEntrySelectors.useRecordCycle();

  if (!taxon) return null;

  // same card as when the attribute is editable (pressing the image opens the images viewer)
  if (
    ItemImages.getDisplay(cycle)(nodeDef) !== ItemImagesDisplay.none &&
    ItemImages.getImages(taxon).length > 0
  ) {
    return (
      <SelectedTaxonCard nodeDef={nodeDef as ArenaNodeDefTaxon} taxon={taxon} />
    );
  }

  const { scientificNameAndCode, vernacularNamePart } = Taxa.taxonToString({
    nodeDef,
    taxon,
  })!;

  return (
    <VView fullFlex>
      <Text variant="bodyLarge">{scientificNameAndCode}</Text>
      {vernacularNamePart && (
        <Text variant="bodyMedium">{vernacularNamePart}</Text>
      )}
    </VView>
  );
};
