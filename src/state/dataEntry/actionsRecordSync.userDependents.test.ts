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

import { RecordService } from "service/record/recordService";

import { DataEntryActionsRecordSync } from "./actionsRecordSync";
import { DataEntrySliceActions } from "./reducer";

// isolate the actions from native modules, storage and UI: only arena-core runs for real
jest.mock("react-native", () => ({ Keyboard: { dismiss: jest.fn() } }));
jest.mock("utils", () => ({
  log: { debug: jest.fn(), error: jest.fn() },
  SystemUtils: { getRecordAppInfo: () => undefined },
}));
jest.mock("localization", () => ({ i18n: { t: (key: string) => key } }));
jest.mock("service/survey/areaOfInterestProvider", () => ({
  AreaOfInterestProviderDefault: {},
}));
jest.mock("service/record/recordService", () => ({
  RecordService: { fetchRecord: jest.fn() },
}));
jest.mock("../survey", () => ({
  SurveySelectors: {
    selectCurrentSurvey: (state: TestState) => state.survey,
  },
}));
jest.mock("../survey/selectors", () => ({
  SurveySelectors: {
    selectCurrentSurvey: (state: TestState) => state.survey,
  },
}));
jest.mock("../remoteConnection", () => ({
  RemoteConnectionSelectors: {
    selectLoggedUserSafe: (state: TestState) => state.user,
  },
}));
jest.mock("./selectors", () => ({
  DataEntrySelectors: {
    selectPreviousCycleRecord: () => null,
    selectRecord: (state: TestState) => state.record,
  },
}));

type TestState = {
  survey: ArenaSurvey;
  user: ArenaUser;
  record: ArenaRecord;
  dataEntry: { recordCurrentPageEntity?: undefined };
};

const { entityDef, integerDef, textDef } = SurveyObjectBuilders;

const createUser = (survey: ArenaSurvey, profile: string): ArenaUser => {
  const user = UserFactory.createInstance({
    email: `${profile}@openforis.org`,
    name: profile,
  });
  user.authGroups = [
    {
      name: AuthGroupName.dataEditor,
      surveyUuid: survey.uuid,
      props: { extra: { profile_acces: profile } },
    } as unknown as NonNullable<ArenaUser["authGroups"]>[number],
  ];
  return user;
};

describe("reloadOpenRecord: state depending on the user (userProp)", () => {
  it("merged record last edited by a company user, open by a checkpoint user: checkpoint controls can be added", async () => {
    const survey = await new SurveyBuilder(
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
    const companyUser = createUser(survey, "company");
    const { record: recordMerged } = await RecordUpdater.createRootEntity({
      user: companyUser,
      survey,
      record: RecordFactory.createInstance({
        surveyUuid: survey.uuid,
        user: companyUser,
      }),
    });
    const isControlEditable = (record: ArenaRecord) =>
      RecordNodes.isChildEditable(
        Records.getRoot(record)!,
        Surveys.getNodeDefByName({ survey, name: "checkpoint_control" }).uuid,
      );
    expect(isControlEditable(recordMerged)).toBe(false);

    (RecordService.fetchRecord as jest.Mock).mockResolvedValue(recordMerged);
    const dispatch = jest.fn();
    const state: TestState = {
      survey,
      user: createUser(survey, "checkpoint"),
      record: recordMerged,
      dataEntry: {},
    };
    await DataEntryActionsRecordSync.reloadOpenRecord()(
      dispatch,
      () => state as never,
    );

    const recordSetAction = dispatch.mock.calls
      .map(([action]) => action)
      .find((action) => DataEntrySliceActions.recordSet.match(action));
    expect(isControlEditable(recordSetAction!.payload.record)).toBe(true);
  });
});
