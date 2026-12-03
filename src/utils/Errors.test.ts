import { SystemError } from "@openforis/arena-core";
import i18next from "i18next";

import en from "localization/en";

import { Errors } from "./Errors";

const translator = i18next.createInstance();

beforeAll(async () => {
  await translator.init({
    lng: "en",
    resources: { en },
    interpolation: { escapeValue: false },
  });
});

describe("Errors.getErrorMessage", () => {
  test("SystemError with a nested cause", () => {
    const cause = new SystemError(
      "expression.invalidAttributeValuePropertyName",
      {
        attributeName: "team_member_office",
        propName: "teamleader_region",
      },
    );
    const error = new SystemError(
      "record.updateSelfAndDependentsDefaultValues",
      {
        surveyName: "survey",
        nodeDefName: "team_member_office",
        expressionType: "defaultValues",
        expressionsString: JSON.stringify([
          {
            uuid: "1",
            expression:
              "categoryItemProp('teamleader','office',this.teamleader_region)\n",
          },
        ]),
        error: cause.toString(),
        errorJson: cause.toJSON(),
      },
    );
    expect(Errors.getErrorMessage(error, translator)).toBe(
      `Error evaluating the default value of "team_member_office" (categoryItemProp('teamleader','office',this.teamleader_region)): Invalid attribute value property: team_member_office.teamleader_region`,
    );
  });

  test("SystemError with an expression applyIf and an untranslated cause", () => {
    const error = new SystemError(
      "record.updateSelfAndDependentsDefaultValues",
      {
        nodeDefName: "tree_type",
        expressionsString: JSON.stringify([
          { expression: '"Tree"', applyIf: "dbh > 14" },
          { expression: '"Sapling"' },
        ]),
        errorJson: { key: "geo.srsNotFound", params: { srs: "EPSG:1" } },
      },
    );
    expect(Errors.getErrorMessage(error, translator)).toBe(
      `Error evaluating the default value of "tree_type" ("Tree" if dbh > 14; "Sapling"): geo.srsNotFound {"srs":"EPSG:1"}`,
    );
  });

  test("SystemError without translator: its key", () => {
    expect(
      Errors.getErrorMessage(new SystemError("survey.emptyNodeDefs")),
    ).toBe("survey.emptyNodeDefs");
  });

  test("other errors", () => {
    expect(Errors.getErrorMessage(new Error("msg"), translator)).toBe("msg");
    expect(Errors.getErrorMessage("msg", translator)).toBe("msg");
  });
});
