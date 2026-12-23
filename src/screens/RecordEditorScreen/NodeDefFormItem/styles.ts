import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { useAppTheme } from "theme";

export const useStyles = () => {
  const theme = useAppTheme();

  return useMemo(
    () =>
      StyleSheet.create({
        formItem: {
          width: "100%",
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
          borderRadius: 18,
          borderWidth: 1,
          gap: 8,
          marginBottom: 12,
          padding: 16,
        },
        formItemOneNode: {
          flex: 1,
          marginBottom: 0,
        },
        nodeDefLabelContainer: {
          alignItems: "center",
        },
        headerIconButton: {
          margin: 0,
        },
        keyIcon: {
          marginRight: 4,
        },
        nodeDefLabel: {
          flex: 1,
        },
        nodeDefDescriptionViewMoreText: {
          color: theme.colors.onSurfaceVariant,
        },
        nodeDefDescriptionViewMoreTextRtl: {
          color: theme.colors.onSurfaceVariant,
          textAlign: "right",
        },
        nodeDefDescriptionText: {
          color: theme.colors.onSurfaceVariant,
        },
        internalContainer: {
          width: "100%",
        },
      }),
    [theme],
  );
};
