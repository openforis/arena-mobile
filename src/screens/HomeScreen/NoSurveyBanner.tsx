import { useNavigator } from "navigation/navigator";
import { StyleSheet } from "react-native";

import { Button, Text, VView } from "components";
import { useHeroColors } from "hooks/useHeroColors";

import { HomeBanner } from "./HomeBanner";

const styles = StyleSheet.create({
  title: { fontWeight: "700" },
  header: { gap: 6 },
  button: { borderRadius: 16, paddingVertical: 6 },
});

export const NoSurveyBanner = () => {
  const navigator = useNavigator();
  const heroColors = useHeroColors();

  return (
    <HomeBanner
      header={
        <VView style={styles.header}>
          <Text
            style={[styles.title, { color: heroColors.text }]}
            textKey="home:noSurveySelected"
            variant="headlineMedium"
          />
          <Text
            style={{ color: heroColors.textSecondary }}
            textKey="home:noSurveySelectedDescription"
            variant="bodyMedium"
          />
        </VView>
      }
    >
      <Button
        buttonColor={heroColors.accent}
        icon="folder-download-outline"
        labelVariant="titleMedium"
        onPress={() => navigator.navigateToSurveysList()}
        style={styles.button}
        textColor={heroColors.onAccent}
        textKey="surveys:selectSurvey"
      />
    </HomeBanner>
  );
};
