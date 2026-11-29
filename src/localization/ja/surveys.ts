export default {
  authGroupName: {
    systemAdmin: "システム管理者",
    surveyAdmin: "調査管理者",
    surveyEditor: "調査編集者",
    surveyManager: "調査マネージャー",
    surveyGuest: "ゲスト",
    dataEditor: "データ編集者",
    dataCleanser: "データクレンザー",
    dataAnalyst: "データアナリスト",
  },
  confirmDeleteSurvey: {
    title: "調査を削除",
    message: "選択した調査を削除しますか？",
    message_other: "選択した調査を削除しますか？",
  },
  currentSurvey: "現在の調査",
  description: "説明",
  errorFetchingLocalSurvey: "内部ストレージからの調査の読み込みエラー",
  errorFetchingSurveys: "リモートサーバーからの調査の取得エラー",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys)：{{details}}",
  fieldManual: "フィールドマニュアル",
  importSurvey: "調査をインポート",
  importSurveyConfirmMessage: "調査「{{surveyName}}」をインポートしますか？",
  loadStatus: {
    label: "読み込み状態",
    notInDevice: "デバイスにありません",
    updated: "更新済み",
    upToDate: "最新",
  },
  loginToSeeSurveysOnServer:
    "ログインするとサーバーで利用可能な調査が表示されます",
  manageSurveys: "調査を管理",
  noAvailableSurveysFound: "利用可能な調査が見つかりません",
  noSurveysInDevice: "この端末に調査はありません",
  noSurveysMatchingYourSearch: "検索に一致する調査がありません",
  publishedOn: "公開日",
  role: {
    label: "役割：{{role}}",
  },
  selectSurvey: "調査を選択",
  showSurveysOnServer: "サーバーの調査を表示",
  status: {
    notInArenaServer: "Arenaサーバーにありません",
    notVisibleInMobile: "Arena Mobileに表示されません",
  },
  statusMessage: "調査の状態：{{status}}",
  tabs: {
    local: "端末内 ({{total}})",
    remote: "サーバー",
    remoteWithTotal: "サーバー ({{total}})",
  },
  title: "調査",
  updateStatus: {
    error: "調査の更新状態の取得エラー",
    networkNotAvailable:
      "調査の更新状態を確認できません：$t(networkNotAvailable)",
    notUpToDate: "調査の更新が利用可能",
    upToDate: "調査は最新です",
  },
  updateSurvey: "調査を更新",
  updateSurveyWithNewVersionConfirmMessage:
    "調査「{{surveyName}}」に新しいバージョンがあります。更新しますか？",
  updateSurveyConfirmMessage:
    "調査「{{surveyName}}」はすでにこのデバイスにあります。更新しますか？",
  userGroup: {
    fetching: "ユーザーグループを取得中...",
    label: "ユーザーグループ: {{name}}",
    none: "ユーザーグループが割り当てられていません",
  },
};
