import { SurveyFSRepository } from "./surveyFSRepository";

const mockFiles = new Map<string, string>();

jest.mock("utils/Files", () => ({
  Files: {
    // a folder exists if it contains files
    exists: async (uri: string) =>
      mockFiles.has(uri) ||
      [...mockFiles.keys()].some((key) => key.startsWith(`${uri}/`)),
    moveFile: async ({ from, to }: { from: string; to: string }) => {
      mockFiles.set(to, mockFiles.get(from)!);
      mockFiles.delete(from);
    },
    readJsonFromFile: async ({ fileUri }: { fileUri: string }) =>
      mockFiles.has(fileUri) ? JSON.parse(mockFiles.get(fileUri)!) : null,
  },
}));
jest.mock("./genericFileRepository", () => ({
  GenericFileRepository: {
    getDirUri: (dir: string) => `file:///${dir}`,
    makeDirIfNotExists: async () => {},
    // deletes the file or the folder with its content
    deleteFile: async (uri: string) => {
      for (const key of [...mockFiles.keys()]) {
        if (key === uri || key.startsWith(`${uri}/`)) mockFiles.delete(key);
      }
    },
    // moves the file or the folder with its content
    moveFile: async ({ from, to }: { from: string; to: string }) => {
      for (const key of [...mockFiles.keys()]) {
        if (key === from || key.startsWith(`${from}/`)) {
          mockFiles.set(to + key.substring(from.length), mockFiles.get(key)!);
          mockFiles.delete(key);
        }
      }
    },
  },
}));

const fileUri = "file:///survey_files/1.json";

beforeEach(() => mockFiles.clear());

describe("SurveyFSRepository.readSurveyFile", () => {
  it("recovers the survey from the temp file left by an interrupted move", async () => {
    mockFiles.set(`${fileUri}.tmp`, '{"id":1}');
    expect(await SurveyFSRepository.readSurveyFile({ surveyId: 1 })).toEqual({
      id: 1,
    });
    expect([...mockFiles.keys()]).toEqual([fileUri]);
  });

  it("ignores a temp file when the survey file exists", async () => {
    mockFiles.set(fileUri, '{"id":1}');
    mockFiles.set(`${fileUri}.tmp`, '{"id":2}');
    expect(await SurveyFSRepository.readSurveyFile({ surveyId: 1 })).toEqual({
      id: 1,
    });
  });
});

describe("SurveyFSRepository package files", () => {
  const packageDir = "file:///survey_files/1";
  const unzippedDir = "file:///temp/unzipped";

  it("filters the package files existing on the device", async () => {
    mockFiles.set(`${packageDir}/surveyfiles/f1.bin`, "1");
    expect(
      await SurveyFSRepository.filterExistingPackageFileUuids({
        surveyId: 1,
        fileUuids: ["f1", "f2"],
      }),
    ).toEqual(["f1"]);
  });

  it("replaces the package files keeping the files not downloaded again", async () => {
    mockFiles.set(`${packageDir}/info.json`, "old");
    mockFiles.set(`${packageDir}/surveyfiles/kept.bin`, "kept");
    mockFiles.set(`${packageDir}/surveyfiles/removed.bin`, "removed");
    mockFiles.set(`${unzippedDir}/info.json`, "new");
    mockFiles.set(`${unzippedDir}/surveyfiles/new.bin`, "new");

    await SurveyFSRepository.replaceSurveyPackageFiles({
      surveyId: 1,
      unzippedDirUri: unzippedDir,
      keptFileUuids: ["kept"],
    });

    expect(Object.fromEntries(mockFiles)).toEqual({
      [`${packageDir}/info.json`]: "new",
      [`${packageDir}/surveyfiles/kept.bin`]: "kept",
      [`${packageDir}/surveyfiles/new.bin`]: "new",
    });
  });
});
