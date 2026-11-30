export default {
  cloneRecords: {
    title: "複製",
    confirm: {
      message:
        "選択した{{recordsCount}}件の記録をサイクル{{cycle}}に複製しますか？",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "デバイスにインポートされた記録またはローカルで変更された記録のみ次のサイクルに複製できます",
    completeSuccessfully: "記録をサイクル{{cycle}}に複製しました！",
  },
  confirmFetchRecordFromServer: "サーバーから記録を取得しますか？",
  continueLastRecord: {
    title: "最後のレコードを続ける",
    page: "ページ: {{page}}",
  },
  continueEditing: {
    title: "編集を続ける",
    confirm: {
      message: "中断したところから編集を続けますか？",
    },
  },
  dateModifiedRemotely: "リモートで変更された日付",
  deleteRecordsConfirm: {
    title: "記録を削除",
    message: "選択した記録を削除しますか？",
  },
  duplicateKey: {
    title: "キーの重複",
    message: `同じキー（{{keyValues}}）を持つ別の記録がすでに存在します。`,
  },
  exportRecords: {
    title: "エクスポート",
  },
  fetchRecord: "記録を取得",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "記録を取得できません：この調査はArena Mobileに表示されるべきではありません",
      recordsDownloadNotAllowed:
        "Arenaサーバーからの記録の取得は許可されていません",
    },
  },
  filters: {
    toSend: "送信待ち ({{total}})",
    withErrors: "エラーあり ({{total}})",
    modifiedToday: "今日変更 ({{total}})",
  },
  importRecordsFromFile: {
    title: "インポート",
    confirmMessage: `選択したファイルから記録をインポートしますか？
{{fileName}}`,
    invalidFileType: "無効なファイルタイプです（.zipが必要）",
    overwriteExistingRecords: "既存の記録を上書き",
    selectFile: "ファイルを選択",
  },
  importCompleteSuccessfully: `記録のインポートが完了しました！
- {{processedRecords}}件の記録を処理
- {{insertedRecords}}件の記録を挿入
- {{updatedRecords}}件の記録を更新`,
  importFailed: "記録のインポートに失敗しました：{{details}}",
  loadStatus: {
    title: "読み込み状態",
    C: "完全",
    P: "一部（ファイルなし）",
    S: "要約のみ",
  },
  noRecordsMatchingFilters: "選択したフィルターに一致するレコードはありません",
  origin: { title: "保存元", L: "ローカル", R: "リモート" },
  owner: "所有者",
  readOnly: "読み取り専用",
  readOnlyOfAnotherUserGroup:
    "別のユーザーグループのレコード：閲覧または複製はできますが、編集はできません",
  readOnlyRole:
    "この調査でのあなたの役割では、レコードの閲覧はできますが、編集はできません",
  recordHasErrorsOrWarningsTooltip:
    "記録に{{count}}件の{{itemsTypeText}}があります",
  recordType: {
    all: "すべての記録",
    local: "デバイス内の記録",
  },
  revalidateRecords: {
    title: "再検証",
    allRecordsTitle: "すべての記録を再検証",
    confirm: {
      message:
        "選択した{{recordsCount}}件の記録の検証を再計算しますか？編集時に見つからないエラーや警告が記録に表示されている場合に使用してください。",
    },
    completeSuccessfully: "記録の再検証が完了しました！",
  },
  sendData: {
    error: {
      generic: "サーバーにデータを送信できません：{{details}}",
      surveyNotVisibleInMobile:
        "現在の調査はArena Mobileに表示されるべきではありません",
      recordsUploadNotAllowed:
        "サーバーへの記録のアップロードは許可されていません",
      recordsWithErrorsUploadNotAllowed: `検証エラーのある記録のアップロードは許可されていません`,
    },
  },
  uploadState: {
    title: "送信済み",
    notUploaded: "未送信",
    modifiedAfterUpload: "送信後に変更",
    uploaded: "サーバーに送信済み",
  },
};
