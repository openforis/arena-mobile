import { useMemo } from "react";
import { StyleProp, ViewStyle } from "react-native";

import { useEffectiveTheme } from "hooks";
import { RecordEditViewMode } from "model";
import { SurveyOptionsSelectors } from "state";

import defaultStyles from "./styles";

export const useDynamicStyles = ({
  selectedTaxonVernacularName,
}: {
  selectedTaxonVernacularName: string | undefined;
}) => {
  const theme = useEffectiveTheme();
  const viewMode = SurveyOptionsSelectors.useRecordEditViewMode();

  return useMemo(() => {
    const selectedTaxonContainerStyle: StyleProp<ViewStyle>[] = [
      defaultStyles.selectedTaxonContainer,
      { borderColor: theme?.colors.onSurfaceVariant },
      { minHeight: selectedTaxonVernacularName ? 70 : 40 },
    ];
    const containerStyle: StyleProp<ViewStyle>[] = [defaultStyles.container];
    if (viewMode === RecordEditViewMode.oneNode) {
      containerStyle.push(defaultStyles.containerOneNode);
    }
    return { containerStyle, selectedTaxonContainerStyle };
  }, [selectedTaxonVernacularName, theme?.colors.onSurfaceVariant, viewMode]);
};
