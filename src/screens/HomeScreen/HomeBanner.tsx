import { StyleSheet } from "react-native";

import { ContourLines, VView } from "components";
import { useHeroBackgroundColor } from "hooks/useHeroBackgroundColor";
import { heroColors } from "theme/heroColors";

const styles = StyleSheet.create({
  container: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 20,
    overflow: "hidden",
    paddingBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
});

type Props = {
  children?: React.ReactNode;
  header?: React.ReactNode;
};

export const HomeBanner = ({ children, header }: Props) => {
  const backgroundColor = useHeroBackgroundColor();
  return (
    <VView style={[styles.container, { backgroundColor }]}>
      <ContourLines color={heroColors.contour} />
      {header}
      {children}
    </VView>
  );
};
