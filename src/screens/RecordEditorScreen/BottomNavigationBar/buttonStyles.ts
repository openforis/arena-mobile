import { StyleSheet } from "react-native";

export default StyleSheet.create({
  button: {},
  // long labels are truncated instead of overlapping the other buttons
  labelWithIconLeft: { flexShrink: 1, marginRight: 14 },
  labelWithIconRight: { flexShrink: 1, marginLeft: 14 },
});
