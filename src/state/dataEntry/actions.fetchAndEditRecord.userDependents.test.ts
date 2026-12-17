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

import type { Navigator } from "navigation/navigator";
import { RecordService } from "service/record/recordService";

import { DataEntryActions } from "./actions";
import { DataEntrySliceActions } from "./reducer";

// isolate the actions from native modules, storage and UI: only arena-core runs for real
jest.mock("react-native", () => ({ Keyboard: { dismiss: jest.fn() } }));
jest.mock("utils", () => ({
  log: { debug: jest.fn(), error: jest.fn() },
  SystemUtils: {
    getRecordAppInfo: () => ({
      appId: "am",
      version: "3.0.0",
      platform: "android",
    }),
  },
}));
jest.mock("localization", () => ({ i18n: { t: (key: string) => key } }));
jest.mock("model", () => ({
  RecordOrigin: { local: "local", remote: "remote" },
  RecordLoadStatus: { complete: "complete" },
}));
jest.mock("service/settings/preferencesService", () => ({
  PreferencesService: { getSurveyRecordLastEditedPage: jest.fn() },
}));
jest.mock("service/survey/areaOfInterestProvider", () => ({
  AreaOfInterestProviderDefault: {},
}));
jest.mock("service/record/recordFileService", () => ({
  RecordFileService: {},
}));
jest.mock("service/record/recordService", () => ({
  RecordService: { fetchRecord: jest.fn() },
}));
jest.mock("screens/screenKeys", () => ({ screenKeys: {} }));
jest.mock("state/toast", () => ({ ToastActions: { show: jest.fn() } }));
jest.mock("../autoSync", () => ({ AutoSyncActions: {} }));
jest.mock("../confirm", () => ({ ConfirmActions: {}, ConfirmUtils: {} }));
jest.mock("../deviceInfo", () => ({ DeviceInfoActions: {} }));
jest.mock("../message", () => ({ MessageActions: {} }));
jest.mock("../positionTracking/actions", () => ({
  PositionTrackingActions: { recoverTrackForOpenRecord: () => () => {} },
}));
jest.mock("../survey", () => ({
  SurveyActions: {},
  SurveySelectors: {
    selectCurrentSurvey: (state: TestState) => state.survey,
    selectCurrentSurveyId: (state: TestState) => state.survey.id,
  },
}));
jest.mock("../remoteConnection", () => ({
  RemoteConnectionActions: {},
  RemoteConnectionSelectors: {
    selectLoggedUserSafe: (state: TestState) => state.user,
  },
}));
jest.mock("./actionsCsvDataExport", () => ({}));
jest.mock("./actionsDataExport", () => ({}));
jest.mock("./actionsAutoSync", () => ({}));
jest.mock("./actionsRecordAppInfo", () => ({
  updateRecordAppInfoDependents: () => {},
}));
jest.mock("./actionsRecordPreviousCycle", () => ({
  DataEntryActionsRecordPreviousCycle: {},
}));
jest.mock("./actionsRecordsClone", () => ({}));
jest.mock("./actionsRecordsImport", () => ({}));
jest.mock("./actionsRecordsRevalidate", () => ({}));
jest.mock("./actionsRecordSync", () => ({
  DataEntryActionsRecordSync: { isRecordBeingReplaced: () => false },
}));
jest.mock("./selectors", () => ({
  DataEntrySelectors: { selectPreviousCycleRecord: () => null },
}));

type TestState = { survey: ArenaSurvey; user: ArenaUser };

const { entityDef, integerDef, textDef } = SurveyObjectBuilders;

const profileIs = (profile: string) =>
  `userProp('profile_acces') == '${profile}'`;

// timber transport traceability: transports added by company users, checkpoint controls by checkpoint users
const buildSurvey = () =>
  new SurveyBuilder(
    UserFactory.createInstance({ email: "admin@openforis.org", name: "admin" }),
    entityDef(
      "transport_movement",
      integerDef("movement_id").key(),
      textDef("profile").readOnly().defaultValue("userProp('profile_acces')"),
      entityDef(
        "shipment",
        entityDef("cargo", textDef("species").key())
          .multiple()
          .editableIf(profileIs("company")),
        entityDef("checkpoint_control", textDef("control_note").key())
          .multiple()
          .editableIf(profileIs("checkpoint")),
      ).editableIf(`${profileIs("company")} || ${profileIs("checkpoint")}`),
    ),
  ).build();

