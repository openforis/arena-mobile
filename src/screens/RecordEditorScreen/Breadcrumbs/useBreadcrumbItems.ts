import { useCallback, useMemo } from "react";

import {
  ArenaAnyNodeDef,
  ArenaRecord,
  ArenaRecordNode,
  NodeDefs,
  Objects,
  Records,
  Surveys,
  ArenaUuid,
} from "@openforis/arena-core";

import { useTranslation } from "localization";
import { RecordUtils } from "model";
import { DataEntrySelectors, SettingsSelectors, SurveySelectors } from "state";

export type BreadcrumbItemData = {
  parentEntityUuid?: ArenaUuid;
  entityDefUuid: ArenaUuid;
  entityUuid: ArenaUuid | null;
  name: string;
  completionPercent?: number;
  hasErrors?: boolean;
  hasWarnings?: boolean;
};

export const useBreadcrumbItems = () => {
  const { t } = useTranslation();
  const survey = SurveySelectors.useCurrentSurvey();
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();
  const currentPageEntity = DataEntrySelectors.useCurrentPageEntity();
  const showRecordCompletion = SettingsSelectors.useShowRecordCompletion();
  const { entityUuid, parentEntityUuid, entityDef } = currentPageEntity;
  const actualEntityUuid = entityUuid ?? parentEntityUuid;
  const entityDefUuid = entityDef.uuid;

  const itemLabelFunction = useCallback(
    ({
      nodeDef,
      record = null,
      entity = null,
      parentEntity = null,
    }: {
      nodeDef: ArenaAnyNodeDef;
      record?: ArenaRecord | null;
      entity?: ArenaRecordNode | null;
      parentEntity?: ArenaRecordNode | null;
    }) => {
      const nodeDefLabel = NodeDefs.getLabelOrName(nodeDef, lang);

      if (
        NodeDefs.isRoot(nodeDef) ||
        (NodeDefs.isMultiple(nodeDef) && parentEntity)
      ) {
        const keyValuesByName =
          RecordUtils.getEntitySummaryValuesByNameFormatted({
            survey,
            // set when parentEntity is set; the root entity is the first item
            record: record!,
            entity: entity!,
            lang,
            emptyValue: null,
            t,
          });
        const keyValuesText =
          Object.values(keyValuesByName)
            .filter((keyValue) => Objects.isNotEmpty(keyValue))
            .join(", ") || "---";
        return nodeDefLabel + `[${keyValuesText}]`;
      }
      return nodeDefLabel;
    },
    [lang, survey, t],
  );

  const record = DataEntrySelectors.useRecord();

  // computed when the record or the page change, not on every store update
  return useMemo(() => {
    if (!actualEntityUuid || !survey) return [];

    const _items: BreadcrumbItemData[] = [];

    if (parentEntityUuid && !entityUuid) {
      _items.push({
        parentEntityUuid,
        entityDefUuid,
        entityUuid: null,
        name: itemLabelFunction({ nodeDef: entityDef }),
        completionPercent: showRecordCompletion ? 0 : undefined,
      });
    }

    let currentEntity = Records.getNodeByUuid(actualEntityUuid)(record);

    while (currentEntity) {
      const parentEntity = Records.getParent(currentEntity)(record);

      const currentEntityDef = Surveys.getNodeDefByUuid({
        survey,
        uuid: currentEntity.nodeDefUuid,
      });
      const itemName = itemLabelFunction({
        nodeDef: currentEntityDef,
        record,
        parentEntity,
        entity: currentEntity,
      });
      let completionPercent: number | undefined;
      if (showRecordCompletion) {
        const completionStats = Records.getEntityCompletionStats({
          survey,
          record,
          entity: currentEntity,
          includeNestedEntities: false,
        });
        completionPercent = RecordUtils.toCompletionPercent(completionStats);
      }

      _items.unshift({
        parentEntityUuid: parentEntity?.uuid,
        entityDefUuid: currentEntityDef.uuid,
        entityUuid: currentEntity.uuid,
        name: itemName,
        completionPercent,
      });

      currentEntity = parentEntity;
    }

    const entityNodeUuids = new Set(
      _items
        .map((item) => item.entityUuid)
        .filter((entityUuid): entityUuid is ArenaUuid => !!entityUuid),
    );
    const { nodeUuidsWithErrors, nodeUuidsWithWarnings } =
      RecordUtils.findEntityNodesWithValidationIssues({
        record,
        entityNodeUuids,
      });
    for (const item of _items) {
      if (!item.entityUuid) continue;
      if (nodeUuidsWithErrors.has(item.entityUuid)) {
        item.hasErrors = true;
      } else if (nodeUuidsWithWarnings.has(item.entityUuid)) {
        item.hasWarnings = true;
      }
    }

    return _items;
  }, [
    actualEntityUuid,
    entityDef,
    entityDefUuid,
    entityUuid,
    itemLabelFunction,
    parentEntityUuid,
    record,
    showRecordCompletion,
    survey,
  ]);
};
