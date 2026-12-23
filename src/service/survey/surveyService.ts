import {
  ArenaExportFile,
  Dates,
  ArenaSurvey,
  Surveys,
  ArenaUserGroup,
  ArenaUuid,
} from "@openforis/arena-core";

import { SurveyDependencyGraphs } from "model/utils/SurveyDependencyGraphs";

import { ItemImages } from "model/utils/ItemImages";
import { SurveyPackage } from "model/utils/SurveyPackage";
import type { SurveySummaryRemote } from "model/SurveySummary";
import { Files, log } from "utils";
import { HttpErrors } from "utils/HttpErrors";

import { SurveyRepository } from "../repository/surveyRepository";
import { SurveyFSRepository } from "../repository/surveyFSRepository";
import { RecordFileService } from "../record/recordFileService";
import { RemoteService } from "../remote/remoteService";
import {
  demoSurveyDatePublished,
  demoSurveyUuid,
} from "./demoSurvey/demoSurveyInfo";

const {
  fetchSurveySummaries: fetchSurveySummariesLocal,
  insertSurvey,
  updateSurvey,
} = SurveyRepository;

type DemoSurveyJson = typeof import("./demoSurvey/demoSurvey.json");

// large: required lazily, only when the demo survey is imported or updated (it then stays in the module cache)
const getDemoSurvey = (): DemoSurveyJson =>
  require("./demoSurvey/demoSurvey.json");

const remoteSurveyFetchTimeout = 60000; // 1 min

// Dependency graph is derived from the survey's node defs; rebuild it here,
// the single point where the survey content is persisted to file system,
// so it's cached on disk and doesn't need to be rebuilt on every load.
const storeSurveyInFileSystem = async (
  survey: ArenaSurvey,
): Promise<ArenaSurvey> => {
  const surveyWithDependencyGraph =
    await Surveys.buildAndAssocDependencyGraph(survey);
  return SurveyFSRepository.saveSurveyFile(surveyWithDependencyGraph);
};

const _insertSurvey = async (survey: ArenaSurvey): Promise<ArenaSurvey> => {
  const surveyDb = await insertSurvey(survey);
  return storeSurveyInFileSystem(surveyDb);
};

const _updateSurvey = async ({
  id,
  survey,
}: {
  id: number;
  survey: ArenaSurvey;
}): Promise<ArenaSurvey> => {
  const surveyDb = await updateSurvey({ id, survey });
  return storeSurveyInFileSystem(surveyDb);
};

const fetchSurveyById = async (surveyId: number): Promise<ArenaSurvey> => {
  const surveyDb = await SurveyRepository.fetchSurveyById(surveyId);
  if (surveyDb.props) return surveyDb;
  const surveyLoaded = await SurveyFSRepository.readSurveyFile({
    surveyId: surveyDb.id,
  });
  // stored with a previous arena-core version: rebuild the dependency graph and store it again
  return SurveyDependencyGraphs.isOutdated(surveyLoaded)
    ? storeSurveyInFileSystem(surveyLoaded)
    : surveyLoaded;
};

const fetchCategoryItems = ({
  survey,
  categoryUuid,
  parentItemUuid = null,
}: {
  survey: ArenaSurvey;
  categoryUuid: ArenaUuid | undefined;
  parentItemUuid?: ArenaUuid | null;
}) => {
  const items = Surveys.getCategoryItems({
    survey,
    categoryUuid: categoryUuid!,
    parentItemUuid,
  });
  items.sort(
    (itemA, itemB) => (itemA.props.index ?? -1) - (itemB.props.index ?? -1),
  );
  return items;
};

const fetchSurveySummariesRemote = async (): Promise<
  { surveys: SurveySummaryRemote[] } | { errorKey: string }
> => {
  try {
    const { data } = await RemoteService.get("api/surveys", { draft: false });
    const { list: surveys } = data;
    return { surveys };
  } catch (error) {
    return RemoteService.handleError({ error });
  }
};

const fetchSurveySummaryRemote = async ({
  id,
  name,
}: {
  id: number;
  name: string;
}) => {
  try {
    const { data } = await RemoteService.get("api/surveys", {
      draft: false,
      search: name,
    });
    const { list: surveys } = data;
    const survey = surveys.find((s: SurveySummaryRemote) => s.id === id);
    return survey;
  } catch (error) {
    return RemoteService.handleError({ error });
  }
};

const fetchSurveyRemoteById = async ({
  id,
}: {
  id: number;
}): Promise<ArenaSurvey> => {
  const { data } = await RemoteService.get(
    `api/mobile/survey/${id}`,
    {},
    { timeout: remoteSurveyFetchTimeout },
  );
  const { survey } = data;
  return survey;
};

