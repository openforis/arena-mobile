import { StyleSheet, View } from "react-native";

import { useAppTheme } from "theme";

const styles = StyleSheet.create({ container: { borderRadius: 24 } });

type Props = { children: React.ReactNode };

// status colors are not readable directly on the banner
export const HeroIconContainer = ({ children }: Props) => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      {children}
    </View>
  );
};
