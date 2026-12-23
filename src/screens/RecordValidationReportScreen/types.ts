import { ArenaAnyNodeDef } from "@openforis/arena-core";

export type ValidationItem = {
  key: string;
  nodeDef: ArenaAnyNodeDef;
  parentNodeUuid?: string;
  path: string;
  error: string | null;
  warning: string | null;
};
