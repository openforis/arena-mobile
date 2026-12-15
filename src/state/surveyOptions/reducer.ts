import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { RecordEditViewMode } from "model/RecordEditViewMode";
import { SurveySliceActions } from "../survey/reducer";
import { SurveyOptionsState } from "./state";
import { ArenaUuid } from "@openforis/arena-core";

const initialState: SurveyOptionsState = {
  recordEditViewMode: RecordEditViewMode.form,
};

const surveyOptionsSlice = createSlice({
  name: "surveyOptions",
  initialState,
  reducers: {
    setRecordEditViewMode: (state, action: PayloadAction<string>) => {
      state.recordEditViewMode = action.payload;
    },
    setAllEntityListColumns: (
      state,
      action: PayloadAction<Record<string, string[]> | undefined>,
    ) => {
      state.entityListColumnsByEntityDefUuid = action.payload;
    },
    // columns: null removes the entry (default columns)
    setEntityListColumns: (
      state,
      action: PayloadAction<{
        entityDefUuid: ArenaUuid;
        columns: string[] | null;
      }>,
    ) => {
      const { entityDefUuid, columns } = action.payload;
      if (columns) {
        state.entityListColumnsByEntityDefUuid ??= {};
        state.entityListColumnsByEntityDefUuid[entityDefUuid] = columns;
        return;
      }
      const columnsByEntityDefUuid = state.entityListColumnsByEntityDefUuid;
      if (!columnsByEntityDefUuid) return;
      delete columnsByEntityDefUuid[entityDefUuid];
      if (Object.keys(columnsByEntityDefUuid).length === 0) {
        delete state.entityListColumnsByEntityDefUuid;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(SurveySliceActions.currentSurveySet, () => ({
      ...initialState,
    }));
  },
});

export const SurveyOptionsSliceActions = surveyOptionsSlice.actions;
export const SurveyOptionsReducer = surveyOptionsSlice.reducer;
