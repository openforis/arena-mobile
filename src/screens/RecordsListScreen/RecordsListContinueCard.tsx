import { Pressable, StyleSheet } from "react-native";

import { HView, Icon, Surface, Text, VView } from "components";
import { useAppTheme } from "theme";

const styles = StyleSheet.create({
  surface: { borderRadius: 12, borderWidth: 1.5 },
  pressable: { borderRadius: 12 },
  content: { alignItems: "center", gap: 12, padding: 12 },
  texts: { flex: 1, gap: 2 },
});

type Props = {
  // record keys, formatted
  keysText: string;
  // date of the last edit, formatted
  dateText: string;
  // label of the page to resume, if any
  pageLabel?: string | null;
  onPress: () => void;
};

export const RecordsListContinueCard = (props: Props) => {
  const { dateText, keysText, onPress, pageLabel } = props;

  const theme = useAppTheme();

  return (
    <Surface
      elevation={1}
      style={[
        styles.surface,
        {
          backgroundColor: theme.colors.elevation.level1,
          borderColor: theme.colors.primary,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        style={styles.pressable}
        testID="records-list-continue-button"
      >
        <HView style={styles.content}>
          <Icon color={theme.colors.primary} size={36} source="play-circle" />
          <VView style={styles.texts}>
            <Text
              style={{ color: theme.colors.primary }}
              textKey="recordsList:continueLastRecord.title"
              variant="labelLarge"
            />
            <Text numberOfLines={1} variant="titleMedium">
              {keysText}
            </Text>
            <Text
              numberOfLines={1}
              style={{ color: theme.colors.onSurfaceVariant }}
              textKey="home:lastEdit"
              textParams={{ date: dateText }}
              variant="bodySmall"
            />
            {pageLabel ? (
              <Text
                numberOfLines={1}
                style={{ color: theme.colors.onSurfaceVariant }}
                textKey="recordsList:continueLastRecord.page"
                textParams={{ page: pageLabel }}
                variant="bodySmall"
              />
            ) : null}
          </VView>
          <Icon color={theme.colors.primary} source="chevron-right" />
        </HView>
      </Pressable>
    </Surface>
  );
};
