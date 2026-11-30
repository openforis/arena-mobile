import { filterSurveysBySearchValue } from "./surveysSearch";

const surveys = [
  { name: "forest_inventory", label: "National forest inventory" },
  { name: "household_survey", defaultLabel: "Households" },
];

describe("filterSurveysBySearchValue", () => {
  test("empty search value returns all the surveys", () => {
    expect(filterSurveysBySearchValue(surveys, " ")).toBe(surveys);
  });

  test("matches the name ignoring case and underscores", () => {
    expect(filterSurveysBySearchValue(surveys, "Forest Inv")).toEqual([
      surveys[0],
    ]);
  });

  test("matches the label and the default label", () => {
    expect(filterSurveysBySearchValue(surveys, "national")).toEqual([
      surveys[0],
    ]);
    expect(filterSurveysBySearchValue(surveys, "households")).toEqual([
      surveys[1],
    ]);
  });
});
