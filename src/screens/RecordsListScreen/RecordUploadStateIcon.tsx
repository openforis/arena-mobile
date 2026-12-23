import { useMemo } from "react";

import { HView, Icon, Text, Tooltip } from "components";
import { ScreenViewMode } from "model";
import { ScreenOptionsSelectors } from "state/screenOptions";

import { RecordUploadState } from "./recordsListFilters";
import type { RecordListItem } from "./recordsVisualizerFields";
import { statusColors } from "theme/statusColors";

const iconByUploadState: Record<RecordUploadState, string> = {
  [RecordUploadState.notUploaded]: "cloud-upload-outline",
  [RecordUploadState.modifiedAfterUpload]: "cloud-sync-outline",
  [RecordUploadState.uploaded]: "cloud-check-outline",
};

const colorByUploadState: Record<RecordUploadState, string> = {
  [RecordUploadState.notUploaded]: statusColors.warning,
  [RecordUploadState.modifiedAfterUpload]: statusColors.warning,
  [RecordUploadState.uploaded]: statusColors.success,
};

type Props = {
  item: Pick<RecordListItem, "uploadState">;
};

export const RecordUploadStateIcon = (props: Props) => {
  const { uploadState } = props.item;

  if (!uploadState) return null;

  return <RecordUploadStateIconInternal uploadState={uploadState} />;
};

const RecordUploadStateIconInternal = ({
  uploadState,
}: {
  uploadState: RecordUploadState;
}) => {
  const screenViewMode = ScreenOptionsSelectors.useCurrentScreenViewMode();

  const icon = useMemo(
    () => (
      <Icon
        color={colorByUploadState[uploadState]}
        size={24}
        source={iconByUploadState[uploadState]}
      />
    ),
    [uploadState],
  );

  const textKey = `recordsList:uploadState.${uploadState}`;

  return screenViewMode === ScreenViewMode.list ? (
    <HView>
      {icon}
      <Text textKey={textKey} />
    </HView>
  ) : (
    <Tooltip titleKey={textKey}>{icon}</Tooltip>
  );
};
