import { brandColors } from "./brandColors";

export type HeroColors = {
  background: string;
  text: string;
  textSecondary: string;
  divider: string;
  contour: string;
  accent: string;
  onAccent: string;
  warning: string;
  error: string;
};

const accentColors = {
  accent: brandColors.green,
  onAccent: brandColors.greenDarkest,
};

// header of the home screen
export const heroColorsLight: HeroColors = {
  ...accentColors,
  background: brandColors.blue,
  text: "#0B171E",
  textSecondary: brandColors.blueDarkest,
  divider: "rgba(22, 46, 60, 0.25)",
  contour: "rgba(255, 255, 255, 0.28)",
  warning: "#5A2D00",
  error: "#7A1410",
};

export const heroColorsDark: HeroColors = {
  ...accentColors,
  background: brandColors.blueDarker,
  text: "#FFFFFF",
  textSecondary: brandColors.blueTint,
  divider: "rgba(255, 255, 255, 0.2)",
  contour: "rgba(255, 255, 255, 0.11)",
  warning: "#FFC864",
  error: "#FFB1A8",
};
