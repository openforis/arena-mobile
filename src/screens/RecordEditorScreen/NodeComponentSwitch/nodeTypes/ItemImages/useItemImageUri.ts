import { ItemImage } from "model";
import { SurveyService } from "service";
import { SurveySelectors } from "state";

// local file of the image; null if the survey has not been stored yet
export const useItemImageUri = (
  image: ItemImage | undefined,
): string | null => {
  const surveyId = SurveySelectors.useCurrentSurvey()?.id;
  if (!image || !surveyId) return null;
  return SurveyService.getItemImageFileUri({
    surveyId,
    fileUuid: image.fileUuid,
  });
};
