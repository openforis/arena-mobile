import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  // the card is as high as its rows, up to the available space
  table: {
    borderRadius: 16,
    borderWidth: 1,
    flexShrink: 1,
    overflow: "hidden",
  },
  tableHorizontalScroll: {
    flex: 1,
  },
  cell: {
    paddingRight: 8,
  },
  tableTitleText: {
    fontWeight: "600",
    fontSize: 13,
  },
  tableTitleTextSelected: {
    maxWidth: 40,
    minWidth: 40,
  },
  expandColumn: {
    maxWidth: 36,
    minWidth: 36,
    justifyContent: "center",
  },
  expandedRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  tableTitleCellText: {
    flex: 1,
  },
});
