export default {
  authGroupName: {
    systemAdmin: "Systemadministrator",
    surveyAdmin: "Umfrageadministrator",
    surveyEditor: "Umfrage-Editor",
    surveyManager: "Umfragemanager",
    surveyGuest: "Gast",
    dataEditor: "Datenbearbeiter",
    dataCleanser: "Datenbereiniger",
    dataAnalyst: "Datenanalyst",
  },
  confirmDeleteSurvey: {
    title: "Umfrage löschen",
    message: "Die ausgewählte Umfrage löschen?",
    message_other: "Die ausgewählten Umfragen löschen?",
  },
  currentSurvey: "Aktuelle Umfrage",
  description: "Beschreibung",
  errorFetchingLocalSurvey:
    "Fehler beim Laden der Umfrage aus dem internen Speicher",
  errorFetchingSurveys: "Fehler beim Abrufen von Umfragen vom Remote-Server",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Feldhandbuch",
  importSurvey: "Umfrage importieren",
  importSurveyConfirmMessage: 'Die Umfrage "{{surveyName}}" importieren?',
  loadStatus: {
    label: "Ladestatus",
    notInDevice: "nicht im Gerät",
    updated: "aktualisiert",
    upToDate: "auf dem neuesten Stand",
  },
  loginToSeeSurveysOnServer:
    "Melden Sie sich an, um die auf dem Server verfügbaren Umfragen zu sehen",
  manageSurveys: "Umfragen verwalten",
  noAvailableSurveysFound: "Keine verfügbaren Umfragen gefunden",
  noSurveysInDevice: "Keine Umfragen auf diesem Gerät",
  noSurveysMatchingYourSearch:
    "Keine Umfragen gefunden, die Ihrer Suche entsprechen",
  publishedOn: "Veröffentlicht am",
  role: {
    label: "Rolle: {{role}}",
  },
  selectSurvey: "Eine Umfrage auswählen",
  showSurveysOnServer: "Umfragen auf dem Server anzeigen",
  status: {
    notInArenaServer: "Nicht auf dem Arena-Server",
    notVisibleInMobile: "Nicht sichtbar in Arena Mobile",
  },
  statusMessage: "Der Umfragestatus ist: {{status}}",
  tabs: {
    local: "Auf dem Gerät ({{total}})",
    remote: "Auf dem Server",
    remoteWithTotal: "Auf dem Server ({{total}})",
  },
  title: "Umfragen",
  updateStatus: {
    error: "Fehler beim Abrufen des Umfrage-Update-Status",
    networkNotAvailable:
      "Umfrage-Update-Status kann nicht überprüft werden: $t(networkNotAvailable)",
    notUpToDate: "Umfrage-Update verfügbar",
    upToDate: "Umfrage auf dem neuesten Stand",
  },
  updateSurvey: "Umfrage aktualisieren",
  updateSurveyWithNewVersionConfirmMessage:
    'Für die Umfrage "{{surveyName}}" ist eine neue Version verfügbar; aktualisieren?',
  updateSurveyConfirmMessage:
    'Die Umfrage "{{surveyName}}" ist bereits auf diesem Gerät vorhanden; aktualisieren?',
  userGroup: {
    fetching: "Benutzergruppe wird abgerufen...",
    label: "Benutzergruppe: {{name}}",
    none: "Keine Benutzergruppe zugewiesen",
  },
};
