import {
  ArenaRecord,
  ArenaRecordNode,
  ArenaDictionary,
  ArenaAnyNodeDef,
  Records,
  ArenaSurvey,
  ArenaUuid,
} from "@openforis/arena-core";

import { RecordUtils } from "model/utils/RecordUtils";
import type { SimpleTranslateFunction } from "model/utils/RecordValueFormatters";

export type EntityRow = ArenaDictionary<string> & {
  key: string;
  uuid: ArenaUuid;
};

type CacheEntry = {
  survey: ArenaSurvey | undefined;
  cycle: string | undefined;
  lang: string;
  t: SimpleTranslateFunction;
  summaryDefs: ArenaAnyNodeDef[];
  summaryNodes: (ArenaRecordNode | undefined)[];
  summaryValues: unknown[];
  row: EntityRow;
};

// weak keys: entries are released together with the entity nodes
const cache = new WeakMap<ArenaRecordNode, CacheEntry>();

const sameDefs = (defsA: ArenaAnyNodeDef[], defsB: ArenaAnyNodeDef[]) =>
  defsA.length === defsB.length &&
  defsA.every((def, index) => def.uuid === defsB[index]!.uuid);

const sameItems = (itemsA: unknown[], itemsB: unknown[]) =>
  itemsA.every((item, index) => item === itemsB[index]);

// the summary values of an entity are formatted again only when its summary nodes or the formatting context change
const getEntityRow = ({
  survey,
  record,
  entity,
  lang,
  summaryDefs,
  t,
}: {
  survey: ArenaSurvey | undefined;
  record: ArenaRecord;
  entity: ArenaRecordNode;
  lang: string;
  summaryDefs: ArenaAnyNodeDef[];
  t: SimpleTranslateFunction;
}): EntityRow => {
  const { cycle } = record;
  const summaryNodes = summaryDefs.map(
    (summaryDef) => Records.getChildren(entity, summaryDef.uuid)(record)[0],
  );
  const summaryValues = summaryNodes.map((node) => node?.value);

  const cached = cache.get(entity);
  if (
    cached &&
    cached.survey === survey &&
    cached.cycle === cycle &&
    cached.lang === lang &&
    cached.t === t &&
    sameDefs(cached.summaryDefs, summaryDefs) &&
    sameItems(cached.summaryNodes, summaryNodes) &&
    sameItems(cached.summaryValues, summaryValues)
  ) {
    return cached.row;
  }
  const valuesByName = RecordUtils.getEntitySummaryValuesByNameFormatted({
    survey,
    record,
    entity,
    onlyKeys: false,
    lang,
    summaryDefs,
    t,
  });
  const row = {
    key: entity.uuid,
    uuid: entity.uuid,
    ...valuesByName,
  } as EntityRow;
  cache.set(entity, {
    survey,
    cycle,
    lang,
    t,
    summaryDefs,
    summaryNodes,
    summaryValues,
    row,
  });
  return row;
};

export const EntityRowsCache = {
  getEntityRow,
};
