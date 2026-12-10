import * as FileSystem from "expo-file-system/legacy";

import { UUIDs } from "@openforis/arena-core";

import { Files } from "utils/Files";
import { APIAxios } from "./apiAxios";
import { APIUtils } from "./apiUtils";
import { RequestOptions } from "./apiTypes";

type FileRequestOptions = RequestOptions & {
  targetFileUri?: string;
  config?: FileSystem.DownloadOptions;
};

// an HTTP error status is thrown (as error.response.status, like axios), deleting the downloaded content
const getFileOrThrow = async (options: FileRequestOptions): Promise<string> => {
  const { serverUrl, uri, data, targetFileUri, config } = options;
  const actualTargetFileUri =
    targetFileUri ?? Files.path(Files.cacheDirectory, UUIDs.v4() + ".tmp");
  const url = APIUtils.getUrlWithParams({ serverUrl, uri, data });
  const { status } = await Files.download(url, actualTargetFileUri, config);
  if (status >= 400) {
    await Files.del(actualTargetFileUri, true);
    throw Object.assign(new Error(`file download failed: HTTP ${status}`), {
      response: { status },
    });
  }
  return actualTargetFileUri;
};

// POST request whose response is a file (written to a temp file); HTTP errors are thrown by axios
// the JSON request body is gzipped (it can hold thousands of file uuids)
const postForFileOrThrow = async (options: RequestOptions): Promise<string> => {
  const { config, data: requestData } = options;
  const { data } = await APIAxios.post<ArrayBuffer>({
    ...options,
    data: APIUtils.toGzippedJson(requestData),
    // no timeout: the file can be big on weak connections
    config: {
      ...config,
      headers: { ...config?.headers, ...APIUtils.gzippedJsonHeaders },
      responseType: "arraybuffer",
      timeout: 0,
    },
  });
  const targetFileUri = Files.path(Files.cacheDirectory, UUIDs.v4() + ".tmp");
  await Files.writeBytesToFile({
    fileUri: targetFileUri,
    bytes: new Uint8Array(data),
  });
  return targetFileUri;
};

export const APICommon = {
  getFileOrThrow,
  postForFileOrThrow,
};
