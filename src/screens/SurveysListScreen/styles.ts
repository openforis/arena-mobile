import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 4,
    rowGap: 12,
  },
  currentSurveyBadge: {
    alignItems: "center",
    gap: 4,
  },
  statusCell: {
    alignItems: "center",
    gap: 4,
  },
  updateStatusErrorNotice: {
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 4,
  },
  updateStatusErrorText: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: "center",
    rowGap: 16,
    marginTop: 20,
  },
});
