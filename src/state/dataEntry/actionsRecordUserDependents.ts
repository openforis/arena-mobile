import {
  ArenaRecord,
  ArenaUser,
  Objects,
  RecordUpdater,
} from "@openforis/arena-core";

import { log } from "utils";

import { RemoteConnectionSelectors } from "../remoteConnection";
import { DataEntrySliceActions } from "./reducer";
import { selectRecordUpdaterParams } from "./recordUpdaterParams";
import { serializeRecordUpdate } from "./recordUpdateQueue";
import { DataEntrySelectors } from "./selectors";

// user the state of the record open in the editor (applicability, visibility, editability and
// default values using userProp, userEmail...) has been evaluated for
let lastEvaluation: { recordUuid: string; user: ArenaUser } | null = null;

export const setRecordUserDependentsEvaluated = ({
  record,
  user,
}: {
  record: ArenaRecord;
  user: ArenaUser;
}) => {
  lastEvaluation = { recordUuid: record.uuid, user };
};

const isEvaluatedForUser = ({
  record,
  user,
}: {
  record: ArenaRecord;
  user: ArenaUser;
}) =>
  lastEvaluation?.recordUuid === record.uuid &&
  Objects.isEqual(lastEvaluation.user, user);

/**
 * Evaluates again the state depending on the user of the record open in the editor, when the user
 * has changed since it was opened (e.g. the record has been opened with the last logged in user
 * while the server was still sending the updated one). As on opening, the record is updated only in memory.
 */
export const updateRecordUserDependents = serializeRecordUpdate(
  async (dispatch, getState) => {
    let evaluated = false;
    while (!evaluated) {
      const state = getState();
      const user = RemoteConnectionSelectors.selectLoggedUser(state);
      const record = DataEntrySelectors.selectRecordUnsafe(state);
      // no user (e.g. session expired): the record being edited is left as it is
      if (!user || !record || isEvaluatedForUser({ record, user })) return;

      const recordUpdated = await RecordUpdater.updateUserDependents({
        ...selectRecordUpdaterParams(state),
        user,
        record,
      });
      // record replaced in the meantime (e.g. with the version merged by auto-sync):
      // it must not be overwritten with the previous one
      evaluated = DataEntrySelectors.selectRecordUnsafe(getState()) === record;
      if (evaluated) {
        setRecordUserDependentsEvaluated({ record, user });
        if (recordUpdated !== record) {
          dispatch(DataEntrySliceActions.recordSet({ record: recordUpdated }));
          log.debug(`record ${record.uuid} evaluated again for the user`);
        }
      }
    }
  },
);
