export default {
  generic: "ያልተጠበቀ ስህተት: {{text}}",
  fileSharingNotAvailable: "የፋይል ማጋራት አይገኝም",
  notEnoughDiskSpace: "በቂ ነፃ የዲስክ ቦታ የለም (ተጨማሪ {{requiredSpace}} ያስፈልጋል)",
  dataImport: {
    importFromMobileNotAllawed: "ከArena Mobile የውሂብ ማስመጣት አይፈቀድም",
    invalidNodeInRecord:
      'መዝገብ "{{recordUuid}}" ውስጥ ልክ ያልሆነ አንጓ፣ አንጓ "{{nodeUuid}}" ከአንጓ ትርጉም "{{nodeDefName}}" (uuid "{{nodeDefUuid}}") ጋር፦ {{details}}',
    noRecordsFound: "በማስመጫ ፋይሉ ውስጥ መዝገቦች አልተገኙም ወይም የፋይል ቅርጸት ትክክል አይደለም",
    recordOwnedByAnotherUser:
      'መዝገብ "{{recordKeyValues}}" ማዘመን አይቻልም፤ በሌላ ተጠቃሚ የተያዘ ነው',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'ባህሪ ወይም አካል "{{name}}" አልተገኘም',
    invalidAttributeValuePropertyName:
      "ልክ ያልሆነ የባህሪ እሴት ንብረት: {{attributeName}}.{{propName}}",
    invalidCategoryName: "ልክ ያልሆነ የምድብ ስም: {{name}}",
    invalidCategoryExtraProp: "ልክ ያልሆነ የምድብ ተጨማሪ ንብረት: {{propName}}",
    invalidTaxonomyName: "ልክ ያልሆነ የታክሶኖሚ ስም: {{name}}",
    invalidTaxonomyExtraProp: "ልክ ያልሆነ የታክሶኖሚ ተጨማሪ ንብረት: {{propName}}",
    undefinedFunction: "ያልተገለጸ ተግባር: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'የ"{{nodeDefName}}" ነባሪ እሴት በመገምገም ላይ ስህተት ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'የ"{{nodeDefName}}" የፋይል ስም በመገምገም ላይ ስህተት ({{expressions}}): {{details}}',
  },
};
