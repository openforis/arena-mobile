import { useCallback, useMemo } from "react";
import { TouchableOpacity } from "react-native";

import { EntityStatusIndicators, HView, Icon, Text } from "components";
import { DataEntryActions, useAppDispatch } from "state";
import { useAppTheme } from "theme";

import styles from "./EntityButtonStyles";
import type { TreeItem } from "./useTreeData";

type EntityButtonProps = {
  treeNode: TreeItem;
  isCurrentEntity?: boolean;
};

export const EntityButton = (props: EntityButtonProps) => {
  const { treeNode, isCurrentEntity } = props;
  const {
    name,
    iconName,
    isRoot,
    entityPointer,
    hasErrors,
    hasWarnings,
    completionPercent,
  } = treeNode;

  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();

  const onPress = useCallback(() => {
    dispatch(DataEntryActions.selectCurrentPageEntity(entityPointer));
  }, [dispatch, entityPointer]);

  const textStyle = useMemo(
    () => [
      styles.entityButtonText,
      isCurrentEntity
        ? styles.entityButtonCurrentEntityText
        : styles.entityButtonNonCurrentEntityText,
    ],
    [isCurrentEntity],
  );

  return (
    <TouchableOpacity onPress={onPress} style={styles.entityButtonWrapper}>
      <HView
        style={[
          styles.entityButtonContent,
          isCurrentEntity && { backgroundColor: colors.primaryContainer },
        ]}
      >
        {!isRoot && (
          <Icon color={colors.onSurfaceVariant} source={iconName} size={18} />
        )}
        <Text style={textStyle} textKey={name} />
        <EntityStatusIndicators
          completionPercent={completionPercent}
          hasErrors={hasErrors}
          hasWarnings={hasWarnings}
        />
      </HView>
    </TouchableOpacity>
  );
};
