import { brandColors } from "./brandColors";

// readable on both light and dark surfaces
export const statusColors = {
  error: "#D3372E",
  neutral: "#8A9BA3",
  success: brandColors.green,
  warning: "#DB7F00",
} as const;
