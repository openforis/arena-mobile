import {
  ArenaRecord,
  ArenaSurvey,
  ArenaUser,
  AuthGroupName,
  RecordFactory,
  RecordNodes,
  Records,
  RecordUpdater,
  SurveyBuilder,
  SurveyObjectBuilders,
  Surveys,
  UserFactory,
} from "@openforis/arena-core";

import type { AppDispatch, AppGetState } from "../store";
import {
  setRecordUserDependentsEvaluated,
  updateRecordUserDependents,
} from "./actionsRecordUserDependents";
import { DataEntrySliceActions } from "./reducer";

// isolate the actions from native modules, storage and UI: only arena-core runs for real
jest.mock("localization", () => ({ i18n: { t: (key: string) => key } }));
jest.mock("utils", () => ({
  log: { debug: jest.fn(), error: jest.fn() },
  SystemUtils: { getRecordAppInfo: () => undefined },
}));
jest.mock("service/survey/areaOfInterestProvider", () => ({
  AreaOfInterestProviderDefault: {},
}));
jest.mock("../survey", () => ({
  SurveySelectors: {
    selectCurrentSurvey: (state: TestState) => state.survey,
  },
}));
jest.mock("../remoteConnection", () => ({
  RemoteConnectionSelectors: {
    selectLoggedUser: (state: TestState) => state.user,
    selectLoggedUserSafe: (state: TestState) => state.user ?? { props: {} },
  },
}));
jest.mock("./selectors", () => ({
  DataEntrySelectors: {
    selectPreviousCycleRecord: () => null,
    selectRecord: (state: TestState) => state.record,
    selectRecordUnsafe: (state: TestState) => state.record,
  },
}));

type TestState = {
  survey: ArenaSurvey;
  user: ArenaUser | null;
  record: ArenaRecord;
};

const { entityDef, integerDef, textDef } = SurveyObjectBuilders;

const createUser = (survey: ArenaSurvey, profile: string): ArenaUser => {
  // same user, with different extra props in the survey
  const user = UserFactory.createInstance({
    email: "user@openforis.org",
    name: "user",
  });
  user.authGroups = [
    {
      name: AuthGroupName.dataEditor,
      surveyUuid: survey.uuid,
      props: { extra: { profile_acces: profile } },
    } as unknown as NonNullable<ArenaUser["authGroups"]>[number],
  ];
  // as received from the server or stored in the device
  return JSON.parse(JSON.stringify(user));
};

describe("updateRecordUserDependents", () => {
  let survey: ArenaSurvey;
  let companyUser: ArenaUser;
  let checkpointUser: ArenaUser;
  let state: TestState;
  let dispatch: jest.Mock;

  const isControlEditable = (record: ArenaRecord) =>
    RecordNodes.isChildEditable(
      Records.getRoot(record)!,
      Surveys.getNodeDefByName({ survey, name: "checkpoint_control" }).uuid,
    );
  const run = () =>
    updateRecordUserDependents(
      dispatch as unknown as AppDispatch,
      (() => state) as unknown as AppGetState,
    );

  beforeEach(async () => {
    survey = await new SurveyBuilder(
      UserFactory.createInstance({
        email: "admin@openforis.org",
        name: "admin",
      }),
      entityDef(
        "transport_movement",
        integerDef("movement_id").key(),
        entityDef("checkpoint_control", textDef("control_note").key())
          .multiple()
          .editableIf("userProp('profile_acces') == 'checkpoint'"),
      ),
    ).build();
    companyUser = createUser(survey, "company");
    checkpointUser = createUser(survey, "checkpoint");
    const { record } = await RecordUpdater.createRootEntity({
      user: companyUser,
      survey,
      record: RecordFactory.createInstance({
        surveyUuid: survey.uuid,
        user: companyUser,
      }),
    });
    // record open, evaluated for the last logged in user
    setRecordUserDependentsEvaluated({ record, user: companyUser });
    state = { survey, user: companyUser, record };
    dispatch = jest.fn((action) => {
      if (DataEntrySliceActions.recordSet.match(action)) {
        state = { ...state, record: action.payload.record };
      }
    });
  });

  it("user extra prop changed while the record is open: state evaluated again", async () => {
    expect(isControlEditable(state.record)).toBe(false);
    state = { ...state, user: checkpointUser };

    await run();

    expect(isControlEditable(state.record)).toBe(true);
  });

  it("same user fetched again: record not evaluated again", async () => {
    state = { ...state, user: JSON.parse(JSON.stringify(companyUser)) };
    const spy = jest.spyOn(RecordUpdater, "updateUserDependents");

    await run();

    expect(spy).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("user not available anymore (e.g. session expired): record left as it is", async () => {
    state = { ...state, user: checkpointUser };
    await run();
    expect(isControlEditable(state.record)).toBe(true);

    state = { ...state, user: null };
    await run();

    expect(isControlEditable(state.record)).toBe(true);
  });

  it("record replaced while it's being evaluated: the new version is kept, and evaluated", async () => {
    state = { ...state, user: checkpointUser };
    const updateUserDependents = RecordUpdater.updateUserDependents;
    const spy = jest
      .spyOn(RecordUpdater, "updateUserDependents")
      .mockImplementationOnce(async (params) => {
        const result = await updateUserDependents(params);
        state = {
          ...state,
          record: { ...state.record, dateModified: "2030-01-01T00:00:00.000Z" },
        };
        return result;
      });

    await run();
    spy.mockRestore();

    expect(state.record.dateModified).toBe("2030-01-01T00:00:00.000Z");
    expect(isControlEditable(state.record)).toBe(true);
  });
});
