export default {
  generic: "予期しないエラー：{{text}}",
  fileSharingNotAvailable: "ファイル共有は利用できません",
  notEnoughDiskSpace:
    "ディスクの空き容量が不足しています（さらに{{requiredSpace}}必要です）",
  dataImport: {
    importFromMobileNotAllawed:
      "Arena Mobileからのデータインポートは許可されていません",
    invalidNodeInRecord:
      "記録「{{recordUuid}}」内の無効なノード。ノード「{{nodeUuid}}」（ノード定義「{{nodeDefName}}」、uuid「{{nodeDefUuid}}」）: {{details}}",
    noRecordsFound:
      "インポートファイルに記録が見つからないか、ファイル形式が正しくありません",
    recordOwnedByAnotherUser:
      "記録「{{recordKeyValues}}」は他のユーザーが所有しているため更新できません",
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: "属性またはエンティティ「{{name}}」が見つかりません",
    invalidAttributeValuePropertyName:
      "無効な属性値プロパティ：{{attributeName}}.{{propName}}",
    invalidCategoryName: "無効なカテゴリ名：{{name}}",
    invalidCategoryExtraProp: "無効なカテゴリ追加プロパティ：{{propName}}",
    invalidTaxonomyName: "無効な分類体系名：{{name}}",
    invalidTaxonomyExtraProp: "無効な分類体系追加プロパティ：{{propName}}",
    undefinedFunction: "未定義の関数：{{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      "「{{nodeDefName}}」のデフォルト値の評価中にエラーが発生しました（{{expressions}}）：{{details}}",
    updateSelfAndDependentsFileNames:
      "「{{nodeDefName}}」のファイル名の評価中にエラーが発生しました（{{expressions}}）：{{details}}",
  },
};
