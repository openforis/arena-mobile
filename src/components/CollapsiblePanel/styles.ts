import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useTheme } from "react-native-paper";

export const useStyles = () => {
  const theme = useTheme();

  return useMemo(
    () =>
      StyleSheet.create({
        container: {
          borderWidth: 1,
          borderRadius: 14,
          borderColor: theme.colors.outlineVariant,
          backgroundColor: theme.colors.surface,
        },
        headerContainer: {
          marginHorizontal: 14,
          marginVertical: 8,
          alignItems: "center",
          justifyContent: "space-between",
        },
        headerText: {
          flex: 1,
          fontWeight: "600",
        },
        collapsibleContainer: {
          paddingHorizontal: 14,
          paddingBottom: 14,
        },
      }),
    [theme],
  );
};
