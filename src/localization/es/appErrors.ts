export default {
  generic: "Error inesperado: {{text}}",
  fileSharingNotAvailable: "El uso compartido de archivos no está disponible",
  notEnoughDiskSpace:
    "No hay suficiente espacio libre en disco (se necesitan {{requiredSpace}} más)",
  dataImport: {
    importFromMobileNotAllawed:
      "Importación de datos desde Arena Mobile no permitida",
    invalidNodeInRecord:
      'Nodo no válido en el registro "{{recordUuid}}", nodo "{{nodeUuid}}" con definición de nodo "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "No se encontraron registros en el archivo de importación o el formato de archivo es incorrecto",
    recordOwnedByAnotherUser:
      'No se puede actualizar el registro "{{recordKeyValues}}" porque pertenece a otro usuario',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Atributo o entidad "{{name}}" no encontrado',
    invalidAttributeValuePropertyName:
      "Propiedad de valor de atributo no válida: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Nombre de categoría no válido: {{name}}",
    invalidCategoryExtraProp:
      "Propiedad extra de categoría no válida: {{propName}}",
    invalidTaxonomyName: "Nombre de taxonomía no válido: {{name}}",
    invalidTaxonomyExtraProp:
      "Propiedad extra de taxonomía no válida: {{propName}}",
    undefinedFunction: "Función no definida: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Error al evaluar el valor por defecto de "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Error al evaluar el nombre de archivo de "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
