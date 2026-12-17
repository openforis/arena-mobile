import React, { useCallback } from "react";

import { ArenaCategoryItem, ArenaUuid } from "@openforis/arena-core";

import { Checkbox, HView } from "components";
import { ItemImagesDisplay } from "model";

import { isItemChoiceListVisible, ItemChoiceList } from "../ItemImages";

import styles from "./styles";

type NodeCodeMultipleCheckboxComponentProps = {
  editable?: boolean;
  imagesDisplay: ItemImagesDisplay;
  itemLabelFunction: (item: ArenaCategoryItem) => string;
  items: ArenaCategoryItem[];
  onItemAdd: (uuid: ArenaUuid) => void;
  onItemRemove: (uuid: ArenaUuid) => void;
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

  if (isItemChoiceListVisible(imagesDisplay, items)) {
    return (
      <ItemChoiceList
        display={imagesDisplay}
        isSelected={(item) => selectedItems.includes(item)}
        itemLabelFunction={itemLabelFunction}
        items={items}
        multiple
        onItemPress={onItemSelect}
      />
    );
  }

  return (
    <HView style={styles.container}>
      {items.map((item) => {
        const label = itemLabelFunction(item);
        return (
          <Checkbox
            key={item.uuid}
            label={label}
            labelIsI18nKey={false}
            disabled={!editable}
            checked={selectedItems.includes(item)}
            onPress={() => onItemSelect(item)}
            style={styles.item}
          />
        );
      })}
    </HView>
  );
};
