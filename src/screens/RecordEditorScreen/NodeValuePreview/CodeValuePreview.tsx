import { StyleSheet } from "react-native";

import { Surveys, ArenaUuid } from "@openforis/arena-core";

import { HView, Text } from "components";
import { ItemImages, ItemImagesDisplay } from "model";
import { DataEntrySelectors, SurveySelectors } from "state";

import { ItemImageThumbnail } from "../NodeComponentSwitch/nodeTypes/ItemImages";
import { NodeValuePreviewProps } from "./NodeValuePreviewPropTypes";

const thumbnailSize = 40;

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 8 },
  label: { flexShrink: 1 },
});

// selected category item, with its image (pressing it opens the images viewer)
export const CodeValuePreview = (props: NodeValuePreviewProps) => {
  const { nodeDef, valueFormatted } = props;
  const value = props.value as { itemUuid?: ArenaUuid } | undefined;

  const survey = SurveySelectors.useCurrentSurvey()!;
  const cycle = DataEntrySelectors.useRecordCycle();

  const itemUuid = value?.itemUuid;
  const item = itemUuid
    ? Surveys.getCategoryItemByUuid({ survey, itemUuid })
    : undefined;
  const imagesVisible =
    ItemImages.getDisplay(cycle)(nodeDef) !== ItemImagesDisplay.none &&
    ItemImages.getImages(item).length > 0;

  return (
    <HView style={styles.container}>
      {imagesVisible && (
        <ItemImageThumbnail
          item={item}
          itemLabel={valueFormatted ?? ""}
          size={thumbnailSize}
        />
      )}
      <Text style={styles.label} variant="bodyLarge">
        {valueFormatted}
      </Text>
    </HView>
  );
};