// user extra prop set in the survey, as received from the server on login
const createSurveyUser = (survey: ArenaSurvey, profile: string): ArenaUser => {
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

const createRecord = async (survey: ArenaSurvey, user: ArenaUser) => {
  const record = RecordFactory.createInstance({
    surveyUuid: survey.uuid,
    user,
  });
  return (await RecordUpdater.createRootEntity({ user, survey, record }))
    .record;
};

const getNodeDefUuid = (survey: ArenaSurvey, name: string) =>
  Surveys.getNodeDefByName({ survey, name }).uuid;

const isChildEditable = (
  survey: ArenaSurvey,
  record: ArenaRecord,
  parentName: string,
  childName: string,
) => {
  const [parentNode] = Records.getNodesByDefUuid(
    getNodeDefUuid(survey, parentName),
  )(record);
  return RecordNodes.isChildEditable(
    parentNode!,
    getNodeDefUuid(survey, childName),
  );
};

const getProfile = (survey: ArenaSurvey, record: ArenaRecord) =>
  Records.getNodesByDefUuid(getNodeDefUuid(survey, "profile"))(record)[0]!
    .value;

// runs thunks too
const createDispatch = (state: TestState) => {
  const dispatch = jest.fn(async (action: unknown): Promise<unknown> =>
    typeof action === "function" ? action(dispatch, () => state) : action,
  );
  return dispatch;
};

const navigator = {
  navigateToRecordEditor: jest.fn(),
} as unknown as Navigator;

const openRecord = async ({
  survey,
  user,
  recordStored,
}: {
  survey: ArenaSurvey;
  user: ArenaUser;
  recordStored: ArenaRecord;
}): Promise<ArenaRecord> => {
  (RecordService.fetchRecord as jest.Mock).mockResolvedValue(recordStored);
  const dispatch = createDispatch({ survey, user });
  await dispatch(
    DataEntryActions.fetchAndEditRecord({
      navigator,
      recordSummary: {
        id: 1,
        uuid: recordStored.uuid,
        origin: "remote",
        loadStatus: "complete",
      } as never,
    }),
  );
  const recordSetAction = dispatch.mock.calls
    .map(([action]) => action)
    .find((action) =>
      DataEntrySliceActions.recordSet.match(action as never),
    ) as ReturnType<typeof DataEntrySliceActions.recordSet>;
  return recordSetAction.payload.record!;
};

describe("DataEntryActions.fetchAndEditRecord: state depending on the user (userProp)", () => {
  it("record created by a company user, opened by a checkpoint user: checkpoint controls can be added", async () => {
    const survey = await buildSurvey();
    const companyUser = createSurveyUser(survey, "company");
    const checkpointUser = createSurveyUser(survey, "checkpoint");

    // record downloaded from the server, created by a company user
    const recordStored = await createRecord(survey, companyUser);
    expect(
      isChildEditable(survey, recordStored, "shipment", "checkpoint_control"),
    ).toBe(false);

    const record = await openRecord({
      survey,
      user: checkpointUser,
      recordStored,
    });

    expect(
      isChildEditable(survey, record, "transport_movement", "shipment"),
    ).toBe(true);
    expect(
      isChildEditable(survey, record, "shipment", "checkpoint_control"),
    ).toBe(true);
    expect(isChildEditable(survey, record, "shipment", "cargo")).toBe(false);
    expect(getProfile(survey, record)).toBe("checkpoint");
  });

  it("record opened by a user without the extra prop: nothing depending on it can be edited", async () => {
    const survey = await buildSurvey();
    const recordStored = await createRecord(
      survey,
      createSurveyUser(survey, "company"),
    );
    const user = UserFactory.createInstance({
      email: "other@openforis.org",
      name: "other",
    });

    const record = await openRecord({ survey, user, recordStored });

    expect(
      isChildEditable(survey, record, "transport_movement", "shipment"),
    ).toBe(false);
    expect(getProfile(survey, record)).toBeNull();
  });
});
