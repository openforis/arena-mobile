import { ArenaCategoryItem } from "@openforis/arena-core";

import { HView, Text } from "components";
import { ItemImagesDisplay } from "model";

import { ItemImageThumbnail } from "../ItemImages";
import styles from "./styles";

type NodeCodeReadOnlyValueProps = {
  imagesDisplay: ItemImagesDisplay;
  itemLabelFunction: (item: ArenaCategoryItem) => string;
  selectedItems?: ArenaCategoryItem[];
};

export const NodeCodeReadOnlyValue = (props: NodeCodeReadOnlyValueProps) => {
  const { imagesDisplay, itemLabelFunction, selectedItems = [] } = props;

  const itemLabels = selectedItems.map(itemLabelFunction).join("; ");
  const showImages = imagesDisplay !== ItemImagesDisplay.none;

  return (
    <HView style={styles.container}>
      {showImages &&
        selectedItems.map((item) => (
          <ItemImageThumbnail
            key={item.uuid}
            item={item}
            itemLabel={itemLabelFunction(item)}
          />
        ))}
      <Text variant="bodyLarge" style={styles.item}>
        {itemLabels}
      </Text>
    </HView>
  );
};
