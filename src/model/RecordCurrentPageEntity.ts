import { ArenaNodeDefEntity, ArenaUuid } from "@openforis/arena-core";

export type RecordCurrentPageEntityPointer = {
  parentEntityUuid?: ArenaUuid;
  entityDefUuid: ArenaUuid;
  entityUuid?: ArenaUuid;
  previousCycleParentEntityUuid?: ArenaUuid;
  previousCycleEntityUuid?: ArenaUuid;
};

export type RecordCurrentPageEntity = RecordCurrentPageEntityPointer & {
  entityDef: ArenaNodeDefEntity;
};
