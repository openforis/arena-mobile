import { useCallback, useMemo, useState } from "react";
import {
  ImageStyle,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "react-native-paper";

import { IconButton, Image, Text } from "components";
import { ItemImages } from "model";
import { SettingsSelectors } from "state";

import { ItemImagesViewerDialog } from "./ItemImagesViewerDialog";
import { useItemImageUri } from "./useItemImageUri";

const styles = StyleSheet.create({
  container: { borderRadius: 4, overflow: "hidden" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  countBadge: {
    position: "absolute",
    right: 2,
    bottom: 2,
    minWidth: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: "center",
  },
  enlargeButton: { position: "absolute", left: 0, top: 0, margin: 4 },
});

type Props = {
  item: { props?: object } | null | undefined;
  itemLabel: string;
  // "enlarge" button on the image instead of opening the viewer when the image is pressed (e.g. in selectable tiles)
  enlargeButton?: boolean;
  // empty box of the same size when the item has no images (keeps the labels aligned)
  placeholder?: boolean;
  // null: no fixed size, set by the style (e.g. tiles)
  size?: number | null;
  style?: StyleProp<ViewStyle>;
};

// main image of the category item / taxon (with the number of images if more than one); the viewer shows all of them
export const ItemImageThumbnail = (props: Props) => {
  const {
    item,
    itemLabel,
    enlargeButton = false,
    placeholder = false,
    size = 32,
    style,
  } = props;

  const { colors } = useTheme();
  const showItemImages = SettingsSelectors.useShowItemImages();
  const [viewerOpen, setViewerOpen] = useState(false);

  const images = ItemImages.getImages(item);
  const mainImage = images[0];
  const imageUri = useItemImageUri(mainImage);
  const source = useMemo(
    () => (imageUri ? { uri: imageUri } : null),
    [imageUri],
  );
  const containerStyle = useMemo(
    () => [
      styles.container,
      size === null ? null : { width: size, height: size },
      { backgroundColor: colors.surfaceVariant },
      style,
    ],
    [colors.surfaceVariant, size, style],
  );
  const openViewer = useCallback(() => setViewerOpen(true), []);
  const closeViewer = useCallback(() => setViewerOpen(false), []);

  if (!showItemImages) return null;
  if (!mainImage) return placeholder ? <View style={containerStyle} /> : null;

  const imageElement = (
    <Image
      defaultExtension={ItemImages.getExtension(mainImage)}
      source={source}
      style={styles.image as StyleProp<ImageStyle>}
    />
  );
  const countBadge = images.length > 1 && (
    <View
      style={[styles.countBadge, { backgroundColor: colors.inverseSurface }]}
    >
      <Text style={{ color: colors.inverseOnSurface }} variant="labelSmall">
        {String(images.length)}
      </Text>
    </View>
  );

  return (
    <>
      {enlargeButton ? (
        <View style={containerStyle}>
          {imageElement}
          {countBadge}
          <IconButton
            icon="arrow-expand"
            onPress={openViewer}
            size={16}
            style={styles.enlargeButton}
          />
        </View>
      ) : (
        <Pressable
          accessibilityRole="imagebutton"
          accessibilityLabel={itemLabel}
          onPress={openViewer}
          style={containerStyle}
        >
          {imageElement}
          {countBadge}
        </Pressable>
      )}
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
