import { DefaultTheme } from "react-native-paper";

import { brandColors } from "./brandColors";
import { customizeFonts } from "./fonts";

const surface = "#FFFFFF";

export const OFLightTheme = {
  ...DefaultTheme,
  fonts: customizeFonts(DefaultTheme.fonts),
  colors: {
    ...DefaultTheme.colors,
    primary: brandColors.blue,
    onPrimary: "#FFFFFF",
    primaryContainer: brandColors.blueTint,
    onPrimaryContainer: brandColors.darkGrey,
    secondary: brandColors.greenTranslucent,
    onSecondary: brandColors.darkGrey,
    secondaryContainer: brandColors.greenTint,
    onSecondaryContainer: brandColors.darkGrey,
    tertiary: "#8A5A00",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#FFE7BF",
    onTertiaryContainer: "#4A2F00",
    error: "#C0322B",
    errorContainer: "#FCE1DE",
    onErrorContainer: "#6E1510",
    background: "#F2F6F9",
    onBackground: brandColors.darkGrey,
    surface,
    onSurface: brandColors.darkGrey,
    surfaceVariant: "#E4EBF0",
    onSurfaceVariant: "#54636D",
    outline: "#7F929F",
    outlineVariant: "#D3DEE5",
    elevation: {
      level0: "transparent",
      level1: surface,
      level2: surface,
      level3: surface,
      level4: surface,
      level5: surface,
    },
  },
};
