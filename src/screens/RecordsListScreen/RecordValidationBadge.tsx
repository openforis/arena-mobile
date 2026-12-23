import { StyleSheet } from "react-native";

import { Validations } from "@openforis/arena-core";

import { DataVisualizerCellProps, HView, Icon, Text } from "components";
import { useAppTheme } from "theme";

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 6 },
  item: {
    alignItems: "center",
    borderRadius: 12,
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
});

type BadgeProps = {
  backgroundColor: string;
  color: string;
  count: number;
  icon: string;
};

const Badge = ({ backgroundColor, color, count, icon }: BadgeProps) => (
  <HView style={[styles.item, { backgroundColor }]}>
    <Icon color={color} size={16} source={icon} />
    <Text style={{ color }} variant="labelLarge">
      {count}
    </Text>
  </HView>
);

// errors and warnings counts side by side (used in the cards/compact views)
export const RecordValidationBadge = (props: DataVisualizerCellProps) => {
  const { item: record } = props;
  const { colors } = useAppTheme();
  const validation = Validations.getValidation(record);
  const errors = Validations.getErrorsCount(validation);
  const warnings = Validations.getWarningsCount(validation);

  if (!errors && !warnings) return null;

  return (
    <HView style={styles.container}>
      {errors > 0 && (
        <Badge
          backgroundColor={colors.errorContainer}
          color={colors.onErrorContainer}
          count={errors}
          icon="alert-circle"
        />
      )}
      {warnings > 0 && (
        <Badge
          backgroundColor={colors.tertiaryContainer}
          color={colors.onTertiaryContainer}
          count={warnings}
          icon="alert"
        />
      )}
    </HView>
  );
};
