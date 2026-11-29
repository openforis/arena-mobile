export default {
  authGroupName: {
    systemAdmin: "Системный администратор",
    surveyAdmin: "Администратор опроса",
    surveyEditor: "Редактор опроса",
    surveyManager: "Менеджер опроса",
    surveyGuest: "Гость",
    dataEditor: "Редактор данных",
    dataCleanser: "Специалист по очистке данных",
    dataAnalyst: "Аналитик данных",
  },
  confirmDeleteSurvey: {
    title: "Удалить опрос",
    message: "Удалить выбранный опрос?",
    message_other: "Удалить выбранные опросы?",
  },
  currentSurvey: "Текущий опрос",
  description: "Описание",
  errorFetchingLocalSurvey: "Ошибка загрузки опроса из внутреннего хранилища",
  errorFetchingSurveys: "Ошибка получения опросов с удаленного сервера",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Руководство опроса",
  importSurvey: "Загрузить опрос",
  importSurveyConfirmMessage: "Загрузить опрос «{{surveyName}}»?",
  loadStatus: {
    label: "Статус загрузки",
    notInDevice: "нет на устройстве",
    updated: "обновлен",
    upToDate: "актуален",
  },
  loginToSeeSurveysOnServer:
    "Войдите, чтобы увидеть опросы, доступные на сервере",
  manageSurveys: "Управление опросами",
  noAvailableSurveysFound: "Доступные опросы не найдены",
  noSurveysInDevice: "На этом устройстве нет опросов",
  noSurveysMatchingYourSearch: "По вашему поиску нет опросов",
  publishedOn: "Опубликовано",
  role: {
    label: "Роль: {{role}}",
  },
  selectSurvey: "Выберите опрос",
  showSurveysOnServer: "Показать опросы на сервере",
  status: {
    notInArenaServer: "Нет на сервере Arena",
    notVisibleInMobile: "Не видно в Arena Mobile",
  },
  statusMessage: "Статус опроса: {{status}}",
  tabs: {
    local: "На устройстве ({{total}})",
    remote: "На сервере",
    remoteWithTotal: "На сервере ({{total}})",
  },
  title: "Опросы",
  updateStatus: {
    error: "Ошибка получения статуса обновления опроса",
    networkNotAvailable:
      "Невозможно проверить статус обновления опроса: $t(networkNotAvailable)",
    notUpToDate: "Доступно обновление опроса",
    upToDate: "Опрос актуален",
  },
  updateSurvey: "Обновить опрос",
  updateSurveyWithNewVersionConfirmMessage:
    "Для опроса «{{surveyName}}» доступна новая версия; обновить?",
  updateSurveyConfirmMessage:
    "Опрос «{{surveyName}}» уже есть на этом устройстве; обновить?",
  userGroup: {
    fetching: "Получение группы пользователей...",
    label: "Группа пользователей: {{name}}",
    none: "Группа пользователей не назначена",
  },
};
