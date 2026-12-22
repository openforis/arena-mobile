import {
  type HeroColors,
  heroColorsDark,
  heroColorsLight,
} from "theme/heroColors";

import { useEffectiveTheme } from "./useEffectiveTheme";

export const useHeroColors = (): HeroColors =>
  useEffectiveTheme().dark ? heroColorsDark : heroColorsLight;
