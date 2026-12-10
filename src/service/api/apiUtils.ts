import { ArenaDictionary, Strings } from "@openforis/arena-core";
import { gzipSync, strToU8 } from "fflate";

const objectToFormData = (obj: ArenaDictionary<unknown> = {}) =>
  Object.entries(obj).reduce((acc, [key, value]) => {
    if (value instanceof Blob) {
      acc.append(key, value);
      return acc;
    }

    // Handle React Native file objects (with uri, type, name)
    if (
      value &&
      typeof value === "object" &&
      "uri" in value &&
      "type" in value &&
      "name" in value
    ) {
      // React Native FormData accepts file descriptors
      acc.append(key, value);
      return acc;
    }

    const formDataValue = Array.isArray(value) ? JSON.stringify(value) : value;
    acc.append(key, formDataValue);
    return acc;
  }, new FormData());

const gzippedJsonHeaders = {
  "Content-Type": "application/json",
  "Content-Encoding": "gzip",
};

// ArrayBuffer (not a view): axios would send the whole underlying buffer of a view
const toGzippedJson = (obj: ArenaDictionary<unknown> = {}): ArrayBuffer => {
  const bytes = gzipSync(strToU8(JSON.stringify(obj)));
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
};

const getUrl = ({ serverUrl, uri }: { serverUrl: string; uri: string }) =>
  [Strings.removeSuffix("/")(serverUrl), Strings.removePrefix("/")(uri)].join(
    "/",
  );

const getUrlWithParams = ({
  serverUrl,
  uri,
  data = {},
}: {
  serverUrl: string;
  uri: string;
  data?: ArenaDictionary<unknown>;
}) => {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(data)) {
    searchParams.append(key, String(value));
  }
  const requestParamsString = searchParams.toString();
  return (
    getUrl({ serverUrl, uri }) +
    (requestParamsString ? "?" + requestParamsString : "")
  );
};

export const APIUtils = {
  objectToFormData,
  gzippedJsonHeaders,
  toGzippedJson,
  getUrl,
  getUrlWithParams,
};
