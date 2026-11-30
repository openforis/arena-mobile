import { Dates, Surveys } from "@openforis/arena-core";

// not from "model": its index imports native modules (unit tests)
import { SurveyStatus } from "model/SurveyStatus";
import type {
  SurveySummaryLocal,
  SurveySummaryRemote,
} from "model/SurveySummary";
import { UpdateStatus } from "model/UpdateStatus";

export const SurveyLoadStatusKey = {
  notInDevice: "surveys:loadStatus.notInDevice",
  updated: "surveys:loadStatus.updated",
  upToDate: "surveys:loadStatus.upToDate",
};

export const getSurveyLoadStatusKey = ({
  survey,
  localSurvey,
}: {
  survey: { datePublished?: string };
  // dateModified of a local survey stores the date it was published in the server
  localSurvey?: Pick<SurveySummaryLocal, "dateModified"> | null;
}): string => {
  if (!localSurvey) {
    return SurveyLoadStatusKey.notInDevice;
  }
  const { datePublished } = survey;
  if (datePublished && Dates.isAfter(datePublished, localSurvey.dateModified)) {
    return SurveyLoadStatusKey.updated;
  }
  return SurveyLoadStatusKey.upToDate;
};

// status of a survey in the device compared to its copy in the server
export const determineLocalSurveyStatus = ({
  localSurvey,
  remoteSurvey,
}: {
  localSurvey: Pick<SurveySummaryLocal, "dateModified">;
  remoteSurvey: SurveySummaryRemote | undefined;
}): SurveyStatus | UpdateStatus => {
  if (!remoteSurvey) {
    return SurveyStatus.notInArenaServer;
  }
  if (!Surveys.isVisibleInMobile(remoteSurvey)) {
    return SurveyStatus.notVisibleInMobile;
  }
  if (Dates.isAfter(remoteSurvey.datePublished, localSurvey.dateModified)) {
    return UpdateStatus.notUpToDate;
  }
  return UpdateStatus.upToDate;
};
