export default {
  generic: "Unerwarteter Fehler: {{text}}",
  fileSharingNotAvailable: "Dateifreigabe ist nicht verfügbar",
  notEnoughDiskSpace:
    "Nicht genügend freier Speicherplatz ({{requiredSpace}} mehr erforderlich)",
  dataImport: {
    importFromMobileNotAllawed: "Datenimport von Arena Mobile nicht erlaubt",
    invalidNodeInRecord:
      'Ungültiger Knoten in Datensatz "{{recordUuid}}", Knoten "{{nodeUuid}}" mit Knotendefinition "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "Keine Datensätze in der Importdatei gefunden oder falsches Dateiformat",
    recordOwnedByAnotherUser:
      'Datensatz "{{recordKeyValues}}" kann nicht aktualisiert werden, da er einem anderen Benutzer gehört',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: "Attribut oder Entität „{{name}}“ nicht gefunden",
    invalidAttributeValuePropertyName:
      "Ungültige Attributwerteigenschaft: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Ungültiger Kategoriename: {{name}}",
    invalidCategoryExtraProp:
      "Ungültige zusätzliche Kategorieeigenschaft: {{propName}}",
    invalidTaxonomyName: "Ungültiger Taxonomiename: {{name}}",
    invalidTaxonomyExtraProp:
      "Ungültige zusätzliche Taxonomieeigenschaft: {{propName}}",
    undefinedFunction: "Nicht definierte Funktion: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      "Fehler beim Auswerten des Standardwerts von „{{nodeDefName}}“ ({{expressions}}): {{details}}",
    updateSelfAndDependentsFileNames:
      "Fehler beim Auswerten des Dateinamens von „{{nodeDefName}}“ ({{expressions}}): {{details}}",
  },
};