// Each user belongs to at most one UserGroup per survey (see docs/user-group-qualifiers.md).
// The survey may not be linked to a remote server, in which case there's no group to fetch.
// The demo survey is bundled with the app and never exists in the server: its remoteId comes
// from the bundled json and could match the id of an unrelated survey in the server.
// Any other failure (offline, server error, endpoint not supported yet) is thrown, letting the
// caller fall back to a locally cached value rather than silently treating it as "no group".
const fetchCurrentUserGroupRemote = async ({
  survey,
}: {
  survey: ArenaSurvey & { remoteId?: number };
}): Promise<ArenaUserGroup | null> => {
  const { remoteId, uuid } = survey;
  if (!remoteId || uuid === demoSurveyUuid) return null;
  const { data } = await RemoteService.get(
    `api/survey/${remoteId}/current-user-group`,
  );
  return data?.userGroup ?? null;
};

// insert/update and dependency graph building set top-level props (id, remoteId, dependencyGraph)
// of the survey object: always pass a (shallow) copy of the bundled one
// (cast: JSON types widen string literals, e.g. language codes, and auth groups and owner are missing)
const cloneDemoSurvey = (): ArenaSurvey => ({
  ...(getDemoSurvey() satisfies Pick<
    ArenaSurvey,
    "id" | "uuid" | "published" | "draft" | "dateCreated" | "dateModified"
  > as unknown as ArenaSurvey),
});

const importDemoSurvey = async () => _insertSurvey(cloneDemoSurvey());

// The demo survey is imported only when no surveys exist locally, so a newer version bundled
// with the app must be applied in place to the already imported one (same local id, so its
// records are kept; they are fixed against the new survey structure when loaded, see RecordFixer).
// The local date_modified column stores datePublished (see SurveyRepository.insertSurvey).
const findOutdatedDemoSurveySummary = <
  T extends { uuid: ArenaUuid; dateModified: string },
>(
  surveySummaries: T[],
): T | undefined => {
  const demoSurveySummary = surveySummaries.find(
    (surveySummary) => surveySummary.uuid === demoSurveyUuid,
  );
  if (!demoSurveySummary) return undefined;
  return Dates.isAfter(demoSurveyDatePublished, demoSurveySummary.dateModified)
    ? demoSurveySummary
    : undefined;
};

const updateDemoSurvey = async ({ surveyId }: { surveyId: number }) =>
  _updateSurvey({ id: surveyId, survey: cloneDemoSurvey() });

export type DemoSurveyAction = "import" | "update";

// Imports the demo survey if no surveys exist locally, or updates the local one if outdated.
// onStart is called (e.g. to show progress) only when an action is actually performed.
const importOrUpdateDemoSurvey = async ({
  onStart,
}: {
  onStart?: (action: DemoSurveyAction) => void;
} = {}): Promise<DemoSurveyAction | null> => {
  const surveySummaries = await fetchSurveySummariesLocal();
  if (surveySummaries.length === 0) {
    onStart?.("import");
    await importDemoSurvey();
    return "import";
  }
  const outdatedDemoSurvey = findOutdatedDemoSurveySummary(surveySummaries);
  if (!outdatedDemoSurvey) return null;

  onStart?.("update");
  await updateDemoSurvey({ surveyId: outdatedDemoSurvey.id });
  return "update";
};

type SurveyRemoteFetchResult = {
  survey: ArenaSurvey;
  // folder with the unzipped survey package (info.json, surveyfiles/); null if the survey was fetched as JSON
  unzippedDirUri: string | null;
};

const readSurveyPackage = async ({
  unzippedDirUri,
}: {
  unzippedDirUri: string;
}): Promise<ArenaSurvey> => {
  const info = await Files.readJsonFromFile({
    fileUri: `${unzippedDirUri}/${ArenaExportFile.info}`,
  });
  if (!SurveyPackage.isSupportedInfo(info)) {
    throw new Error("survey package format not supported");
  }
  return (await Files.readJsonFromFile({
    fileUri: `${unzippedDirUri}/${ArenaExportFile.survey}`,
  })) as ArenaSurvey;
};

const surveyPackageUri = (id: number) => `api/mobile/survey/${id}/package`;

// POST with the item images already on the device (not downloaded again); GET if there are none
const downloadSurveyPackage = async ({
  id,
  excludedFileUuids,
}: {
  id: number;
  excludedFileUuids: ArenaUuid[];
}): Promise<string> => {
  if (excludedFileUuids.length > 0) {
    try {
      return await RemoteService.postForFileOrThrow(surveyPackageUri(id), {
        excludedFileUuids,
      });
    } catch (error) {
      if (!HttpErrors.isEndpointNotSupported(error)) throw error;
      log.debug("survey package POST endpoint not supported by the server");
    }
  }
  return RemoteService.getFileOrThrow(surveyPackageUri(id));
};

