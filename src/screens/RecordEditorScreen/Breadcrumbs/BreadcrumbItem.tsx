import { useCallback, useMemo } from "react";
import { Pressable } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { EntityStatusIndicators, HView, Icon, Text } from "components";
import { useIsTextDirectionRtl } from "localization";
import { useAppTheme } from "theme";

import { BreadcrumbItemData } from "./useBreadcrumbItems";

import styles from "./styles";

const Separator = () => {
  const { colors } = useAppTheme();
  const isRtl = useIsTextDirectionRtl();
  return (
    <Icon
      color={colors.onSurfaceVariant}
      source={isRtl ? "chevron-left" : "chevron-right"}
    />
  );
};

type Props = {
  isLastItem?: boolean;
  item: BreadcrumbItemData;
  onItemPress: (item: BreadcrumbItemData) => void;
};

export const BreadcrumbItem = (props: Props) => {
  const { isLastItem = false, item, onItemPress: onItemPressProp } = props;

  const { colors } = useAppTheme();
  const isRtl = useIsTextDirectionRtl();

  const onItemPress = useCallback(
    () => onItemPressProp(item),
    [item, onItemPressProp],
  );

  const style = useMemo(() => {
    const _style: StyleProp<ViewStyle>[] = [styles.item];
    if (isRtl) {
      _style.push(styles.itemRtl);
    }
    return _style;
  }, [isRtl]);

  return (
    <HView style={style}>
      <Pressable
        hitSlop={8}
        onPress={onItemPress}
        role="button"
        style={isLastItem ? styles.lastItemButton : styles.itemButton}
      >
        <HView style={styles.itemContent}>
          <Text
            numberOfLines={1}
            style={[
              styles.itemLabel,
              { color: isLastItem ? colors.onBackground : colors.primary },
            ]}
            variant={isLastItem ? "titleMedium" : "bodyMedium"}
          >
            {item.name}
          </Text>
          <EntityStatusIndicators
            completionPercent={item.completionPercent}
            hasErrors={item.hasErrors}
            hasWarnings={item.hasWarnings}
            size={16}
          />
        </HView>
      </Pressable>
      {!isLastItem && <Separator />}
    </HView>
  );
};
