export default {
  authGroupName: {
    systemAdmin: "Administrateur système",
    surveyAdmin: "Administrateur de l'enquête",
    surveyEditor: "Éditeur de l'enquête",
    surveyManager: "Gestionnaire de l'enquête",
    surveyGuest: "Invité",
    dataEditor: "Éditeur de données",
    dataCleanser: "Nettoyeur de données",
    dataAnalyst: "Analyste de données",
  },
  confirmDeleteSurvey: {
    title: "Supprimer l'enquête",
    message: "Supprimer l'enquête sélectionnée?",
    message_other: "Supprimer les enquêtes sélectionnées?",
  },
  currentSurvey: "Enquête actuelle",
  description: "Description",
  errorFetchingLocalSurvey:
    "Erreur lors du chargement de l'enquête depuis le stockage interne",
  errorFetchingSurveys:
    "Erreur lors de la récupération des enquêtes depuis le serveur distant",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Manuel de terrain",
  importSurvey: "Importer l'enquête",
  importSurveyConfirmMessage: "Importer l'enquête «{{surveyName}}»?",
  loadStatus: {
    label: "État du chargement",
    notInDevice: "pas sur l'appareil",
    updated: "mise à jour",
    upToDate: "à jour",
  },
  loginToSeeSurveysOnServer:
    "Connectez-vous pour voir les enquêtes disponibles sur le serveur",
  manageSurveys: "Gérer les enquêtes",
  noAvailableSurveysFound: "Aucune enquête disponible trouvée",
  noSurveysInDevice: "Aucune enquête sur cet appareil",
  noSurveysMatchingYourSearch: "Aucune enquête ne correspond à votre recherche",
  publishedOn: "Publié le",
  role: {
    label: "Rôle : {{role}}",
  },
  selectSurvey: "Sélectionner une enquête",
  showSurveysOnServer: "Afficher les enquêtes du serveur",
  status: {
    notInArenaServer: "Pas sur le serveur Arena",
    notVisibleInMobile: "Non visible dans Arena Mobile",
  },
  statusMessage: "L'état du sondage est : {{status}}",
  tabs: {
    local: "Sur l'appareil ({{total}})",
    remote: "Sur le serveur",
    remoteWithTotal: "Sur le serveur ({{total}})",
  },
  title: "Enquêtes",
  updateStatus: {
    error:
      "Erreur lors de la récupération de l'état de mise à jour de l'enquête",
    networkNotAvailable:
      "Impossible de vérifier l'état de mise à jour de l'enquête: $t(networkNotAvailable)",
    notUpToDate: "Mise à jour de l'enquête disponible",
    upToDate: "Enquête à jour",
  },
  updateSurvey: "Mettre à jour l'enquête",
  updateSurveyWithNewVersionConfirmMessage:
    "L'enquête «{{surveyName}}» a une nouvelle version; la mettre à jour?",
  updateSurveyConfirmMessage:
    "L'enquête «{{surveyName}}» est déjà sur cet appareil; la mettre à jour?",
  userGroup: {
    fetching: "Récupération du groupe d'utilisateurs...",
    label: "Groupe d'utilisateurs : {{name}}",
    none: "Aucun groupe d'utilisateurs assigné",
  },
};
