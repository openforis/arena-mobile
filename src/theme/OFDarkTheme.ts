import { MD3DarkTheme } from "react-native-paper";

import { brandColors } from "./brandColors";
import { customizeFonts } from "./fonts";

export const OFDarkTheme = {
  ...MD3DarkTheme,
  fonts: customizeFonts(MD3DarkTheme.fonts),
  colors: {
    ...MD3DarkTheme.colors,
    primary: brandColors.blueLight,
    onPrimary: "rgb(0, 0, 0)",
    primaryContainer: brandColors.blueDark,
    onPrimaryContainer: "#FFFFFF",
    secondary: brandColors.greenTranslucent,
    onSecondary: brandColors.darkGrey,
    secondaryContainer: "rgba(223, 255, 132, 0.2)",
    onSecondaryContainer: "#E4ECEE",
    tertiary: "#FFC864",
    onTertiary: "#422C00",
    tertiaryContainer: "#5E4000",
    onTertiaryContainer: "#FFE7BF",
    error: "#FF8A80",
    onError: "#5A0E09",
    background: "#11181D",
    onBackground: "#E4ECEE",
    surface: "#1A242B",
    onSurface: "#E4ECEE",
    surfaceVariant: "#28353E",
    onSurfaceVariant: "#A9BCC3",
    outline: "#6F858D",
    outlineVariant: "#33434D",
    elevation: {
      level0: "transparent",
      level1: "#1A242B",
      level2: "#1F2A32",
      level3: "#233039",
      level4: "#26343D",
      level5: "#2A3943",
    },
  },
};
