export default {
  cloneRecords: {
    title: "Clonar",
    confirm: {
      message:
        "¿Clonar los {{recordsCount}} registros seleccionados al ciclo {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Solo registros importados al dispositivo o modificados localmente pueden clonarse al siguiente ciclo",
    completeSuccessfully:
      "¡Registros clonados correctamente al ciclo {{cycle}}!",
  },
  confirmFetchRecordFromServer: "¿Obtener registro del servidor?",
  continueLastRecord: {
    title: "Continuar el último registro",
    page: "Página: {{page}}",
  },
  continueEditing: {
    title: "Continuar editando",
    confirm: {
      message: "¿Continuar editando donde lo dejó?",
    },
  },
  dateModifiedRemotely: "Fecha de modificación remota",
  deleteRecordsConfirm: {
    title: "Eliminar registros",
    message: "¿Eliminar los registros seleccionados?",
  },
  duplicateKey: {
    title: "Clave duplicada",
    message: "Ya existe otro registro con la misma clave ({{keyValues}}).",
  },
  exportRecords: {
    title: "Exportar",
  },
  fetchRecord: "Obtener registro",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "No se pueden obtener registros: esta encuesta no debería ser visible en Arena Mobile",
      recordsDownloadNotAllowed:
        "No se permite obtener registros desde el servidor de Arena",
    },
  },
  filters: {
    toSend: "Por enviar ({{total}})",
    withErrors: "Con errores ({{total}})",
    modifiedToday: "Modificados hoy ({{total}})",
  },
  importRecordsFromFile: {
    title: "Importar",
    confirmMessage:
      "¿Importar registros del archivo seleccionado\n{{fileName}}?",
    invalidFileType: "Tipo de archivo no válido (se esperaba .zip)",
    overwriteExistingRecords: "Sobrescribir registros existentes",
    selectFile: "Seleccionar archivo",
  },
  importCompleteSuccessfully:
    "¡Importación de registros completada correctamente!\n- {{processedRecords}} registros procesados\n- {{insertedRecords}} registros insertados\n- {{updatedRecords}} registros actualizados",
  importFailed: "Error en la importación de registros: {{details}}",
  loadStatus: {
    title: "Cargado",
    C: "Completo",
    P: "Parcial (sin archivos)",
    S: "Solo resumen",
  },
  noRecordsMatchingFilters:
    "Ningún registro coincide con los filtros seleccionados",
  origin: {
    title: "Origen",
    L: "Local",
    R: "Remoto",
  },
  owner: "Propietario",
  readOnly: "Solo lectura",
  readOnlyOfAnotherUserGroup:
    "Registro de otro grupo de usuarios: se puede ver o clonar, pero no editar",
  readOnlyRole:
    "Su rol en esta encuesta permite ver los registros, pero no editarlos",
  recordHasErrorsOrWarningsTooltip:
    "El registro tiene {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Todos los registros",
    local: "Registros en el dispositivo",
  },
  revalidateRecords: {
    title: "Revalidar",
    allRecordsTitle: "Revalidar todos los registros",
    confirm: {
      message:
        "¿Recalcular la validación de los {{recordsCount}} registros seleccionados? Use esto si un registro muestra errores o advertencias que no puede encontrar al editarlo.",
    },
    completeSuccessfully: "¡Registros revalidados correctamente!",
  },
  sendData: {
    error: {
      generic: "No se pueden enviar datos al servidor: {{details}}",
      surveyNotVisibleInMobile:
        "La encuesta actual no debería ser visible en Arena Mobile",
      recordsUploadNotAllowed: "No se permite subir registros al servidor",
      recordsWithErrorsUploadNotAllowed:
        "No se permite subir registros con errores de validación al servidor",
    },
  },
  uploadState: {
    title: "Enviado",
    notUploaded: "Aún no enviado",
    modifiedAfterUpload: "Modificado después del envío",
    uploaded: "Enviado al servidor",
  },
};
