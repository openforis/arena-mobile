import { StyleSheet } from "react-native";

import { HView, Icon, Text, VView } from "components";
import { useAppTheme } from "theme";

const styles = StyleSheet.create({
  container: { flex: 1, gap: 2 },
  value: { fontVariant: ["tabular-nums"], fontWeight: "700" },
  labelContainer: { alignItems: "center", gap: 5 },
  label: { flexShrink: 1 },
});

type Props = {
  // used only when value > 0, to draw attention to it
  highlightColor?: string;
  icon: string;
  labelKey: string;
  value: number;
};

export const StatTile = ({ highlightColor, icon, labelKey, value }: Props) => {
  const { colors } = useAppTheme();
  const color = highlightColor && value > 0 ? highlightColor : colors.onSurface;
  return (
    <VView style={styles.container}>
      <Text style={[styles.value, { color }]} variant="headlineLarge">
        {String(value)}
      </Text>
      <HView style={styles.labelContainer}>
        <Icon color={color} size={16} source={icon} />
        <Text
          numberOfLines={1}
          style={[styles.label, { color: colors.onSurfaceVariant }]}
          textKey={labelKey}
          variant="labelMedium"
        />
      </HView>
    </VView>
  );
};
