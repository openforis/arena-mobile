import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { gap: 10 as const },
  containerOneNode: { flex: 1 as const },
  searchButton: {
    alignSelf: "flex-start",
  },
  selectedTaxonWrapper: {},
  selectedTaxonContainer: {
    borderWidth: 1,
    borderRadius: 12,
    paddingLeft: 16,
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectedTaxonText: {
    flex: undefined,
  },
});
