import { StyleSheet } from "react-native";

export default StyleSheet.create({
  completionContainer: {
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingBottom: 8,
    width: "100%",
  },
  completionContainerCompact: {
    paddingHorizontal: 0,
    paddingBottom: 4,
  },
  completionProgressBar: { height: 6, margin: 0, borderRadius: 3 },
  completionText: { opacity: 0.75 },
});
