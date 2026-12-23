import { ArenaUuid } from "@openforis/arena-core";

const stateKey = "surveyOptions";

const keys = {
  entityListColumnsByEntityDefUuid: "entityListColumnsByEntityDefUuid",
  recordEditViewMode: "recordEditViewMode",
};

export type SurveyOptionsState = {
  entityListColumnsByEntityDefUuid?: Record<ArenaUuid, string[]>;
  recordEditViewMode: string;
};

const getRecordEditViewMode = (state: SurveyOptionsState) =>
  state.recordEditViewMode;
const getEntityListColumns =
  (entityDefUuid: ArenaUuid) =>
  (state: SurveyOptionsState): string[] | undefined =>
    state?.entityListColumnsByEntityDefUuid?.[entityDefUuid];

export const SurveyOptionsState = {
  stateKey,
  keys,

  getRecordEditViewMode,
  getEntityListColumns,
};
