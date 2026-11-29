export default {
  authGroupName: {
    systemAdmin: "Administrador del sistema",
    surveyAdmin: "Administrador de la encuesta",
    surveyEditor: "Editor de la encuesta",
    surveyManager: "Gestor de la encuesta",
    surveyGuest: "Invitado",
    dataEditor: "Editor de datos",
    dataCleanser: "Depurador de datos",
    dataAnalyst: "Analista de datos",
  },
  confirmDeleteSurvey: {
    title: "Eliminar encuesta",
    message: "¿Eliminar la encuesta seleccionada?",
    message_other: "¿Eliminar las encuestas seleccionadas?",
  },
  currentSurvey: "Encuesta actual",
  description: "Descripción",
  errorFetchingLocalSurvey:
    "Error al cargar la encuesta desde el almacenamiento interno",
  errorFetchingSurveys: "Error al obtener las encuestas del servidor remoto",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Manual de campo",
  importSurvey: "Importar encuesta",
  importSurveyConfirmMessage: '¿Importar la encuesta "{{surveyName}}"?',
  loadStatus: {
    label: "Estado de carga",
    notInDevice: "no en el dispositivo",
    updated: "actualizada",
    upToDate: "al día",
  },
  loginToSeeSurveysOnServer:
    "Inicie sesión para ver las encuestas disponibles en el servidor",
  manageSurveys: "Gestionar encuestas",
  noAvailableSurveysFound: "No se encontraron encuestas disponibles",
  noSurveysInDevice: "No hay encuestas en este dispositivo",
  noSurveysMatchingYourSearch: "Ninguna encuesta coincide con su búsqueda",
  publishedOn: "Publicado el",
  role: {
    label: "Rol: {{role}}",
  },
  selectSurvey: "Seleccionar una encuesta",
  showSurveysOnServer: "Mostrar encuestas del servidor",
  status: {
    notInArenaServer: "No está en el servidor de Arena",
    notVisibleInMobile: "No visible en Arena Mobile",
  },
  statusMessage: "El estado de la encuesta es: {{status}}",
  tabs: {
    local: "En el dispositivo ({{total}})",
    remote: "En el servidor",
    remoteWithTotal: "En el servidor ({{total}})",
  },
  title: "Encuestas",
  updateStatus: {
    error: "Error al recuperar el estado de actualización de la encuesta",
    networkNotAvailable:
      "No se puede verificar el estado de actualización de la encuesta: $t(networkNotAvailable)",
    notUpToDate: "Actualización de encuesta disponible",
    upToDate: "Encuesta al día",
  },
  updateSurvey: "Actualizar encuesta",
  updateSurveyWithNewVersionConfirmMessage:
    '¿La encuesta "{{surveyName}}" tiene una nueva versión; actualizarla?',
  updateSurveyConfirmMessage:
    '¿La encuesta "{{surveyName}}" ya está en este dispositivo; actualizarla?',
  userGroup: {
    fetching: "Obteniendo grupo de usuario...",
    label: "Grupo de usuario: {{name}}",
    none: "Ningún grupo de usuario asignado",
  },
};
