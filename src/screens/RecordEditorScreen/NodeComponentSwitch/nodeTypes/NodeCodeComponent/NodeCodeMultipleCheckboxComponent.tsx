import React, { useCallback } from "react";

import { ArenaCategoryItem } from "@openforis/arena-core";

import { Checkbox, HView } from "components";
import { ItemImagesDisplay } from "model";

import { ItemWithImage } from "../ItemImages";

import styles from "./styles";

type NodeCodeMultipleCheckboxComponentProps = {
  editable?: boolean;
  imagesDisplay: ItemImagesDisplay;
  itemLabelFunction: (item: ArenaCategoryItem) => string;
  items: ArenaCategoryItem[];
  onItemAdd: (uuid: string) => void;
  onItemRemove: (uuid: string) => void;
  selectedItems?: ArenaCategoryItem[];
};

export const NodeCodeMultipleCheckboxComponent = (
  props: NodeCodeMultipleCheckboxComponentProps,
) => {
  const {
    editable,
    imagesDisplay,
    itemLabelFunction,
    items,
    onItemAdd,
    onItemRemove,
    selectedItems = [],
  } = props;

  const onItemSelect = useCallback(
    (item: ArenaCategoryItem) => {
      const wasSelected = selectedItems.includes(item);
      if (wasSelected) {
        onItemRemove(item.uuid);
      } else {
        onItemAdd(item.uuid);
      }
    },
    [onItemAdd, onItemRemove, selectedItems],
  );

  return (
    <HView style={styles.container}>
      {items.map((item) => {
        const label = itemLabelFunction(item);
        return (
          <ItemWithImage
            key={item.uuid}
            display={imagesDisplay}
            item={item}
            itemLabel={label}
          >
            <Checkbox
              label={label}
              labelIsI18nKey={false}
              disabled={!editable}
              checked={selectedItems.includes(item)}
              onPress={() => onItemSelect(item)}
              style={styles.item}
            />
          </ItemWithImage>
        );
      })}
    </HView>
  );
};
