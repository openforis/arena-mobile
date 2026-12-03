export default {
  generic: "Unexpected error: {{text}}",
  fileSharingNotAvailable: "File sharing is not available",
  notEnoughDiskSpace:
    "Not enough free disk space ({{requiredSpace}} more is required)",
  dataImport: {
    importFromMobileNotAllawed: "Data import from Arena Mobile not allowed",
    invalidNodeInRecord:
      'Invalid node in record "{{recordUuid}}", node "{{nodeUuid}}" with node definition "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound: "No records found in the import file or wrong file format",
    recordOwnedByAnotherUser:
      'Cannot update record "{{recordKeyValues}}" as it is owned by another user',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Attribute or entity "{{name}}" not found',
    invalidAttributeValuePropertyName:
      "Invalid attribute value property: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Invalid category name: {{name}}",
    invalidCategoryExtraProp: "Invalid category extra property: {{propName}}",
    invalidTaxonomyName: "Invalid taxonomy name: {{name}}",
    invalidTaxonomyExtraProp: "Invalid taxonomy extra property: {{propName}}",
    undefinedFunction: "Undefined function: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Error evaluating the default value of "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Error evaluating the file name of "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
