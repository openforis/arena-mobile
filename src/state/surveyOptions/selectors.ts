import type { RootState } from "../store";
import { SurveyOptionsState } from "./state";
import { useAppSelector } from "../storeHooks";
import { ArenaUuid } from "@openforis/arena-core";

const selectRecordEditViewMode = (state: RootState) =>
  SurveyOptionsState.getRecordEditViewMode(state.surveyOptions);

const selectEntityListColumns =
  (entityDefUuid: ArenaUuid) => (state: RootState) =>
    SurveyOptionsState.getEntityListColumns(entityDefUuid)(state.surveyOptions);

export const SurveyOptionsSelectors = {
  selectRecordEditViewMode,
  selectEntityListColumns,

  useRecordEditViewMode: () => useAppSelector(selectRecordEditViewMode),
  useEntityListColumns: (entityDefUuid: ArenaUuid) =>
    useAppSelector(selectEntityListColumns(entityDefUuid)),
};
