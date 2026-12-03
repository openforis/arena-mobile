export default {
  generic: "خطای غیرمنتظره: {{text}}",
  fileSharingNotAvailable: "اشتراک‌گذاری فایل در دسترس نیست",
  notEnoughDiskSpace:
    "فضای خالی دیسک کافی نیست (به {{requiredSpace}} فضای بیشتر نیاز است)",
  dataImport: {
    importFromMobileNotAllawed: "درون‌ریزی داده از Arena Mobile مجاز نیست",
    invalidNodeInRecord:
      'گره نامعتبر در رکورد "{{recordUuid}}"، گره "{{nodeUuid}}" با تعریف گره "{{nodeDefName}}" (شناسه "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "هیچ رکوردی در فایل درون‌ریزی یافت نشد یا فرمت فایل نادرست است",
    recordOwnedByAnotherUser:
      'رکورد "{{recordKeyValues}}" قابل به‌روزرسانی نیست زیرا متعلق به کاربر دیگری است',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: "ویژگی یا موجودیت «{{name}}» یافت نشد",
    invalidAttributeValuePropertyName:
      "ویژگی مقدار صفت نامعتبر است: {{attributeName}}.{{propName}}",
    invalidCategoryName: "نام دسته نامعتبر است: {{name}}",
    invalidCategoryExtraProp: "ویژگی اضافی دسته نامعتبر است: {{propName}}",
    invalidTaxonomyName: "نام طبقه‌بندی نامعتبر است: {{name}}",
    invalidTaxonomyExtraProp: "ویژگی اضافی طبقه‌بندی نامعتبر است: {{propName}}",
    undefinedFunction: "تابع تعریف‌نشده: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      "خطا در ارزیابی مقدار پیش‌فرض «{{nodeDefName}}» ({{expressions}}): {{details}}",
    updateSelfAndDependentsFileNames:
      "خطا در ارزیابی نام فایل «{{nodeDefName}}» ({{expressions}}): {{details}}",
  },
};
