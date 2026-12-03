export default {
  generic: "Oväntat fel: {{text}}",
  fileSharingNotAvailable: "Fildelning är inte tillgänglig",
  notEnoughDiskSpace:
    "Inte tillräckligt med ledigt diskutrymme ({{requiredSpace}} mer krävs)",
  dataImport: {
    importFromMobileNotAllawed: "Dataimport från Arena Mobile är inte tillåten",
    invalidNodeInRecord:
      'Ogiltig nod i posten "{{recordUuid}}", nod "{{nodeUuid}}" med noddefinitionen "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "Inga poster hittades i importfilen eller felaktigt filformat",
    recordOwnedByAnotherUser:
      'Det går inte att uppdatera posten "{{recordKeyValues}}" eftersom den ägs av en annan användare',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Attribut eller entitet "{{name}}" hittades inte',
    invalidAttributeValuePropertyName:
      "Ogiltig egenskap för attributvärde: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Ogiltigt kategorinamn: {{name}}",
    invalidCategoryExtraProp: "Ogiltig extra kategoriegenskap: {{propName}}",
    invalidTaxonomyName: "Ogiltigt taxonominamn: {{name}}",
    invalidTaxonomyExtraProp: "Ogiltig extra taxonomiegenskap: {{propName}}",
    undefinedFunction: "Odefinierad funktion: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Fel vid beräkning av standardvärdet för "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Fel vid beräkning av filnamnet för "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
