import { StyleSheet } from "react-native";

export default StyleSheet.create({
  entityButtonWrapper: {
    flex: 1,
  },
  entityButtonContent: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    gap: 10,
    justifyContent: "space-between",
    minHeight: 44,
    paddingHorizontal: 12,
  },
  entityButtonText: {
    flex: 1,
    flexWrap: "wrap",
  },
  entityButtonNonCurrentEntityText: {
    fontSize: 16,
  },
  entityButtonCurrentEntityText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
