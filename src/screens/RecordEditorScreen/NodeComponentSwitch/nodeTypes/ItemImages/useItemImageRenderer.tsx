import { useCallback, useMemo } from "react";

import { ItemImages } from "model";

import { ItemImageThumbnail } from "./ItemImageThumbnail";

const thumbnailSize = 40;

type Item = { props?: object };

// image shown in the list items (after the radio button / checkbox); undefined when the images are not visible
export const useItemImageRenderer = <T extends Item>({
  items,
  itemLabelFunction,
  visible,
}: {
  items: T[];
  itemLabelFunction: (item: T) => string;
  visible: boolean;
}): ((item: T) => React.ReactNode) | undefined => {
  // placeholders keep the labels aligned, only if some items have images
  const someItemsWithImages = useMemo(
    () =>
      visible && items.some((item) => ItemImages.getImages(item).length > 0),
    [items, visible],
  );
  const renderer = useCallback(
    (item: T) => (
      <ItemImageThumbnail
        item={item}
        itemLabel={itemLabelFunction(item)}
        placeholder
        size={thumbnailSize}
      />
    ),
    [itemLabelFunction],
  );
  return someItemsWithImages ? renderer : undefined;
};
