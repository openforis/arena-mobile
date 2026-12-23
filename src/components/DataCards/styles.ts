import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useTheme } from "react-native-paper";

export const useStyles = () => {
  const { colors } = useTheme();

  return useMemo(
    () =>
      StyleSheet.create({
        list: { flex: 1 },
        listContent: { paddingBottom: 12, gap: 10 },
        card: {
          flex: 1,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: colors.outlineVariant,
          backgroundColor: colors.surface,
          paddingHorizontal: 16,
          paddingVertical: 12,
          gap: 10,
        },
        cardSelected: {
          borderColor: colors.primary,
          borderWidth: 2,
          backgroundColor: colors.primaryContainer,
        },
        cardsRow: { gap: 10 },
        header: { alignItems: "flex-start", gap: 8 },
        headerTexts: { flex: 1, gap: 4 },
        badges: {
          alignItems: "center",
          justifyContent: "flex-end",
          flexShrink: 0,
          maxWidth: "50%",
          columnGap: 6,
        },
        footer: {
          borderTopColor: colors.outlineVariant,
          borderTopWidth: 1,
          columnGap: 24,
          flexDirection: "row",
          flexWrap: "wrap",
          paddingTop: 8,
          rowGap: 6,
        },
        keyFields: { flexDirection: "row", flexWrap: "wrap", columnGap: 24 },
        muted: { color: colors.onSurfaceVariant },
        divider: { height: 1, backgroundColor: colors.outlineVariant },
        fieldRows: { flexDirection: "row", columnGap: 16 },
        fieldRowsColumn: { flex: 1, gap: 2 },
        fieldRow: { alignItems: "center", gap: 8, minHeight: 22 },
        fieldRowValue: { flex: 1 },
        fieldRowValueEmphasized: { fontWeight: "bold" },
        sortBar: { alignItems: "center", justifyContent: "flex-end", gap: 0 },
        sortDirectionButton: { margin: 0, marginLeft: -8 },
      }),
    [colors],
  );
};

export type DataCardsStyles = ReturnType<typeof useStyles>;
