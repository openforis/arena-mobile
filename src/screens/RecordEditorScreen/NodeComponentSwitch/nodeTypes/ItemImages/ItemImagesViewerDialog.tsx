import { useMemo, useState } from "react";
import { StyleSheet } from "react-native";

import { Dialog, HView, IconButton, Image, Text, VView } from "components";
import { ItemImage, ItemImages } from "model";
import { SurveySelectors } from "state";

import { useItemImageUri } from "./useItemImageUri";

const styles = StyleSheet.create({
  dialog: { display: "flex", height: "90%", padding: 5 },
  content: { flex: 1, gap: 8 },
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

  const image = images[index];
  const imageUri = useItemImageUri(image);
  const source = useMemo(
    () => (imageUri ? { uri: imageUri } : null),
    [imageUri],
  );

  if (!image) return null;

  const caption = ItemImages.getCaption(lang)(image);
  const { credit, pictureType } = image;
  const multiple = images.length > 1;

  return (
    <Dialog
      onClose={onClose}
      style={styles.dialog}
      title="dataEntry:itemImages.viewerTitle"
    >
      <VView style={styles.content}>
        <Text variant="titleMedium">{itemLabel}</Text>
        <Image
          defaultExtension={ItemImages.getExtension(image)}
          source={source}
          style={styles.image}
        />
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
    </Dialog>
  );
};