// survey package (zip with survey JSON and survey files); null if not supported by the server or by the app environment
const fetchSurveyPackageRemote = async ({
  id,
  excludedFileUuids = [],
}: {
  id: number;
  excludedFileUuids?: ArenaUuid[];
}): Promise<SurveyRemoteFetchResult | null> => {
  if (!Files.isUnzipSupported()) return null;
  let zipFileUri: string;
  try {
    zipFileUri = await downloadSurveyPackage({ id, excludedFileUuids });
  } catch (error) {
    if (HttpErrors.isEndpointNotSupported(error)) {
      log.debug("survey package endpoint not supported by the server");
      return null;
    }
    throw error;
  }
  const unzippedDirUri = await Files.createTempFolder();
  try {
    await Files.unzip(zipFileUri, unzippedDirUri, "UTF-8");
    const survey = await readSurveyPackage({ unzippedDirUri });
    return { survey, unzippedDirUri };
  } catch (error) {
    await Files.del(unzippedDirUri, true);
    throw error;
  } finally {
    await Files.del(zipFileUri, true);
  }
};

const fetchSurveyRemote = async ({
  id,
  excludedFileUuids,
}: {
  id: number;
  excludedFileUuids?: ArenaUuid[];
}): Promise<SurveyRemoteFetchResult> =>
  (await fetchSurveyPackageRemote({ id, excludedFileUuids })) ?? {
    survey: await fetchSurveyRemoteById({ id }),
    unzippedDirUri: null,
  };

// item images of the local survey already on the device (file uuids never change: the content is the same)
const fetchLocalItemImageFileUuids = async (
  surveyId: number | undefined,
): Promise<string[]> => {
  if (!surveyId) return [];
  try {
    const survey = await fetchSurveyById(surveyId);
    return await SurveyFSRepository.filterExistingPackageFileUuids({
      surveyId,
      fileUuids: ItemImages.getSurveyImageFileUuids(survey),
    });
  } catch (error) {
    // download everything again
    log.warn(`error reading the local item images: ${error}`);
    return [];
  }
};

// the package files replace the previous ones; a survey fetched as JSON (older server) has no package files
const storeSurveyPackageFiles = async ({
  surveyId,
  unzippedDirUri,
  keptFileUuids,
}: {
  surveyId: number;
  unzippedDirUri: string | null;
  keptFileUuids: ArenaUuid[];
}) => {
  if (unzippedDirUri) {
    await SurveyFSRepository.replaceSurveyPackageFiles({
      surveyId,
      unzippedDirUri,
      keptFileUuids,
    });
  } else {
    await SurveyFSRepository.deleteSurveyPackageFiles({ surveyId });
  }
};

// localSurveyId: survey being updated, whose item images are not downloaded again
const withSurveyRemote = async (
  id: number,
  storeSurvey: (survey: ArenaSurvey) => Promise<ArenaSurvey>,
  localSurveyId?: number,
): Promise<ArenaSurvey> => {
  const localImageFileUuids = await fetchLocalItemImageFileUuids(localSurveyId);
  const { survey, unzippedDirUri } = await fetchSurveyRemote({
    id,
    excludedFileUuids: localImageFileUuids,
  });
  try {
    const surveyStored = await storeSurvey(survey);
    // images still used by the updated survey
    const surveyImageFileUuids = new Set(
      ItemImages.getSurveyImageFileUuids(survey),
    );
    await storeSurveyPackageFiles({
      surveyId: surveyStored.id!,
      unzippedDirUri,
      keptFileUuids: localImageFileUuids.filter((fileUuid) =>
        surveyImageFileUuids.has(fileUuid),
      ),
    });
    return surveyStored;
  } finally {
    if (unzippedDirUri) await Files.del(unzippedDirUri, true);
  }
};

const importSurveyRemote = async ({ id }: { id: number }) =>
  withSurveyRemote(id, _insertSurvey);

const updateSurveyRemote = async ({
  surveyId,
  surveyRemoteId,
}: {
  surveyId: number;
  surveyRemoteId: number;
}) =>
  withSurveyRemote(
    surveyRemoteId,
    (survey) => _updateSurvey({ id: surveyId, survey }),
    surveyId,
  );

const deleteSurveys = async (surveyIds: number[]) => {
  await SurveyRepository.deleteSurveys(surveyIds);
  // the survey is already gone: a file left behind must not fail the delete
  const logError = (error: unknown) =>
    log.warn(`error deleting survey files: ${error}`);
  await Promise.all(
    surveyIds.flatMap((surveyId) => [
      SurveyFSRepository.deleteSurveyFile({ surveyId }).catch(logError),
      RecordFileService.deleteSurveyRecordFiles({ surveyId }).catch(logError),
    ]),
  );
};

// local file of a category item / taxon image (in the survey package files)
const getItemImageFileUri = ({
  surveyId,
  fileUuid,
}: {
  surveyId: number;
  fileUuid: ArenaUuid;
}): string =>
  SurveyFSRepository.getSurveyPackageFileUri({ surveyId, fileUuid });

export const SurveyService = {
  getItemImageFileUri,
  demoSurveyUuid,
  fetchSurveyRemoteById,
  fetchSurveySummariesLocal,
  fetchSurveySummariesRemote,
  fetchSurveySummaryRemote,
  fetchSurveyById,
  fetchCurrentUserGroupRemote,
  importOrUpdateDemoSurvey,
  importSurveyRemote,
  fetchCategoryItems,
  insertSurvey,
  updateSurveyRemote,
  deleteSurveys,
};
