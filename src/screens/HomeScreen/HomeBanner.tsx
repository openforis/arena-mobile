import { StyleSheet } from "react-native";

import { PixelMosaic, VView } from "components";
import { heroColors } from "theme/heroColors";

const styles = StyleSheet.create({
  container: {
    backgroundColor: heroColors.background,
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
  return (
    <VView style={styles.container}>
      <PixelMosaic color={heroColors.mosaic} />
      {header}
      {children}
    </VView>
  );
};
