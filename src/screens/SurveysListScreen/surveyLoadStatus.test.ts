import { SurveyStatus } from "model/SurveyStatus";
import type { SurveySummaryRemote } from "model/SurveySummary";
import { UpdateStatus } from "model/UpdateStatus";

import {
  determineLocalSurveyStatus,
  getSurveyLoadStatusKey,
} from "./surveyLoadStatus";

const older = "2024-01-01T10:00:00.000Z";
const newer = "2024-06-01T10:00:00.000Z";

describe("getSurveyLoadStatusKey", () => {
  test("not in device", () => {
    expect(getSurveyLoadStatusKey({ survey: { datePublished: newer } })).toBe(
      "surveys:loadStatus.notInDevice",
    );
  });

  test("updated when the remote survey was published after the local copy", () => {
    expect(
      getSurveyLoadStatusKey({
        survey: { datePublished: newer },
        localSurvey: { dateModified: older },
      }),
    ).toBe("surveys:loadStatus.updated");
  });

  test("up to date when the local copy has the same publish date", () => {
    expect(
      getSurveyLoadStatusKey({
        survey: { datePublished: older },
        localSurvey: { dateModified: older },
      }),
    ).toBe("surveys:loadStatus.upToDate");
  });
});

const remoteSurvey = ({
  datePublished,
  visibleInMobile = true,
}: {
  datePublished: string;
  visibleInMobile?: boolean;
}) =>
  ({
    datePublished,
    props: { security: { visibleInMobile } },
  }) as unknown as SurveySummaryRemote;

describe("determineLocalSurveyStatus", () => {
  test("not in the server", () => {
    expect(
      determineLocalSurveyStatus({
        localSurvey: { dateModified: older },
        remoteSurvey: undefined,
      }),
    ).toBe(SurveyStatus.notInArenaServer);
  });

  test("not visible in mobile", () => {
    expect(
      determineLocalSurveyStatus({
        localSurvey: { dateModified: older },
        remoteSurvey: remoteSurvey({
          datePublished: newer,
          visibleInMobile: false,
        }),
      }),
    ).toBe(SurveyStatus.notVisibleInMobile);
  });

  test("update available when published after the local copy", () => {
    expect(
      determineLocalSurveyStatus({
        localSurvey: { dateModified: older },
        remoteSurvey: remoteSurvey({ datePublished: newer }),
      }),
    ).toBe(UpdateStatus.notUpToDate);
  });

  test("up to date", () => {
    expect(
      determineLocalSurveyStatus({
        localSurvey: { dateModified: newer },
        remoteSurvey: remoteSurvey({ datePublished: newer }),
      }),
    ).toBe(UpdateStatus.upToDate);
  });
});
