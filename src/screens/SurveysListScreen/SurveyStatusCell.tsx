import { useMemo } from "react";

import {
  DataVisualizerCellProps,
  DataVisualizerItem,
  HView,
  Icon,
  Text,
  Tooltip,
} from "components";
import { ScreenViewMode, SurveyStatus, UpdateStatus } from "model";
import { statusColors } from "theme/statusColors";

const statusIconByStatus: Record<UpdateStatus | SurveyStatus, string> = {
  [UpdateStatus.error]: "alert",
  [UpdateStatus.loading]: "alert",
  [UpdateStatus.networkNotAvailable]: "alert",
  [UpdateStatus.notUpToDate]: "update",
  [UpdateStatus.upToDate]: "check",
  [SurveyStatus.notInArenaServer]: "alert",
  [SurveyStatus.notVisibleInMobile]: "alert",
};

const statusIconColorByStatus: Record<UpdateStatus | SurveyStatus, string> = {
  [UpdateStatus.error]: statusColors.error,
  [UpdateStatus.loading]: statusColors.warning,
  [UpdateStatus.networkNotAvailable]: statusColors.warning,
  [UpdateStatus.notUpToDate]: statusColors.warning,
  [UpdateStatus.upToDate]: statusColors.success,
  [SurveyStatus.notInArenaServer]: statusColors.error,
  [SurveyStatus.notVisibleInMobile]: statusColors.error,
};

export type SurveyStatusItem = DataVisualizerItem & {
  status?: SurveyStatus | UpdateStatus | null;
};

export const SurveyStatusCell = (
  props: DataVisualizerCellProps<SurveyStatusItem>,
) => {
  const { item, viewMode } = props;
  const status = item.status as SurveyStatus | UpdateStatus;

  const icon = useMemo(
    () =>
      status && (
        <Icon
          color={statusIconColorByStatus[status]}
          source={statusIconByStatus[status]}
        />
      ),
    [status],
  );

  if (!status) return null;

  const textKey = Object.keys(UpdateStatus).includes(status)
    ? `surveys:updateStatus.${status}`
    : `surveys:status.${status}`;

  return viewMode !== ScreenViewMode.table ? (
    <HView style={{ width: "100%" }}>
      {icon}
      <Text textKey={textKey} />
    </HView>
  ) : (
    <Tooltip titleKey={textKey}>{icon}</Tooltip>
  );
};
