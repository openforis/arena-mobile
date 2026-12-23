import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    gap: 8,
    flexWrap: "wrap",
  },
  item: {
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  previewItemContainer: {
    alignItems: "center",
  },
  previewItem: {
    borderWidth: 0,
    margin: 0,
    padding: 0,
  },
  previewItemWithThumbnail: {
    borderRadius: 20,
    overflow: "hidden",
    paddingLeft: 4,
  },
  previewItemThumbnail: {
    borderRadius: 16,
  },
  previewItemButtonWithThumbnail: {
    backgroundColor: "transparent",
    borderWidth: 0,
  },
  editItemsButton: { alignSelf: "center" },
  select: {
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 52,
    width: "100%",
  },
  selectContent: {
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  selectText: { flex: 1 },
});
