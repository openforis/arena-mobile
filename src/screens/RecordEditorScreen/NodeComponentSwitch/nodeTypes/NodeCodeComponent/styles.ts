import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginLeft: 4,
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
  openDropdownButton: {
    borderRadius: 6,
    padding: 0,
    margin: 0,
  },
  openDropdownButtonContainer: {
    alignItems: "center",
    overflow: "hidden",
    paddingLeft: 4,
  },
  openDropdownButtonWithThumbnail: {
    backgroundColor: "transparent",
    margin: 0,
  },
});
