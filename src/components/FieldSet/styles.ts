import { StyleSheet } from "react-native";

const borderRadius = 10;

export default StyleSheet.create({
  container: {
    marginTop: 4,
  },
  // overlaps the content: with fractional pixel sizes the borders could be detached
  header: { flexDirection: "row", marginBottom: -1 },
  headerStart: { width: borderRadius },
  headerEnd: { flexGrow: 1, minWidth: borderRadius },
  headerHalf: { flex: 1 },
  borderTopStart: {
    borderStartWidth: 1,
    borderTopStartRadius: borderRadius,
    borderTopWidth: 1,
  },
  borderTopEnd: {
    borderEndWidth: 1,
    borderTopEndRadius: borderRadius,
    borderTopWidth: 1,
  },
  legend: {
    flexShrink: 1,
    paddingHorizontal: 6,
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    borderBottomEndRadius: borderRadius,
    borderBottomStartRadius: borderRadius,
    borderBottomWidth: 1,
    borderEndWidth: 1,
    borderStartWidth: 1,
    paddingBottom: 10,
    paddingHorizontal: 10,
    paddingTop: 4,
  },
});
