import type { AppThemeFonts } from "./types";

const boldVariantKeys = new Set(["titleLarge", "titleMedium", "titleSmall"]);

// system fonts are kept (they cover all the supported scripts): tighter letter spacing, stronger titles
export const customizeFonts = (fonts: AppThemeFonts): AppThemeFonts =>
  Object.fromEntries(
    Object.entries(fonts).map(([key, font]) => [
      key,
      {
        ...font,
        letterSpacing: 0,
        ...(boldVariantKeys.has(key) ? { fontWeight: "600" } : {}),
      },
    ]),
  ) as AppThemeFonts;
