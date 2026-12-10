import { useMemo } from "react";
import { StyleProp, ViewStyle } from "react-native";

import {
  ArenaCategoryItem,
  ArenaNodeDefCode,
  NodeDefs,
} from "@openforis/arena-core";

import { Button, HView } from "components";
import { useIsTextDirectionRtl } from "localization";
import { ItemImages, ItemImagesDisplay, SurveyDefs } from "model";
import { SettingsSelectors, SurveySelectors } from "state";
import { useAppTheme } from "theme";

import { ItemImageThumbnail } from "../ItemImages";
import styles from "./styles";

const useSelectedItemStyleAndTextColor = () => {
  const theme = useAppTheme();
  return useMemo(() => {
    const style = { backgroundColor: theme.colors.secondary };
    const textColor = theme.colors.onSecondary;
    return { style, textColor };
  }, [theme.colors.secondary, theme.colors.onSecondary]);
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

  const isRtl = useIsTextDirectionRtl();
  const iconPosition = isRtl ? "left" : "right";
  const { style: selectedItemStyle, textColor: selectedItemTextColor } =
    useSelectedItemStyleAndTextColor();

  const showAsSelected = !emptySelection && !multiple;

  const { style, textColor } = useMemo(() => {
    const selectionStyle = showAsSelected ? selectedItemStyle : undefined;
    return {
      style: [styles.openDropdownButton, selectionStyle],
      textColor: showAsSelected ? selectedItemTextColor : undefined,
    };
  }, [showAsSelected, selectedItemStyle, selectedItemTextColor]);

  const button = (
    <Button
      color={!emptySelection && multiple ? "secondary" : undefined}
      icon="chevron-down"
      iconPosition={iconPosition}
      onPress={onPress}
      style={thumbnail ? styles.openDropdownButtonWithThumbnail : style}
      textColor={textColor}
      textIsI18nKey={textIsI18nKey}
      textKey={textKey}
      textParams={textParams}
    />
  );

  if (!thumbnail) return button;

  return (
    <HView style={[style, styles.openDropdownButtonContainer]}>
      {thumbnail}
      {button}
    </HView>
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
          color="secondary"
          onPress={openFindClosestSamplingPointDialog}
          textKey="dataEntry:closestSamplingPoint.findClosestSamplingPoint"
        />
      )}
    </HView>
  );
};
