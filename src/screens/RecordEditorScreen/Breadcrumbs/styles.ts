import { StyleSheet } from "react-native";
import { BaseStyles } from "utils/BaseStyles";

export default StyleSheet.create({
  scrollView: { flex: 1, display: "flex", width: "100%" },
  scrollViewRtl: BaseStyles.mirrorX,
  scrollViewContent: { flexDirection: "row", paddingEnd: 12 },
  item: { alignItems: "center", width: "auto" },
  itemRtl: BaseStyles.mirrorX,
  itemButton: { maxWidth: 170 },
  lastItemButton: { maxWidth: 330 },
  itemContent: { alignItems: "center", gap: 6, minHeight: 36 },
  itemLabel: { flexShrink: 1 },
});
