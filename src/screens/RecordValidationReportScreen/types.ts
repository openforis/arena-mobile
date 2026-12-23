import { ArenaAnyNodeDef, ArenaUuid } from "@openforis/arena-core";

export type ValidationItem = {
  key: string;
  nodeDef: ArenaAnyNodeDef;
  parentNodeUuid?: ArenaUuid;
  path: string;
  error: string | null;
  warning: string | null;
};
