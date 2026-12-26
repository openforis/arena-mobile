import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { useIsTextDirectionRtl } from "localization";
import { useAppTheme } from "theme";

const cornerRadius = 24;

export const useStyles = ({ height }: { height?: number }) => {
  const theme = useAppTheme();
  const isRtl = useIsTextDirectionRtl();

  return useMemo(
    () =>
      StyleSheet.create({
        container: {
          ...(height ? { height } : { flex: 1 }),
          backgroundColor: theme.colors.surface,
          // rounded only on the side opposite to the screen edge
          ...(isRtl
            ? {
                borderTopLeftRadius: cornerRadius,
                borderBottomLeftRadius: cornerRadius,
              }
            : {
                borderTopRightRadius: cornerRadius,
                borderBottomRightRadius: cornerRadius,
              }),
          gap: 12,
          paddingVertical: 12,
          paddingHorizontal: 16,
        },
        titleContainer: {
          backgroundColor: "transparent",
          alignItems: "center",
        },
        titleText: {
          flex: 1,
        },
        closeButton: {},
        buttonBar: {
          alignItems: "center",
          borderTopColor: theme.colors.outlineVariant,
          borderTopWidth: 1,
          justifyContent: "space-between",
          paddingTop: 12,
          width: "100%",
        },
      }),
    [height, isRtl, theme],
  );
};
