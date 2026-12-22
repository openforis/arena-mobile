import { useMemo } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { TouchableRipple } from "react-native-paper";

import {
  ArenaCategoryItem,
  ArenaNodeDefCode,
  NodeDefs,
} from "@openforis/arena-core";

import { Button, HView, Icon, Text, VView } from "components";
import { ItemImages, ItemImagesDisplay, SurveyDefs } from "model";
import { SettingsSelectors, SurveySelectors } from "state";
import { useAppTheme } from "theme";

import { ItemImageThumbnail } from "../ItemImages";
import styles from "./styles";

const useSelectedItemStyleAndTextColor = () => {
  const theme = useAppTheme();
  return useMemo(() => {
    const style = { backgroundColor: theme.colors.secondaryContainer };
    const textColor = theme.colors.onSecondaryContainer;
    return { style, textColor };
  }, [theme.colors.secondaryContainer, theme.colors.onSecondaryContainer]);
};

type OpenDropdownButtonProps = {
  emptySelection?: boolean;
  // image of the selected item, shown inside the button
  thumbnail?: React.ReactNode;
  multiple: boolean;
  onPress: () => void;
  textIsI18nKey?: boolean;
  textKey?: string;
  textParams?: Record<string, unknown>;
};

const OpenDropdownButton = (props: OpenDropdownButtonProps) => {
  const {
    emptySelection = false,
    multiple = false,
    onPress,
    thumbnail,
    textIsI18nKey = true,
    textKey = "dataEntry:code.selectItem",
    textParams,
  } = props;

  const { colors } = useAppTheme();

  // the values of multiple attributes are shown before the button
  if (multiple && !emptySelection) {
    return (
      <Button
        icon="pencil-outline"
        mode="contained-tonal"
        onPress={onPress}
        style={styles.editItemsButton}
        textIsI18nKey={textIsI18nKey}
        textKey={textKey}
        textParams={textParams}
      />
    );
  }

  return (
    <TouchableRipple
      borderless
      onPress={onPress}
      role="button"
      style={[
        styles.select,
        {
          backgroundColor: colors.secondaryContainer,
          borderColor: colors.secondary,
        },
      ]}
    >
      <HView style={styles.selectContent}>
        {thumbnail}
        <VView style={styles.selectText}>
          <Text
            style={emptySelection && { color: colors.onSurfaceVariant }}
            textKey={textIsI18nKey ? textKey : undefined}
            textParams={textParams}
            variant="bodyLarge"
          >
            {textIsI18nKey ? null : textKey}
          </Text>
        </VView>
        <Icon color={colors.onSurfaceVariant} size={24} source="chevron-down" />
      </HView>
    </TouchableRipple>
  );
};

type NodeCodePreviewProps = {
  imagesDisplay: ItemImagesDisplay;
  itemLabelFunction: (item: ArenaCategoryItem | undefined) => string;
  nodeDef: ArenaNodeDefCode;
  openEditDialog: () => void;
  openFindClosestSamplingPointDialog: () => void;
  selectedItems?: ArenaCategoryItem[];
};

export const NodeCodePreview = (props: NodeCodePreviewProps) => {
  const {
    imagesDisplay,
    itemLabelFunction,
    nodeDef,
    openEditDialog,
    openFindClosestSamplingPointDialog,
    selectedItems = [],
  } = props;

  const survey = SurveySelectors.useCurrentSurvey()!;

  const multiple = NodeDefs.isMultiple(nodeDef);
  const canFindClosestSamplingPointData =
    SurveyDefs.isCodeAttributeFromSamplingPointData({ survey, nodeDef }) &&
    SurveyDefs.hasSamplingPointDataLocation(survey);
  const emptySelection = selectedItems.length === 0;

  const selectedItemLabel =
    !multiple && selectedItems.length === 1
      ? itemLabelFunction(selectedItems[0])
      : null;

  const { style: selectedItemStyle, textColor: selectedItemTextColor } =
    useSelectedItemStyleAndTextColor();

  const showItemImages = SettingsSelectors.useShowItemImages();
  const imagesVisible =
    showItemImages && imagesDisplay !== ItemImagesDisplay.none;

  const renderThumbnail = (
    item: ArenaCategoryItem | undefined,
    style?: StyleProp<ViewStyle>,
  ) =>
    imagesVisible && ItemImages.getImages(item).length > 0 ? (
      <ItemImageThumbnail
        item={item}
        itemLabel={itemLabelFunction(item)}
        style={style}
      />
    ) : undefined;

  return (
    <HView style={styles.container}>
      {multiple ? (
        <>
          {selectedItems.map((item) => {
            const thumbnail = renderThumbnail(
              item,
              styles.previewItemThumbnail,
            );
            // the image inside the chip, before the label
            return (
              <HView
                key={item.uuid}
                style={[
                  styles.previewItemContainer,
                  thumbnail
                    ? [styles.previewItemWithThumbnail, selectedItemStyle]
                    : null,
                ]}
              >
                {thumbnail}
                <Button
                  color="secondary"
                  onPress={openEditDialog}
                  style={[
                    styles.previewItem,
                    thumbnail
                      ? styles.previewItemButtonWithThumbnail
                      : selectedItemStyle,
                  ]}
                  textColor={selectedItemTextColor}
                >
                  {itemLabelFunction(item)}
                </Button>
              </HView>
            );
          })}
          <OpenDropdownButton
            emptySelection={emptySelection}
            multiple={multiple}
            onPress={openEditDialog}
            textParams={{ count: 2 }}
          />
        </>
      ) : (
        <OpenDropdownButton
          emptySelection={emptySelection}
          multiple={multiple}
          onPress={openEditDialog}
          thumbnail={
            selectedItems.length === 1
              ? renderThumbnail(selectedItems[0])
              : undefined
          }
          textIsI18nKey={emptySelection}
          textKey={emptySelection ? undefined : selectedItemLabel!}
        />
      )}
      {canFindClosestSamplingPointData && (
        <Button
          compact
          icon="crosshairs-gps"
          mode="text"
          onPress={openFindClosestSamplingPointDialog}
          textKey="dataEntry:closestSamplingPoint.findClosestSamplingPoint"
        />
      )}
    </HView>
  );
};
