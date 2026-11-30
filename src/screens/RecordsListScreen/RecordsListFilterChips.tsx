import { useCallback, useMemo } from "react";
import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";

import { FlexWrapView, Icon } from "components";
import { useTranslation } from "localization";
import { useAppTheme } from "theme";
import { ArrayUtils } from "utils";

import { RecordsListFilter } from "./recordsListFilters";

const iconByFilter: Record<RecordsListFilter, string> = {
  [RecordsListFilter.toSend]: "cloud-upload-outline",
  [RecordsListFilter.withErrors]: "alert-circle-outline",
  [RecordsListFilter.modifiedToday]: "calendar-today",
};

const styles = StyleSheet.create({
  container: { rowGap: 6, columnGap: 6 },
});

type Props = {
  countByFilter: Record<string, number>;
  filters: RecordsListFilter[];
  onChange: (selectedFilters: RecordsListFilter[]) => void;
  selectedFilters: RecordsListFilter[];
};

export const RecordsListFilterChips = (props: Props) => {
  const { countByFilter, filters, onChange, selectedFilters } = props;

  const { t } = useTranslation();
  const theme = useAppTheme();

  // selected chips filled with the primary color: clearly distinguishable outdoors
  const selectedStyle = useMemo(
    () => ({
      chip: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
      },
      text: { color: theme.colors.onPrimary },
    }),
    [theme],
  );

  const onFilterPress = useCallback(
    (filter: RecordsListFilter) =>
      onChange(ArrayUtils.toggleItem(selectedFilters, filter)),
    [onChange, selectedFilters],
  );

  return (
    <FlexWrapView style={styles.container}>
      {filters.map((filter) => {
        const selected = selectedFilters.includes(filter);
        const count = countByFilter[filter] ?? 0;
        return (
          <Chip
            compact
            // a filter without matching records can still be deselected
            disabled={!selected && count === 0}
            // explicit color: the default one is not visible on the selected background
            icon={({ size }) => (
              <Icon
                color={selected ? theme.colors.onPrimary : theme.colors.primary}
                size={size}
                source={iconByFilter[filter]}
              />
            )}
            key={filter}
            mode={selected ? "flat" : "outlined"}
            onPress={() => onFilterPress(filter)}
            selected={selected}
            selectedColor={selected ? theme.colors.onPrimary : undefined}
            showSelectedCheck={false}
            style={selected ? selectedStyle.chip : undefined}
            textStyle={selected ? selectedStyle.text : undefined}
            testID={`records-filter-${filter}`}
          >
            {t(`recordsList:filters.${filter}`, { total: count })}
          </Chip>
        );
      })}
    </FlexWrapView>
  );
};
