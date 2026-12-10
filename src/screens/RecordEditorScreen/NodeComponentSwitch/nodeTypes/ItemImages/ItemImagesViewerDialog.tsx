import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet } from "react-native";

import {
  CloseIconButton,
  Dialog,
  FullScreenImageViewer,
  HView,
  IconButton,
  Image,
  Text,
  VView,
} from "components";
import { ItemImage, ItemImages } from "model";
import { SurveySelectors } from "state";

import { useItemImageUri } from "./useItemImageUri";

const styles = StyleSheet.create({
  dialog: { display: "flex", height: "90%", padding: 5 },
  content: { flex: 1, gap: 8 },
  header: { alignItems: "center", gap: 8, marginTop: 8 },
  label: { flex: 1 },
  imageContainer: { flex: 1 },
  image: { flex: 1, resizeMode: "contain" },
  navigation: { alignItems: "center", justifyContent: "center" },
});

type Props = {
  images: ItemImage[];
  itemLabel: string;
  onClose: () => void;
};

export const ItemImagesViewerDialog = (props: Props) => {
  const { images, itemLabel, onClose } = props;

  const lang = SurveySelectors.useCurrentSurveyPreferredLang();
  const [index, setIndex] = useState(0);
  const [fullScreen, setFullScreen] = useState(false);

  const image = images[index];
  const imageUri = useItemImageUri(image);
  const source = useMemo(
    () => (imageUri ? { uri: imageUri } : null),
    [imageUri],
  );
  const openFullScreen = useCallback(() => setFullScreen(true), []);
  const closeFullScreen = useCallback(() => setFullScreen(false), []);

  if (!image) return null;

  const caption = ItemImages.getCaption(lang)(image);
  const { credit, pictureType } = image;
  const multiple = images.length > 1;
  const extension = ItemImages.getExtension(image);

  return (
    <Dialog onClose={onClose} showCloseButton={false} style={styles.dialog}>
      <VView style={styles.content}>
        <HView style={styles.header}>
          <Text style={styles.label} variant="titleMedium">
            {itemLabel}
          </Text>
          <CloseIconButton onPress={onClose} testID="dialog-close-button" />
        </HView>
        <Pressable
          accessibilityRole="imagebutton"
          accessibilityLabel={itemLabel}
          disabled={!imageUri}
          onPress={openFullScreen}
          style={styles.imageContainer}
        >
          <Image
            defaultExtension={extension}
            source={source}
            style={styles.image}
          />
        </Pressable>
        {pictureType && (
          <Text
            variant="labelLarge"
            textKey={`dataEntry:itemImages.pictureTypes.${pictureType}`}
          />
        )}
        {caption && <Text>{caption}</Text>}
        {credit && (
          <Text
            variant="bodySmall"
            textKey="dataEntry:itemImages.credit"
            textParams={{ credit }}
          />
        )}
        {multiple && (
          <HView style={styles.navigation}>
            <IconButton
              disabled={index === 0}
              icon="chevron-left"
              onPress={() => setIndex(index - 1)}
            />
            <Text>{`${index + 1} / ${images.length}`}</Text>
            <IconButton
              disabled={index === images.length - 1}
              icon="chevron-right"
              onPress={() => setIndex(index + 1)}
            />
          </HView>
        )}
      </VView>
      {fullScreen && imageUri && (
        <FullScreenImageViewer
          defaultExtension={extension}
          imageUri={imageUri}
          onClose={closeFullScreen}
        />
      )}
    </Dialog>
  );
};
