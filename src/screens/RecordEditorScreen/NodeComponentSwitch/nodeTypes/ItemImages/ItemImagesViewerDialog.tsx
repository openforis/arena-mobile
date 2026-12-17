import { useCallback, useMemo, useRef, useState } from "react";
import {
  FlatList,
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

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
  imagesContainer: { flex: 1 },
  imageContainer: { height: "100%" },
  image: { flex: 1, resizeMode: "contain" },
  navigation: { alignItems: "center", justifyContent: "center" },
});

type ImagePageProps = {
  image: ItemImage;
  itemLabel: string;
  onPress: () => void;
  width: number;
};

const ImagePage = (props: ImagePageProps) => {
  const { image, itemLabel, onPress, width } = props;
  const imageUri = useItemImageUri(image);
  const source = useMemo(
    () => (imageUri ? { uri: imageUri } : null),
    [imageUri],
  );
  return (
    <Pressable
      accessibilityRole="imagebutton"
      accessibilityLabel={itemLabel}
      disabled={!imageUri}
      onPress={onPress}
      style={[styles.imageContainer, { width }]}
    >
      <Image
        defaultExtension={ItemImages.getExtension(image)}
        source={source}
        style={styles.image}
      />
    </Pressable>
  );
};

const imageKeyExtractor = (image: ItemImage) => image.fileUuid;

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
  const [pageWidth, setPageWidth] = useState(0);
  const listRef = useRef<FlatList<ItemImage>>(null);

  const image = images[index];
  const imageUri = useItemImageUri(image);
  const openFullScreen = useCallback(() => setFullScreen(true), []);
  const closeFullScreen = useCallback(() => setFullScreen(false), []);

  const goToImage = useCallback(
    (newIndex: number) => {
      if (newIndex < 0 || newIndex >= images.length) return;
      setIndex(newIndex);
      listRef.current?.scrollToIndex({ index: newIndex, animated: true });
    },
    [images.length],
  );
  const goToNextImage = useCallback(
    () => goToImage(index + 1),
    [goToImage, index],
  );
  const goToPreviousImage = useCallback(
    () => goToImage(index - 1),
    [goToImage, index],
  );

  const onImagesContainerLayout = useCallback(
    (event: LayoutChangeEvent) => setPageWidth(event.nativeEvent.layout.width),
    [],
  );
  // index of the image shown after a horizontal scroll
  const onScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (pageWidth <= 0) return;
      const newIndex = Math.round(
        event.nativeEvent.contentOffset.x / pageWidth,
      );
      setIndex(Math.max(0, Math.min(images.length - 1, newIndex)));
    },
    [images.length, pageWidth],
  );
  const getItemLayout = useCallback(
    (_data: ArrayLike<ItemImage> | null | undefined, itemIndex: number) => ({
      length: pageWidth,
      offset: pageWidth * itemIndex,
      index: itemIndex,
    }),
    [pageWidth],
  );
  const renderImagePage = useCallback(
    ({ item }: { item: ItemImage }) => (
      <ImagePage
        image={item}
        itemLabel={itemLabel}
        onPress={openFullScreen}
        width={pageWidth}
      />
    ),
    [itemLabel, openFullScreen, pageWidth],
  );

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
        <View onLayout={onImagesContainerLayout} style={styles.imagesContainer}>
          {pageWidth > 0 && (
            <FlatList
              ref={listRef}
              data={images}
              getItemLayout={getItemLayout}
              horizontal
              initialScrollIndex={index}
              keyExtractor={imageKeyExtractor}
              onMomentumScrollEnd={onScrollEnd}
              pagingEnabled
              renderItem={renderImagePage}
              showsHorizontalScrollIndicator={false}
            />
          )}
        </View>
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
              onPress={goToPreviousImage}
            />
            <Text>{`${index + 1} / ${images.length}`}</Text>
            <IconButton
              disabled={index === images.length - 1}
              icon="chevron-right"
              onPress={goToNextImage}
            />
          </HView>
        )}
      </VView>
      {fullScreen && imageUri && (
        <FullScreenImageViewer
          defaultExtension={extension}
          imageUri={imageUri}
          onClose={closeFullScreen}
          onNext={index < images.length - 1 ? goToNextImage : undefined}
          onPrevious={index > 0 ? goToPreviousImage : undefined}
        />
      )}
    </Dialog>
  );
};
