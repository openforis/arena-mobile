import React from "react";
import { StyleSheet } from "react-native";

import { HView, VView } from "components";
import { ItemImagesDisplay } from "model";

import { ItemImageThumbnail } from "./ItemImageThumbnail";

const thumbnailSize = 32;
const tileSize = 96;

const styles = StyleSheet.create({
  row: { alignItems: "center", gap: 4 },
  tile: { alignItems: "center" },
});

type Props = {
  children: React.ReactNode;
  display: ItemImagesDisplay;
  item: { props?: object } | null | undefined;
  itemLabel: string;
};

// item control (checkbox, radio button...) with the image of the item next to it (thumbnails) or above it (tiles)
export const ItemWithImage = (props: Props) => {
  const { children, display, item, itemLabel } = props;

  if (display === ItemImagesDisplay.none) return children;

  if (display === ItemImagesDisplay.tiles) {
    return (
      <VView style={styles.tile}>
        <ItemImageThumbnail item={item} itemLabel={itemLabel} size={tileSize} />
        {children}
      </VView>
    );
  }
  return (
    <HView style={styles.row}>
      <ItemImageThumbnail
        item={item}
        itemLabel={itemLabel}
        size={thumbnailSize}
      />
      {children}
    </HView>
  );
};
