export default {
  authGroupName: {
    systemAdmin: "Järjestelmänvalvoja",
    surveyAdmin: "Kyselyn ylläpitäjä",
    surveyEditor: "Kyselyn muokkaaja",
    surveyManager: "Kyselyn hallinnoija",
    surveyGuest: "Vieras",
    dataEditor: "Datan muokkaaja",
    dataCleanser: "Datan puhdistaja",
    dataAnalyst: "Data-analyytikko",
  },
  confirmDeleteSurvey: {
    title: "Poista kyselylomake",
    message: "Poistetaanko valittu kyselylomake?",
    message_other: "Poistetaanko valitut kyselylomakkeet?",
  },
  currentSurvey: "Nykyinen kyselylomake",
  description: "Kuvaus",
  errorFetchingLocalSurvey:
    "Virhe ladattaessa kyselylomaketta sisäisestä tallennustilasta",
  errorFetchingSurveys: "Virhe haettaessa kyselyitä palvelimelta",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Kenttäohje",
  importSurvey: "Tuo kyselylomake",
  importSurveyConfirmMessage: 'Tuodaanko kyselylomake "{{surveyName}}"?',
  loadStatus: {
    label: "Lataustila",
    notInDevice: "ei laitteessa",
    updated: "päivitetty",
    upToDate: "ajan tasalla",
  },
  loginToSeeSurveysOnServer:
    "Kirjaudu sisään nähdäksesi palvelimella saatavilla olevat kyselylomakkeet",
  manageSurveys: "Hallitse kyselylomakkeita",
  noAvailableSurveysFound: "Saatavilla olevia kyselylomakkeita ei löytynyt",
  noSurveysInDevice: "Laitteella ei ole kyselylomakkeita",
  noSurveysMatchingYourSearch:
    "Hakuehtojasi vastaavia kyselylomakkeita ei löydy",
  publishedOn: "Julkaistu",
  role: {
    label: "Rooli: {{role}}",
  },
  selectSurvey: "Valitse kyselylomake",
  showSurveysOnServer: "Näytä palvelimen kyselylomakkeet",
  status: {
    notInArenaServer: "Ei Arena-palvelimella",
    notVisibleInMobile: "Ei näy Arena Mobile -sovelluksessa",
  },
  statusMessage: "Kyselyn tila on: {{status}}",
  tabs: {
    local: "Laitteella ({{total}})",
    remote: "Palvelimella",
    remoteWithTotal: "Palvelimella ({{total}})",
  },
  title: "Kyselylomakkeet",
  updateStatus: {
    error: "Virhe haettaessa kyselylomakkeen päivitystilaa",
    networkNotAvailable:
      "Kyselylomakkeen päivitystä ei voida tarkistaa: $t(networkNotAvailable)",
    notUpToDate: "Kyselylomakkeen päivitys saatavilla",
    upToDate: "Kyselylomake on ajan tasalla",
  },
  updateSurvey: "Päivitä kyselylomake",
  updateSurveyWithNewVersionConfirmMessage:
    'Kyselylomakkeella "{{surveyName}}" on uusi versio; päivitetäänkö se?',
  updateSurveyConfirmMessage:
    'Kyselylomake "{{surveyName}}" on jo tässä laitteessa; päivitetäänkö se?',
  userGroup: {
    fetching: "Haetaan käyttäjäryhmää...",
    label: "Käyttäjäryhmä: {{name}}",
    none: "Ei käyttäjäryhmää määritetty",
  },
};
