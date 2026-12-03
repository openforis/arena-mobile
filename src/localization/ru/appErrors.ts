export default {
  generic: "Непредвиденная ошибка: {{text}}",
  fileSharingNotAvailable: "Общий доступ к файлам недоступен",
  notEnoughDiskSpace:
    "Недостаточно свободного места на диске (требуется еще {{requiredSpace}})",
  dataImport: {
    importFromMobileNotAllawed: "Импорт данных из Arena Mobile не разрешён",
    invalidNodeInRecord:
      'Недопустимый узел в записи "{{recordUuid}}", узел "{{nodeUuid}}" с определением узла "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "В файле импорта не найдено записей или неверный формат файла",
    recordOwnedByAnotherUser:
      'Невозможно обновить запись "{{recordKeyValues}}", так как она принадлежит другому пользователю',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: "Атрибут или сущность «{{name}}» не найдены",
    invalidAttributeValuePropertyName:
      "Недопустимое свойство значения атрибута: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Недопустимое имя категории: {{name}}",
    invalidCategoryExtraProp:
      "Недопустимое дополнительное свойство категории: {{propName}}",
    invalidTaxonomyName: "Недопустимое имя таксономии: {{name}}",
    invalidTaxonomyExtraProp:
      "Недопустимое дополнительное свойство таксономии: {{propName}}",
    undefinedFunction: "Неопределённая функция: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      "Ошибка вычисления значения по умолчанию для «{{nodeDefName}}» ({{expressions}}): {{details}}",
    updateSelfAndDependentsFileNames:
      "Ошибка вычисления имени файла для «{{nodeDefName}}» ({{expressions}}): {{details}}",
  },
};
