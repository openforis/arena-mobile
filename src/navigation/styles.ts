import { StyleSheet } from "react-native";

export default StyleSheet.create({
  topBarContainer: {
    gap: 6,
  },
  topBarContainerCompact: {
    gap: 0,
  },
  title: {
    flex: 1,
    alignSelf: "center",
  },
  titleWithoutBack: { marginStart: 16 },
  breadcrumbsContent: {
    paddingBottom: 4,
  },
});
