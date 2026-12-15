import { useCallback } from "react";

import { Button } from "components";
import { PositionTrackingActions, useAppDispatch } from "state";
import { ArenaUuid } from "@openforis/arena-core";

export const DeleteTrackButton = ({ nodeUuid }: { nodeUuid: ArenaUuid }) => {
  const dispatch = useAppDispatch();
  const onPress = useCallback(
    () => dispatch(PositionTrackingActions.deleteTrack({ nodeUuid })),
    [dispatch, nodeUuid],
  );
  return (
    <Button
      compact
      icon="delete"
      color="secondary"
      onPress={onPress}
      textKey="dataEntry:positionTracking.delete"
    />
  );
};
