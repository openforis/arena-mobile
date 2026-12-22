import { StyleSheet } from "react-native";

export default StyleSheet.create({
  mainContainer: {
    gap: 10,
  },
  fieldsWrapper: { gap: 10 },
  formItem: { alignItems: "center" },
  formItemLabel: {
    width: 50,
    fontSize: 14,
    marginRight: 10,
  },
  extraFieldFormItemLabel: {
    width: 140,
  },
  accuracyFormItem: {
    alignItems: "baseline",
  },
  // wide enough for the whole value: on Android a clipped input prevents scrolling the page
  numericTextInput: {
    flex: 1,
    maxWidth: 180,
    alignSelf: "stretch",
  },
  accuracyField: {
    fontSize: 18,
  },
  textInputNotApplicable: {
    backgroundColor: "lightgray",
  },
  actionsRow: { alignItems: "center", justifyContent: "space-between" },
  mapActions: { alignItems: "center", flexShrink: 1, flexWrap: "wrap" },
});
