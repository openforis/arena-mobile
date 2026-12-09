import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "このレコードは別のユーザーグループに属しているため、閲覧のみ可能です。編集するには複製してください",
  autoSync: {
    checkbox: "自動同期",
    synced: "{{count}}件のレコードを自動同期しました",
    synced_other: "{{count}}件のレコードを自動同期しました",
    statusLabel: "同期状態:",
    statusTitle: "同期状態",
    syncInProgressToast:
      "自動同期を実行中です。手動でデータを送信する前に完了をお待ちください。",
    batteryDataWarning:
      "Wi-Fi以外の接続ではバッテリーとデータ使用量が増える場合があります",
    syncNow: "今すぐ同期",
    recordSyncInProgress:
      "このレコードはサーバーと同期中です。しばらくお待ちください",
    status: {
      syncedTooltip: "すべてのレコードがサーバーと同期しています",
      pendingTooltip: "同期が必要なレコードがあります。自動的に送信されます",
      errorTooltip:
        "同期エラーのあるレコードがあり、対応が必要です。「データを送信」を開いて解決してください",
      needsManualFixTooltip:
        "修正するまで同期できないレコードがあります(例:キー値の未入力、統合が許可されていない場合にサーバー上の既存レコードと同じキー、または入力ステップではなくなった)。レコード一覧で同期状態を確認してください",
      mergeWithSameKeysNotAllowedNote:
        "一部の記録はサーバー上の既存の記録と同じキーを持っており、この調査ではそれらの統合は許可されていません。別の記録である場合はキー値を変更してください。同じ記録である場合は調査の管理者に連絡してください。",
      syncingTooltip: "レコードを同期しています...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "同期状態はまだ確認されていません。「状態を確認」で確認してください",
      offlineTooltip:
        "インターネット接続がありません。オンラインに戻ると自動同期が再開します",
      authErrorTooltip:
        "サーバーとのセッションの有効期限が切れました。自動同期を再開するには再度ログインしてください",
      checkErrorTooltip:
        "サーバーエラーのため同期状態を確認できませんでした。再試行してください",
      noCandidatesMessage: "現在送信するものはありません",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "ノードは適用されなくなります",
    message: `以下のノードは適用されなくなります：  
  
{{attributeNames}}  
  
それらの値は削除されます。  
続行しますか？`,
  },
  confirmGoToListOfRecords: `記録一覧に移動しますか？

（すべての変更はすでに保存されています）`,
  checkStatus: "状態を確認",
  closestSamplingPoint: {
    findClosestSamplingPoint: "最寄りの抽出地点を探す",
    findingClosestSamplingPoint: "最寄りの抽出地点を探しています",
    minDistanceItemFound: "距離{{minDistance}}mの地点に項目が見つかりました",
    minDistanceItemFound_other:
      "距離{{minDistance}}mの地点に項目が見つかりました",
    useSelectedItem: "選択した項目を使用",
  },
  confirmDeleteSelectedItems: {
    message: "選択した項目を削除しますか？",
  },
  confirmDeleteValue: {
    message: "この値を削除しますか？",
  },
  confirmOverwriteValue: {
    message: "既存の値を上書きしますか？",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message: `続行すると、{{entityDefs}} のデータが再作成され、既存の入力内容はすべて消去されます。

項目の更新を続けますか？`,
    title: "項目の構成を更新",
  },
  createRecordError: "新しいレコードの作成中にエラーが発生しました: {{error}}",
  userGroupNotReady: {
    title: "ユーザー情報の準備ができていません",
    message: `ユーザーグループの情報がまだサーバーから取得されていません。このアンケートには、ユーザーグループに基づいて事前入力される属性があるため、今すぐ記録を作成すると、それらが空欄または不正確になる可能性があります。

サーバーから再度取得しますか？`,
    fetchAgain: "再取得",
    stillNotReady:
      "サーバーからユーザーグループの情報を取得できませんでした。記録は作成されませんでした。",
  },
  updateAttributeError: "値の更新中にエラーが発生しました: {{error}}",
  cycle: "サイクル",
  cycleForNewRecords: "新規記録のサイクル：",
  dataExport: {
    confirm: {
      title: "データエクスポートの確認",
      message: `エクスポートする記録：
{{recordsCountSummary}}`,
      selectOptions: `エクスポートのオプションを選択：`,
    },

    error: "データのエクスポートエラー。詳細：{{details}}",
    exportedSuccessfullyButFilesMissing: `データは正常にエクスポートされましたが、{{missingFiles}}件のファイル/画像が見つからないか壊れています。
記録とサーバー上の記録を確認してください`,
    exportingData: "データをエクスポート中...",
    uploadBatch: "{{batchCount}}件中{{batch}}件目",
    exportToCsv: "CSVにエクスポート",
    mergeConflictingRecords: "競合する記録を統合",
    mergeWithSameKeysNotAllowed:
      "この調査では同じキーを持つ記録の統合は許可されていないため、キーが競合する記録は送信されません。別の記録である場合はキー値を変更してください。同じ記録である場合は調査の管理者に連絡してください。",
    mergeSameRecordConflictConfirm: {
      title: "両方のデバイスで編集された記録を統合",
      message: `{{count}}件の記録は、このデバイスが最後に同期した後、サーバー上でも変更されています。

統合すると、あなたの変更内容とサーバーの変更内容が結合されます。各項目については最後に編集された値が保持され、いずれかのデバイスで追加された新しいセクションも保持されます。

この操作は事前にプレビューできません。スワイプして確定し、続行してください。`,
    },
    noRecordsInDeviceToExport: "エクスポートする記録がデバイスにありません",
    onlyNewOrUpdatedRecords: "新規または更新された記録のみエクスポート",
    recordsMergedMessage: `次の記録は、サーバー上に既に存在するより新しいバージョンと統合されました。
{{recordsList}}

統合後のバージョンは自動的に取得されています。`,
    onlyRecordsInRemoteServerCanBeImported:
      "リモートサーバーにある記録またはリモートで更新された記録のみインポートできます",
    option: {
      [FlatDataExportOption.addCycle]: "サイクルを追加",
      [FlatDataExportOption.includeAncestorAttributes]: "上位階層の属性",
      [FlatDataExportOption.includeCategoryItemsLabels]: "カテゴリ項目のラベル",
      [FlatDataExportOption.includeFiles]: "ファイル属性",
      [FlatDataExportOption.includeTaxonScientificName]: "分類群の学名",
    },
    selectTarget: "エクスポート先を選択",
    selectTargetMessage: `エクスポート先を選択：`,
    shareExportedFile: "エクスポートしたファイルを共有",
    target: {
      remote: "リモートサーバー",
      local: "ローカルフォルダ（ダウンロード）",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "欠損ファイルなしでエクスポート",
      title: "ファイルが見つかりません",
      message: `次の記録には欠損ファイルがあり、それらなしでエクスポートされます：\n{{recordsList}}\n\n続行しますか？`,
    },
    title: "データをエクスポート",
  },
  editNodeDef: "{{nodeDef}}を編集",
  viewNodeDef: "{{nodeDef}}を表示",
  errorFetchingRecordsSyncStatus: `サーバーからの記録取得エラー。

接続設定を確認してください。

詳細：{{details}}`,
  errorGeneratingRecordsExportFile:
    "記録エクスポートファイルの生成エラー：{{details}}",
  errorLoadingRecords: "記録の読み込みエラー：{{details}}",
  exportNewOrUpdatedRecords: "新規または更新された記録をエクスポート",
  formLanguage: "調査票の言語：",
  node: {
    cannotAddMoreItems: {
      maxCountReached: `これ以上項目を追加できません：
最大数に達しました`,
    },
    cannotDeleteNode: {
      noNodeFound: "項目を削除できません：項目が見つかりません",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "値を更新できません：項目が見つかりません",
    },
  },
  entityListColumns: {
    button: "列",
    hideAll: "すべて非表示",
    keys: "キー属性",
    other: "その他の属性",
    reset: "デフォルト",
    showAll: "すべて表示",
    summary: "サマリー属性",
    title: "表示する列",
  },
  noEntitiesDefined: "項目が定義されていません",
  goToDataEntry: "データ入力に移動",
  goToListOfRecords: "記録一覧に移動",
  gpsLockingEnabledWarning: "警告：GPSロックが有効です！",
  listOfRecords: "記録",
  localBackup: "ローカルバックアップ",
  newRecord: "新規レコード",
  newRecordShort: "新規",
  noRecordsFound: "記録が見つかりません",
  options: "オプション",
  recordEditor: "記録エディタ",
  recordCompletion: {
    shortDescription: "{{percent}}%完了",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "前のサイクルの値を表示",
      message: "前のサイクルを選択：",
      cycleItem: "サイクル{{cycleLabel}}",
    },
    foundMessage: "前のサイクルの記録が見つかりました！",
    notFoundMessage:
      "サイクル{{cycle}}にキー{{keyValues}}の記録が見つかりません",
    confirmFetchRecordInCycle: `サイクル{{cycle}}のキー{{keyValues}}の記録が完全には読み込まれていません。
サーバーからダウンロードしますか？`,
    confirmSyncRecordsSummaryAndTryAgain: `$t(dataEntry:recordInPreviousCycle.notFoundMessage)。
サーバーから記録一覧を取得して再試行しますか？`,
    fetchError: "前のサイクルの記録の取得エラー：{{details}}",
    multipleRecordsFound:
      "サイクル{{cycle}}にキー{{keyValues}}の複数の記録が見つかりました",
    valuePanelHeader: "サイクル{{prevCycle}}の値",
  },
  recordStatus: {
    new: "新規",
    updated: "更新済み",
    conflicting: "重複",
    conflictingModifiedRemotely: "デバイスとサーバーの両方で変更済み",
    withValidationErrors: "検証エラーあり",
  },
  sendData: "データを送信",
  showOnlyLocalRecords: "ローカル記録のみ表示",
  syncedOn: "同期日時",
  syncStatusHeader: "状態",
  syncStatus: {
    conflictingKeys: "同じキーの記録がすでに存在します",
    deviceDateBehindServer:
      "未アップロード：デバイスの日付がサーバーより遅れています（正しい日付と時刻を設定してから、記録を再度編集してください）",
    keysNotSpecified: `キーが指定されていません`,
    new: "新規（まだアップロードされていません）",
    notModified: "変更なし（アップロードする変更がありません）",
    modifiedLocally: "ローカルで変更済み",
    modifiedLocallyAndRemotely:
      "ローカルとリモートサーバーの両方で変更済み(競合)",
    modifiedRemotely: "リモートサーバーで変更済み",
    notInEntryStepAnymore:
      "入力段階ではなくなりました（修正または分析ステップ）",
  },
  processingData: {
    title: "データを処理中",
  },
  uploadingData: {
    title: "データをアップロード中",
    size: "ファイルサイズ: {{size}}",
    speed: "アップロード速度: {{speed}}/s",
    eta: "推定残り時間: {{eta}}",
  },
  validationReport: {
    title: "検証レポート",
    noErrorsFound: "エラーは見つかりませんでした！",
  },

  viewModeLabel: "表示モード",
  viewMode: {
    form: "フォーム",
    oneNode: "1項目ずつ",
  },

  code: {
    selectItem: "項目を選択",
    selectItem_other: "項目を選択",
  },
  coordinate: {
    longPressMarkerToMove: "マーカーを長押しして移動します",
    saveNewPosition: "新しい位置を保存",
    accuracy: "精度 (m)",
    altitude: "高度 (m)",
    altitudeAccuracy: "高度の精度 (m)",
    angleToTargetLocation: "目標への角度",
    confirmConvertCoordinate:
      "座標をSRS {{srsFrom}}からSRS {{srsTo}}に変換しますか？",
    connectingToSource: "{{label}} に接続中...",
    convert: "変換",
    currentLocation: "現在地",
    distance: "距離 (m)",
    externalGpsGenericLabel: "外部GPSデバイス",
    getLocation: "位置を取得",
    heading: "方位 (度)",
    map: {
      attributeViewerTitle: "「{{attributeLabel}}」の位置",
      chooserTitle: "地図で表示",
      inApp: "Arena Mobile",
      inAppDescription: "ダウンロード済みの地図でオフラインでも利用可能",
      inAppDescriptionRelocatable:
        "ダウンロード済みの地図でオフラインでも利用可能。\n位置を移動できます",
      otherApp: "その他のアプリ…",
      otherAppDescription: "位置を表示できるインストール済みのアプリから選択",
      show: "表示",
      targetViewerTitle: "「{{attributeLabel}}」の目標位置",
      viewerTitle: "位置",
    },
    headingOffset: "方位ずれ",
    headingSource: "方位ソース",
    headingSourceMagnetometer: "センサー",
    headingSourceLocation: "GPS",
    keepXAndY: "XとYを保持",
    locationCannotBeConvertedToSrs: "GPS位置を座標系 {{srs}} に変換できません",
    locationHeadingNotAvailable: "GPS方位が利用できません！",
    magnetometerNotAvailable: "方位センサーが利用できません！",
    navigateToTarget: "目標に向かってナビゲート",
    srs: "$t(common:srs)",
    targetLocation: "目標位置",
    useCurrentLocation: "現在地を使用",
    usingInternalFallback: "内部GPSを使用中（{{label}} は利用できません）",
    usingSource: "{{label}} を使用中",
    x: "X",
    y: "Y",
    viewModeCompass: "コンパス",
    viewModeRadar: "レーダー",
    locationNavigatorInfo: {
      title: "位置ナビゲーター",
      description:
        "デバイスのGPSとセンサーを使って目標座標まで案内します。現在地に対する目標地点の位置を表示し、現地でそこまでナビゲートできます。",
      viewModesTitle: "表示モード",
      compassTitle: "コンパス",
      compassDesc:
        "北に合わせて回転するコンパスローズを表示します。矢印が目標の方向を指します。目標にごく近づくと（近接モード）、矢印は精度円上の点に置き換わり、目標の相対位置を示します。",
      radarTitle: "レーダー",
      radarDesc:
        "現在地を中心に固定した上から見たレーダー表示です。目標の点がリアルタイムで周囲を移動し、実際の方向と距離を示します。",
      headingSourcesTitle: "方位ソース",
      sensorTitle: "センサー（磁力計）",
      sensorDesc:
        "デバイス内蔵の磁力計（コンパスチップ）を使用します。立ち止まっていても機能しますが、近くの金属物や磁気の干渉の影響を受けることがあります。",
      gpsTitle: "GPS",
      gpsDesc:
        "GPSでの移動から方位を算出します。開けた場所ではより正確ですが、歩いている必要があり、すべてのデバイスで利用できるとは限りません。",
    },
  },
  geo: {
    drawPolygon: "多角形を描く",
    editPolygon: "多角形を編集",
    selectPolygonInstruction: "多角形をタップして選択",
    selectPointInstructions: `- 点をタップして選択します。  
- 中間点をタップすると新しい点を追加できます。`,
    editPolygonInstructions:
      "選択した点を長押ししてドラッグすると移動できます。",
    tapToAddPoints: `地図をタップして点を追加します。  
完了したら '$t(common:stop)' を押してください。`,
    deleteSelectedPoint: "選択した点を削除",
    addCurrentLocationPoint: "現在地を追加",
    addCurrentLocationPointInstructions:
      "現在地を多角形に追加するには '$t(dataEntry:geo.addCurrentLocationPoint)' を押してください",
  },
  positionTracking: {
    title: "位置トラッキング",
    start: "トラッキングを開始",
    resume: "再開",
    restart: "最初からやり直す",
    restartConfirm: {
      title: "記録したトラックを削除しますか？",
      message:
        "この属性にこれまでに記録されたすべてのポイントが削除され、トラッキングが最初からやり直されます。この操作は元に戻せません。",
    },
    delete: "トラックを削除",
    deleteConfirm: {
      title: "記録したトラックを削除しますか？",
      message:
        "この属性に記録されたすべてのポイントが削除され、属性は空になります。この操作は元に戻せません。",
    },
    stop: "停止",
    showTrack: "トラックを表示",
    retry: "再試行",
    status: {
      idle: "トラッキングしていません",
      stopped: "トラッキング停止",
      starting: "トラッキングを開始しています…",
      tracking: "トラッキング中",
      paused: "トラッキング一時停止中",
    },
    waitingForFix: "GPSを待機中…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} ポイント",
    trackSummary: "{{length}} · {{pointsCount}} ポイント · {{duration}}",
    attributeNotEditable: "この属性の値は位置トラッキングによって記録されます",
    stopConfirm:
      "トラッキングを停止しますか？記録したトラックは属性に保存され、後で続けることができます。",
    stopCurrentConfirm:
      "別の属性がトラッキング中です。そのトラッキングを停止して、この属性のトラッキングを開始しますか？",
    interrupted:
      "位置トラッキングが中断されました。記録したトラックは保存されています。続けるにはトラッキングを再開してください。",
    error: {
      generic: "位置トラッキングを開始できません",
      permissionDenied:
        "位置をトラッキングできません：位置情報へのアクセスが許可されていません",
      locationServicesOff:
        "位置をトラッキングできません：位置情報サービスがオフになっています",
      notSaved: "トラックをまだ属性に保存できませんでした。後で保存されます",
    },
  },
  itemImages: {
    viewerTitle: "画像",
    credit: "クレジット: {{credit}}",
    pictureTypes: {
      wholePlant: "樹木 / 植物全体",
      leaf: "葉",
      bark: "樹皮",
      flower: "花",
      fruit: "果実",
      seed: "種子",
      general: "全般",
      detail: "詳細",
      other: "その他",
    },
  },
  taxon: {
    search: "分類群を検索",
    taxonNotSelected: "--- 分類群が選択されていません ---",
  },
  fileAttribute: {
    selectAudio: "音声を選択",
    selectFile: "ファイルを選択",
    selectPicture: "写真を選択",
    selectVideo: "動画を選択",
    deleteConfirmMessage: "既存のファイルを削除しますか？",
    fileMissing: "ローカルストレージにファイルが見つかりません",
    fileSelectError: "ファイル選択時にエラーが発生しました: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "音声録音の開始エラー：{{error}}",
      pausingRecording: "音声録音の一時停止エラー：{{error}}",
      resumingRecording: "音声録音の再開エラー：{{error}}",
      savingRecording: "音声録音の保存エラー",
      stoppingRecording: "音声録音の停止エラー：{{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "画像プレビュー",
    pictureResizedToSize: `画像を{{size}}にリサイズしました。
最大サイズ：{{maxSizeMB}}MB。
設定を確認するか、調査管理者にこの制限の変更を依頼してください。`,
    resolution: "解像度",
    rotate: "回転",
    cameraOpenError: "カメラを開く際にエラーが発生しました: {{error}}",
    rotationError: "画像の回転エラー：{{error}}",
  },
  location: {
    label: "位置",
    gettingCurrentLocation: "現在地を取得中",
    usingCurrentLocation: "現在地を使用中",
  },
  unlock: {
    label: "ロック解除",
    confirmMessage: "記録の編集がロックされています。ロックを解除しますか？",
    confirmTitle: "編集がロックされています",
  },
};
