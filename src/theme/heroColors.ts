import { brandColors } from "./brandColors";

// header of the home screen
export const heroColors = {
  backgroundLight: brandColors.blue,
  // darker than the dark theme's primary color, to keep the white text readable
  backgroundDark: brandColors.blueDark,
  text: "#FFFFFF",
  contour: "rgba(255, 255, 255, 0.2)",
} as const;
