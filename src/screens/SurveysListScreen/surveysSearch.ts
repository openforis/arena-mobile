import { Objects } from "@openforis/arena-core";

import type { SurveySearchable } from "model";

const prepareForSearch = (v: string | null | undefined): string =>
  Objects.isEmpty(v) ? "" : v!.toLocaleLowerCase().trim().replaceAll("_", " ");

export const filterSurveysBySearchValue = <T extends SurveySearchable>(
  surveys: T[],
  searchValue: string,
): T[] => {
  const preparedVal = prepareForSearch(searchValue);
  if (!preparedVal) return surveys;
  return surveys.filter(({ name, label, defaultLabel }) =>
    [name, label, defaultLabel].some((v) =>
      prepareForSearch(v).includes(preparedVal),
    ),
  );
};
