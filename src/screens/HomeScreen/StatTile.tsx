import { StyleSheet } from "react-native";

import { HView, Icon, Text, VView } from "components";
import { useHeroColors } from "hooks/useHeroColors";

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
  const heroColors = useHeroColors();
  const color = highlightColor && value > 0 ? highlightColor : heroColors.text;
  return (
    <VView style={styles.container}>
      <Text style={[styles.value, { color }]} variant="headlineLarge">
        {String(value)}
      </Text>
      <HView style={styles.labelContainer}>
        <Icon color={color} size={16} source={icon} />
        <Text
          numberOfLines={1}
          style={[styles.label, { color: heroColors.textSecondary }]}
          textKey={labelKey}
          variant="labelMedium"
        />
      </HView>
    </VView>
  );
};
