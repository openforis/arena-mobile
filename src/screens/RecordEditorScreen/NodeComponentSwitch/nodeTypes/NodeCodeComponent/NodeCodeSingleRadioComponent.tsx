import React from "react";

import { ArenaCategoryItem } from "@openforis/arena-core";

import { HView, RadioButton, RadioButtonGroup } from "components";
import { ItemImagesDisplay } from "model";

import { ItemWithImage } from "../ItemImages";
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

  return (
    <RadioButtonGroup onValueChange={onChange} value={value}>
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
              <RadioButton
                disabled={!editable}
                label={label}
                style={styles.item}
                value={item.uuid}
              />
            </ItemWithImage>
          );
        })}
      </HView>
    </RadioButtonGroup>
  );
};
