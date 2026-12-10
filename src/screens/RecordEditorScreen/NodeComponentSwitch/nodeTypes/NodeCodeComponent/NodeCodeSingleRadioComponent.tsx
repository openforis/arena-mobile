import React from "react";

import { ArenaCategoryItem } from "@openforis/arena-core";

import { HView, RadioButton, RadioButtonGroup } from "components";
import { ItemImagesDisplay } from "model";

import { isItemChoiceListVisible, ItemChoiceList } from "../ItemImages";
import styles from "./styles";

type NodeCodeSingleRadioComponentProps = {
  editable?: boolean;
  imagesDisplay: ItemImagesDisplay;
  itemLabelFunction: (item: ArenaCategoryItem) => string;
  items: ArenaCategoryItem[];
  onChange: (value: string) => void;
  value?: string;
};

export const NodeCodeSingleRadioComponent = (
  props: NodeCodeSingleRadioComponentProps,
) => {
  const { editable, imagesDisplay, itemLabelFunction, items, onChange, value } =
    props;

  if (isItemChoiceListVisible(imagesDisplay, items)) {
    return (
      <ItemChoiceList
        display={imagesDisplay}
        isSelected={(item) => item.uuid === value}
        itemLabelFunction={itemLabelFunction}
        items={items}
        onItemPress={(item) => onChange(item.uuid)}
      />
    );
  }

  return (
    <RadioButtonGroup onValueChange={onChange} value={value}>
      <HView style={styles.container}>
        {items.map((item) => {
          const label = itemLabelFunction(item);
          return (
            <RadioButton
              key={item.uuid}
              disabled={!editable}
              label={label}
              style={styles.item}
              value={item.uuid}
            />
          );
        })}
      </HView>
    </RadioButtonGroup>
  );
};
