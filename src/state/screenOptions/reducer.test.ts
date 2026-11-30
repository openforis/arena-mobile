import { ScreenViewMode } from "model/ScreenViewMode";
import { screenKeys } from "screens/screenKeys";

import { ScreenOptionsReducer, ScreenOptionsSliceActions } from "./reducer";
import { ScreenOptionsState } from "./state";

describe("ScreenOptionsReducer", () => {
  it("uses cards for the surveys list by default", () => {
    const state = ScreenOptionsReducer(undefined, { type: "@@INIT" });
    expect(ScreenOptionsState.getViewMode(screenKeys.surveysList)(state)).toBe(
      ScreenViewMode.cards,
    );
    expect(ScreenOptionsState.getViewMode("other")(state)).toBe(
      ScreenViewMode.table,
    );
  });

  it("sets the view mode of a screen without affecting the others", () => {
    const state = ScreenOptionsReducer(
      undefined,
      ScreenOptionsSliceActions.setViewMode({
        screenKey: "recordsList",
        viewMode: ScreenViewMode.list,
      }),
    );
    expect(state.recordsList).toEqual({ viewMode: ScreenViewMode.list });
    expect(ScreenOptionsState.getViewMode(screenKeys.surveysList)(state)).toBe(
      ScreenViewMode.cards,
    );
  });
});
