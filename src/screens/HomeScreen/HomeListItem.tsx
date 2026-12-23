import { Pressable, StyleSheet } from "react-native";

import { Icon, Surface, Text, VView } from "components";
import { useEffectiveTheme } from "hooks";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: { flex: 1 },
});

type Props = {
  description?: string;
  descriptionKey?: string;
  icon: string;
  iconBackgroundColor?: string;
  iconColor?: string;
  onPress?: () => void;
  // shown on the right side; a chevron is shown when not specified and onPress is
  right?: React.ReactNode;
  testID?: string;
  title?: string;
  titleKey?: string;
};

export const HomeListItem = (props: Props) => {
  const {
    description,
    descriptionKey,
    icon,
    iconBackgroundColor,
    iconColor,
    onPress,
    right,
    testID,
    title,
    titleKey,
  } = props;
  const theme = useEffectiveTheme();
  const secondaryColor = theme.colors.onSurfaceVariant;

  const content = (
    <Surface
      elevation={0}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
        },
      ]}
    >
      <VView
        style={[
          styles.iconContainer,
          {
            backgroundColor:
              iconBackgroundColor ?? theme.colors.primaryContainer,
          },
        ]}
      >
        <Icon
          color={iconColor ?? theme.colors.onPrimaryContainer}
          size={24}
          source={icon}
        />
      </VView>
      <VView style={styles.textContainer}>
        <Text textKey={titleKey} variant="titleMedium">
          {title}
        </Text>
        {(description || descriptionKey) && (
          <Text
            style={{ color: secondaryColor }}
            textKey={descriptionKey}
            variant="bodySmall"
          >
            {description}
          </Text>
        )}
      </VView>
      {right ??
        (onPress && (
          <Icon color={secondaryColor} size={22} source="chevron-right" />
        ))}
    </Surface>
  );

  return onPress ? (
    <Pressable onPress={onPress} testID={testID}>
      {content}
    </Pressable>
  ) : (
    content
  );
};
