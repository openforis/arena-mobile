import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet } from "react-native";

import { Image } from "components";
import { ItemImages } from "model";
import { SettingsSelectors } from "state";

import { ItemImagesViewerDialog } from "./ItemImagesViewerDialog";
import { useItemImageUri } from "./useItemImageUri";

const styles = StyleSheet.create({
  image: { borderRadius: 4, resizeMode: "cover" },
});

type Props = {
  item: { props?: object } | null | undefined;
  itemLabel: string;
  size?: number;
};

// main image of the category item / taxon; pressing it opens the viewer with all the images
export const ItemImageThumbnail = (props: Props) => {
  const { item, itemLabel, size = 32 } = props;

  const showItemImages = SettingsSelectors.useShowItemImages();
  const [viewerOpen, setViewerOpen] = useState(false);

  const images = ItemImages.getImages(item);
  const mainImage = images[0];
  const imageUri = useItemImageUri(mainImage);
  const source = useMemo(
    () => (imageUri ? { uri: imageUri } : null),
    [imageUri],
  );
  const imageStyle = useMemo(
    () => [styles.image, { width: size, height: size }],
    [size],
  );
  const openViewer = useCallback(() => setViewerOpen(true), []);
  const closeViewer = useCallback(() => setViewerOpen(false), []);

  if (!showItemImages || !mainImage) return null;

  return (
    <>
      <Pressable
        accessibilityRole="imagebutton"
        accessibilityLabel={itemLabel}
        onPress={openViewer}
      >
        <Image
          defaultExtension={ItemImages.getExtension(mainImage)}
          source={source}
          style={imageStyle}
        />
      </Pressable>
      {viewerOpen && (
        <ItemImagesViewerDialog
          images={images}
          itemLabel={itemLabel}
          onClose={closeViewer}
        />
      )}
    </>
  );
};
