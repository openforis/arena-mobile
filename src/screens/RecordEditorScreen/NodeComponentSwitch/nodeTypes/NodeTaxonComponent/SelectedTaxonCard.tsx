import { StyleSheet } from "react-native";
import { useTheme } from "react-native-paper";

import { ArenaNodeDefTaxon, NodeDefs } from "@openforis/arena-core";

import { CloseIconButton, HView, Text, VView } from "components";
import { Taxa } from "model";

import { TaxonSearchItem } from "./taxaSearch";
import { ItemImageThumbnail } from "../ItemImages";

const imageSize = 72;

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    gap: 12,
    padding: 8,
    borderWidth: 1,
    borderRadius: 12,
  },
  image: { borderRadius: 8 },
  names: { flex: 1, gap: 2 },
  scientificName: { fontStyle: "italic" },
});

type Props = {
  nodeDef: ArenaNodeDefTaxon;
  onClearPress?: () => void;
  taxon: TaxonSearchItem;
};

// selected taxon with images: card with a large image (pressing it opens the viewer), the names and the clear button (if onClearPress is set)
export const SelectedTaxonCard = (props: Props) => {
  const { nodeDef, onClearPress, taxon } = props;

  const { colors } = useTheme();
  const taxonStrings = Taxa.taxonToString({ nodeDef, taxon });
  const { scientificName, code } = taxon.props;
  const vernacularNamePart = taxonStrings?.vernacularNamePart;
  const visibleFields = NodeDefs.getVisibleFields(nodeDef);
  const codeVisible = !visibleFields || visibleFields.includes("code");

  return (
    <HView
      style={[
        styles.card,
        { borderColor: colors.outlineVariant, backgroundColor: colors.surface },
      ]}
    >
      <ItemImageThumbnail
        item={taxon}
        itemLabel={taxonStrings?.fullText ?? scientificName}
        size={imageSize}
        style={styles.image}
      />
      <VView style={styles.names}>
        <Text style={styles.scientificName} variant="titleMedium">
          {taxon.scientificName ?? scientificName}
        </Text>
        {vernacularNamePart && (
          <Text variant="bodyMedium">{vernacularNamePart}</Text>
        )}
        {codeVisible && (
          <Text style={{ color: colors.onSurfaceVariant }} variant="bodySmall">
            {code}
          </Text>
        )}
      </VView>
      {onClearPress && <CloseIconButton onPress={onClearPress} />}
    </HView>
  );
};
