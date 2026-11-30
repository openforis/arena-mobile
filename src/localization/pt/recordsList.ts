export default {
  cloneRecords: {
    title: "Clonar",
    confirm: {
      message:
        "Clonar os {{recordsCount}} registos selecionados para o ciclo {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Apenas registos importados para o dispositivo ou modificados localmente podem ser clonados para o próximo ciclo",
    completeSuccessfully:
      "Registos clonados com sucesso para o ciclo {{cycle}}!",
  },
  confirmFetchRecordFromServer: "Obter registo do servidor?",
  continueLastRecord: {
    title: "Continuar o último registo",
    page: "Página: {{page}}",
  },
  continueEditing: {
    title: "Continuar a editar",
    confirm: {
      message: "Continuar a editar de onde parou?",
    },
  },
  dateModifiedRemotely: "Data de modificação remota",
  deleteRecordsConfirm: {
    title: "Excluir registos",
    message: "Excluir os registos selecionados?",
  },
  duplicateKey: {
    title: "Chave duplicada",
    message: "Já existe outro registo com a mesma chave ({{keyValues}}).",
  },
  exportRecords: {
    title: "Exportar",
  },
  fetchRecord: "Obter registo",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Não é possível obter registos: esta pesquisa não deve ser visível no Arena Mobile",
      recordsDownloadNotAllowed:
        "A obtenção de registos do servidor Arena não é permitida",
    },
  },
  filters: {
    toSend: "Por enviar ({{total}})",
    withErrors: "Com erros ({{total}})",
    modifiedToday: "Modificados hoje ({{total}})",
  },
  importRecordsFromFile: {
    title: "Importar",
    confirmMessage: "Importar registos do ficheiro selecionado\n{{fileName}}?",
    invalidFileType: "Tipo de ficheiro inválido (esperado .zip)",
    overwriteExistingRecords: "Subscrever registos existentes",
    selectFile: "Selecionar ficheiro",
  },
  importCompleteSuccessfully:
    "Importação de registos concluída com sucesso!\n- {{processedRecords}} registos processados\n- {{insertedRecords}} registos inseridos\n- {{updatedRecords}} registos atualizados",
  importFailed: "Falha na importação de registos: {{details}}",
  loadStatus: {
    title: "Carregado",
    C: "Completo",
    P: "Parcial (sem ficheiros)",
    S: "Apenas resumo",
  },
  noRecordsMatchingFilters:
    "Nenhum registo corresponde aos filtros selecionados",
  origin: {
    title: "Origem",
    L: "Local",
    R: "Remoto",
  },
  owner: "Proprietário",
  readOnly: "Somente leitura",
  readOnlyOfAnotherUserGroup:
    "Registro de outro grupo de usuários: pode ser visualizado ou clonado, mas não editado",
  readOnlyRole:
    "Sua função neste inventário permite visualizar os registros, mas não editá-los",
  recordHasErrorsOrWarningsTooltip: "O registo tem {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Todos os registos",
    local: "Registos no dispositivo",
  },
  revalidateRecords: {
    title: "Revalidar",
    allRecordsTitle: "Revalidar todos os registos",
    confirm: {
      message:
        "Recalcular a validação dos {{recordsCount}} registos selecionados? Utilize esta opção se um registo apresentar erros ou avisos que não consegue encontrar ao editá-lo.",
    },
    completeSuccessfully: "Registos revalidados com sucesso!",
  },
  sendData: {
    error: {
      generic: "Não é possível enviar dados para o servidor: {{details}}",
      surveyNotVisibleInMobile:
        "A pesquisa atual não deve ser visível no Arena Mobile",
      recordsUploadNotAllowed:
        "Não é permitido carregar registros para o servidor",
      recordsWithErrorsUploadNotAllowed:
        "Não é permitido carregar registros com erros de validação para o servidor",
    },
  },
  uploadState: {
    title: "Enviado",
    notUploaded: "Ainda não enviado",
    modifiedAfterUpload: "Modificado após o envio",
    uploaded: "Enviado para o servidor",
  },
};
