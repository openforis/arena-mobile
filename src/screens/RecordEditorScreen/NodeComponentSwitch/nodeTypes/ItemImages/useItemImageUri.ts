import { useAsyncValueEffect } from "hooks";
import { ItemImage } from "model";
import { PreviewItemImages } from "preview/previewItemImages";
import { SurveyService } from "service";
import { SurveySelectors } from "state";
import { PreviewMode } from "utils";
import { ArenaUuid } from "@openforis/arena-core";

type FetchedUri = { fileUuid: ArenaUuid; uri: string | null };

// local file of the image; null if the survey has not been stored yet
const useLocalItemImageUri = (image: ItemImage | undefined): string | null => {
  const surveyId = SurveySelectors.useCurrentSurvey()?.id;
  if (!image || !surveyId) return null;
  return SurveyService.getItemImageFileUri({
    surveyId,
    fileUuid: image.fileUuid,
  });
};

// web preview: no survey files stored, the image is requested to Arena
const usePreviewItemImageUri = (
  image: ItemImage | undefined,
): string | null => {
  const fileUuid = image?.fileUuid;
  const [fetched] = useAsyncValueEffect<FetchedUri | null>(
    () =>
      PreviewItemImages.fetchImageUri(fileUuid!).then((uri) => ({
        fileUuid: fileUuid!,
        uri,
      })),
    [fileUuid],
    { enabled: !!fileUuid, initialValue: null },
  );
  // ignore the uri of the previous image while the new one is loading
  return fetched && fetched.fileUuid === fileUuid ? fetched.uri : null;
};

// the mode does not change at runtime: the hook used is always the same
export const useItemImageUri = PreviewMode.isActive
  ? usePreviewItemImageUri
  : useLocalItemImageUri;
