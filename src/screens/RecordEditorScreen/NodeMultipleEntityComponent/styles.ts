import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 16,
    paddingTop: 4,
  },
  topBar: {
    justifyContent: "flex-end",
  },
  // pushed to the bottom: the table is as high as its rows
  bottomBar: {
    marginTop: "auto",
    alignItems: "center",
    justifyContent: "center",
  },
  bottomBarSide: {
    flex: 1,
  },
  bottomBarSideRight: {
    alignItems: "flex-end",
  },
  buttonBar: {
    alignItems: "center",
    flexShrink: 1,
    justifyContent: "center",
    gap: 20,
  },
});
