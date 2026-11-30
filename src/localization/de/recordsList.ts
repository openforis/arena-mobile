export default {
  cloneRecords: {
    title: "Klonen",
    confirm: {
      message:
        "Die ausgewählten {{recordsCount}} Datensätze in den Zyklus {{cycle}} klonen?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Nur Datensätze, die im Gerät importiert oder lokal geändert wurden, können in den nächsten Zyklus geklont werden",
    completeSuccessfully:
      "Datensätze erfolgreich in den Zyklus {{cycle}} geklont!",
  },
  confirmFetchRecordFromServer: "Datensatz vom Server abrufen?",
  continueLastRecord: {
    title: "Letzten Datensatz fortsetzen",
    page: "Seite: {{page}}",
  },
  continueEditing: {
    title: "Bearbeitung fortsetzen",
    confirm: {
      message: "Bearbeitung dort fortsetzen, wo Sie aufgehört haben?",
    },
  },
  dateModifiedRemotely: "Datum der Remote-Änderung",
  deleteRecordsConfirm: {
    title: "Datensätze löschen",
    message: "Die ausgewählten Datensätze löschen?",
  },
  duplicateKey: {
    title: "Doppelter Schlüssel",
    message: `Ein anderer Datensatz mit demselben Schlüssel ({{keyValues}}) ist bereits vorhanden.`,
  },
  exportRecords: {
    title: "Exportieren",
  },
  fetchRecord: "Datensatz abrufen",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Datensätze können nicht abgerufen werden: Diese Umfrage sollte in Arena Mobile nicht sichtbar sein",
      recordsDownloadNotAllowed:
        "Das Abrufen von Datensätzen vom Arena-Server ist nicht erlaubt",
    },
  },
  filters: {
    toSend: "Zu senden ({{total}})",
    withErrors: "Mit Fehlern ({{total}})",
    modifiedToday: "Heute geändert ({{total}})",
  },
  importRecordsFromFile: {
    title: "Importieren",
    confirmMessage: `Datensätze aus der ausgewählten Datei importieren
  {{fileName}}?`,
    invalidFileType: "Ungültiger Dateityp (erwartet wird .zip)",
    overwriteExistingRecords: "Vorhandene Datensätze überschreiben",
    selectFile: "Datei auswählen",
  },
  importCompleteSuccessfully: `Datensatzimport erfolgreich abgeschlossen!
  - {{processedRecords}} Datensätze verarbeitet
  - {{insertedRecords}} Datensätze eingefügt
  - {{updatedRecords}} Datensätze aktualisiert`,
  importFailed: "Datensatzimport fehlgeschlagen: {{details}}",
  loadStatus: {
    title: "Geladen",
    C: "Vollständig",
    P: "Teilweise (ohne Dateien)",
    S: "Nur Zusammenfassung",
  },
  noRecordsMatchingFilters:
    "Keine Datensätze entsprechen den ausgewählten Filtern",
  origin: { title: "Herkunft", L: "Lokal", R: "Remote" },
  owner: "Eigentümer",
  readOnly: "Schreibgeschützt",
  readOnlyOfAnotherUserGroup:
    "Datensatz einer anderen Benutzergruppe: Er kann angezeigt oder geklont, aber nicht bearbeitet werden",
  readOnlyRole:
    "Ihre Rolle in dieser Erhebung erlaubt es, die Datensätze anzuzeigen, aber nicht zu bearbeiten",
  recordHasErrorsOrWarningsTooltip: "Datensatz hat {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Alle Datensätze",
    local: "Datensätze auf dem Gerät",
  },
  revalidateRecords: {
    title: "Neu validieren",
    allRecordsTitle: "Alle Datensätze neu validieren",
    confirm: {
      message:
        "Validierung für die ausgewählten {{recordsCount}} Datensätze neu berechnen? Verwenden Sie dies, wenn ein Datensatz Fehler oder Warnungen anzeigt, die Sie beim Bearbeiten nicht finden können.",
    },
    completeSuccessfully: "Datensätze erfolgreich neu validiert!",
  },
  sendData: {
    error: {
      generic: "Daten können nicht an den Server gesendet werden: {{details}}",
      surveyNotVisibleInMobile:
        "Die aktuelle Umfrage sollte in Arena Mobile nicht sichtbar sein",
      recordsUploadNotAllowed:
        "Das Hochladen von Datensätzen auf den Server ist nicht erlaubt",
      recordsWithErrorsUploadNotAllowed:
        "Das Hochladen von Datensätzen mit Validierungsfehlern auf den Server ist nicht erlaubt",
    },
  },
  uploadState: {
    title: "Gesendet",
    notUploaded: "Noch nicht gesendet",
    modifiedAfterUpload: "Nach dem Senden geändert",
    uploaded: "An den Server gesendet",
  },
};
