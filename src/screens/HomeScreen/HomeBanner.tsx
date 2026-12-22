import { StyleSheet } from "react-native";

import { ContourLines, VView } from "components";
import { useHeroColors } from "hooks/useHeroColors";

const styles = StyleSheet.create({
  container: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 20,
    overflow: "hidden",
    paddingBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});

type Props = {
  children?: React.ReactNode;
  header?: React.ReactNode;
};

export const HomeBanner = ({ children, header }: Props) => {
  const heroColors = useHeroColors();
  return (
    <VView
      style={[styles.container, { backgroundColor: heroColors.background }]}
    >
      <ContourLines color={heroColors.contour} />
      {header}
      {children}
    </VView>
  );
};
