import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { useAppTheme } from "theme";

export const useStyles = () => {
  const theme = useAppTheme();

  return useMemo(
    () =>
      StyleSheet.create({
        container: {
          alignItems: "center",
          gap: 10,
          justifyContent: "space-between",
          borderTopWidth: 1,
          borderTopColor: theme.colors.outlineVariant,
          backgroundColor: theme.colors.surface,
          paddingHorizontal: 12,
          paddingVertical: 8,
        },
        buttonContainer: {
          flex: 1,
          minWidth: 0,
        },
        leftButton: {
          alignSelf: "flex-start",
          borderRadius: 14,
          maxWidth: "100%",
        },
        rightButton: {
          alignSelf: "flex-end",
          borderRadius: 14,
          maxWidth: "100%",
        },
      }),
    [theme],
  );
};
