import { useCallback } from "react";
import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";

import { FlexWrapView } from "components";
import { useTranslation } from "localization";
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
            icon={iconByFilter[filter]}
            key={filter}
            onPress={() => onFilterPress(filter)}
            selected={selected}
            showSelectedOverlay
            testID={`records-filter-${filter}`}
          >
            {t(`recordsList:filters.${filter}`, { total: count })}
          </Chip>
        );
      })}
    </FlexWrapView>
  );
};
