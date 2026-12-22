import { heroColors } from "theme/heroColors";

import { useEffectiveTheme } from "./useEffectiveTheme";

export const useHeroBackgroundColor = (): string =>
  useEffectiveTheme().dark
    ? heroColors.backgroundDark
    : heroColors.backgroundLight;
