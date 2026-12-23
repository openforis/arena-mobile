import React from "react";
import { StyleSheet, View } from "react-native";
import {
  Checkbox as RNPCheckbox,
  RadioButton as RNPRadioButton,
  TouchableRipple,
  useTheme,
} from "react-native-paper";

import { ChoiceItem, HView, Text, VView } from "components";
import { ItemImages, ItemImagesDisplay } from "model";

import { ItemImageThumbnail } from "./ItemImageThumbnail";
import { ArenaUuid } from "@openforis/arena-core";

const thumbnailSize = 48;

const styles = StyleSheet.create({
  list: { gap: 6 },
  listItemContent: { gap: 8, paddingRight: 8 },
  label: { flex: 1 },
  tiles: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tile: { width: "47%", borderRadius: 8, overflow: "hidden" },
  tileImage: { width: "100%", aspectRatio: 4 / 3 },
  tileFooter: { alignItems: "center", paddingRight: 8 },
});

type Item = { uuid: ArenaUuid; props?: object };

type Props<T extends Item> = {
  display: ItemImagesDisplay;
  itemLabelFunction: (item: T) => string;
  items: T[];
  // checkboxes when true, radio buttons otherwise
  multiple?: boolean;
  isSelected: (item: T) => boolean;
  onItemPress: (item: T) => void;
};

type ItemProps<T extends Item> = {
  item: T;
  label: string;
  multiple: boolean;
  onPress: () => void;
  selected: boolean;
};

const ChoiceControl = ({
  multiple,
  onPress,
  selected,
}: {
  multiple: boolean;
  onPress: () => void;
  selected: boolean;
}) => {
  const status = selected ? "checked" : "unchecked";
  return multiple ? (
    <RNPCheckbox.Android onPress={onPress} status={status} />
  ) : (
    <RNPRadioButton.Android onPress={onPress} status={status} value="" />
  );
};

// row: radio button / checkbox, image, label
const ItemChoiceRow = <T extends Item>(props: ItemProps<T>) => {
  const { item, label, multiple, onPress, selected } = props;
  return (
    <ChoiceItem
      contentStyle={styles.listItemContent}
      multiple={multiple}
      onPress={onPress}
      selected={selected}
    >
      <ItemImageThumbnail
        item={item}
        itemLabel={label}
        placeholder
        size={thumbnailSize}
      />
      <Text style={styles.label}>{label}</Text>
    </ChoiceItem>
  );
};

// tile: large image, then radio button / checkbox and label
const ItemChoiceTile = <T extends Item>(props: ItemProps<T>) => {
  const { item, label, multiple, onPress, selected } = props;
  const { colors } = useTheme();
  return (
    <TouchableRipple
      accessibilityRole={multiple ? "checkbox" : "radio"}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[
        styles.tile,
        {
          backgroundColor: colors.surface,
          borderColor: selected ? colors.primary : colors.outlineVariant,
          borderWidth: selected ? 2 : 1,
        },
      ]}
    >
      <VView>
        <ItemImageThumbnail
          enlargeButton
          item={item}
          itemLabel={label}
          placeholder
          size={null}
          style={styles.tileImage}
        />
        <HView style={styles.tileFooter}>
          <ChoiceControl
            multiple={multiple}
            onPress={onPress}
            selected={selected}
          />
          <Text style={styles.label}>{label}</Text>
        </HView>
      </VView>
    </TouchableRipple>
  );
};

// the list with images is used only if some items have images (the default display is "thumbnails")
export const isItemChoiceListVisible = (
  display: ItemImagesDisplay,
  items: { props?: object }[],
): boolean =>
  display !== ItemImagesDisplay.none &&
  items.some((item) => ItemImages.getImages(item).length > 0);

// category items / taxa with their images, as a list (thumbnails) or as tiles: the image is part of the selectable item
export const ItemChoiceList = <T extends Item>(props: Props<T>) => {
  const {
    display,
    itemLabelFunction,
    items,
    multiple = false,
    isSelected,
    onItemPress,
  } = props;

  const tiles = display === ItemImagesDisplay.tiles;
  const ItemComponent = tiles ? ItemChoiceTile : ItemChoiceRow;

  return (
    <View style={tiles ? styles.tiles : styles.list}>
      {items.map((item) => (
        <ItemComponent
          key={item.uuid}
          item={item}
          label={itemLabelFunction(item)}
          multiple={multiple}
          onPress={() => onItemPress(item)}
          selected={isSelected(item)}
        />
      ))}
    </View>
  );
};
