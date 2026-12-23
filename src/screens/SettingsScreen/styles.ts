import { StyleSheet } from "react-native";

export default StyleSheet.create({
  settingsWrapper: {
    marginBottom: 20,
    rowGap: 4,
  },
  settingsItemWrapper: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingsGroupHeader: {
    fontSize: 16,
    fontWeight: "bold",
  },
  settingsItemDescription: {
    opacity: 0.7,
    marginTop: 2,
  },
  settingsFormItemVertical: {
    flexDirection: "column",
  },
  settingsFormItemHorizontal: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingsFormItemHorizontalRtl: {
    flexDirection: "row-reverse",
  },
  button: {
    alignSelf: "center",
  },
  offlineMapsButton: {
    alignSelf: "center",
    marginTop: 8,
  },
  logsCardContent: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    // the labels are longer in some languages
    flexWrap: "wrap",
  },
});
