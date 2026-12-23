import { useEffect } from "react";

import {
  DataEntryActions,
  RemoteConnectionSelectors,
  useAppDispatch,
} from "state";
import { log } from "utils";

// the logged in user can be fetched again (e.g. with different extra props) while a record is open
export const useUpdateRecordUserDependents = () => {
  const dispatch = useAppDispatch();
  const user = RemoteConnectionSelectors.useLoggedInUser();

  useEffect(() => {
    dispatch(DataEntryActions.updateRecordUserDependents).catch((error) =>
      log.error("Error updating the record for the logged in user", error),
    );
  }, [dispatch, user]);
};
