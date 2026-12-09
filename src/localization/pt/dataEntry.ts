import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "Este registro pertence a outro grupo de usuários: só pode ser visualizado. Clone-o para editá-lo",
  autoSync: {
    checkbox: "Sincronização automática",
    synced: "{{count}} registro sincronizado automaticamente",
    synced_other: "{{count}} registros sincronizados automaticamente",
    statusLabel: "Status de sincronização:",
    statusTitle: "Status de sincronização",
    syncInProgressToast:
      "A sincronização automática está em andamento. Aguarde a conclusão antes de enviar dados manualmente.",
    batteryDataWarning:
      "Pode aumentar o consumo de bateria e dados fora do Wi-Fi",
    syncNow: "Sincronizar agora",
    recordSyncInProgress:
      "Este registro está sendo sincronizado com o servidor. Aguarde um momento",
    status: {
      syncedTooltip: "Todos os registros estão sincronizados com o servidor",
      pendingTooltip:
        "Alguns registros ainda precisam ser sincronizados. Eles serão enviados automaticamente",
      errorTooltip:
        "Alguns registros têm erros de sincronização e precisam da sua atenção. Abra 'Enviar dados' para resolvê-los",
      needsManualFixTooltip:
        "Alguns registros não podem ser sincronizados até que você os corrija (ex.: valores-chave ausentes, mesmas chaves de um registro já existente no servidor quando a união não é permitida, ou não mais na etapa de entrada). Verifique o estado de sincronização na lista de registros",
      mergeWithSameKeysNotAllowedNote:
        "Alguns registos têm a(s) mesma(s) chave(s) de um registo já existente no servidor, e não é permitido uni-los neste inquérito. Se forem registos diferentes, altere os seus valores-chave; se forem o mesmo registo, contacte o administrador do inquérito.",
      syncingTooltip: "Sincronizando registros...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "Status de sincronização ainda não verificado. Use 'Verificar sincronização' para verificar",
      offlineTooltip:
        "Sem conexão com a internet. A sincronização automática será retomada ao voltar a ficar online",
      authErrorTooltip:
        "Sua sessão com o servidor expirou. Faça login novamente para retomar a sincronização automática",
      checkErrorTooltip:
        "Não foi possível verificar o status de sincronização devido a um erro do servidor. Tente novamente",
      noCandidatesMessage: "Nada para enviar no momento",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "Os nós deixarão de se aplicar",
    message: `Os seguintes nós deixarão de se aplicar:  
  
{{attributeNames}}  
  
Os seus valores serão eliminados.  
Continuar?`,
  },
  confirmGoToListOfRecords:
    "Ir para a lista de registos?\n\n(todas as alterações já foram gravadas)",
  checkStatus: "Verificar sincronização",
  closestSamplingPoint: {
    findClosestSamplingPoint: "Encontrar ponto de amostragem mais próximo",
    findingClosestSamplingPoint: "A encontrar ponto de amostragem mais próximo",
    minDistanceItemFound:
      "Item encontrado a uma distância de {{minDistance}} m",
    minDistanceItemFound_other:
      "Itens encontrados a uma distância de {{minDistance}} m",
    useSelectedItem: "Usar item selecionado",
  },
  confirmDeleteSelectedItems: {
    message: "Excluir os itens selecionados?",
  },
  confirmDeleteValue: {
    message: "Excluir este valor?",
  },
  confirmOverwriteValue: {
    message: "Subscrever valor existente?",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message:
      "Se continuar, algumas entidades enumeradas dependentes ({{entityDefs}}) serão reenumeradas, eliminando os valores existentes inseridos nelas (se houver).\n\nAtualizar as entidades enumeradas?",
    title: "Atualizar entidades enumeradas",
  },
  createRecordError: "Erro ao criar novo registro: {{error}}",
  userGroupNotReady: {
    title: "Informações do usuário não prontas",
    message: `As informações do seu grupo de usuário ainda não foram obtidas do servidor. Este inquérito tem atributos que são preenchidos previamente com base no seu grupo de usuário, portanto, criar o registro agora pode deixá-los vazios ou incorretos.

Deseja obtê-las novamente do servidor?`,
    fetchAgain: "Obter novamente",
    stillNotReady:
      "Não foi possível obter as informações do seu grupo de usuário do servidor. Registro não criado.",
  },
  updateAttributeError: "Erro ao atualizar o valor: {{error}}",
  cycle: "Ciclo",
  cycleForNewRecords: "Ciclo para novos registos:",
  options: "Opções",
  editNodeDef: "Editar {{nodeDef}}",
  viewNodeDef: "Ver {{nodeDef}}",
  errorFetchingRecordsSyncStatus:
    "Erro ao obter registos do servidor.\n\nVerificar definições de ligação.\n\nDetalhes: {{details}}",
  errorGeneratingRecordsExportFile:
    "Erro ao gerar ficheiro de exportação de registos: {{details}}",
  errorLoadingRecords: "Erro ao carregar registros: {{details}}",
  exportNewOrUpdatedRecords: "Exportar registos novos ou atualizados",
  formLanguage: "Idioma do formulário:",
  entityListColumns: {
    button: "Colunas",
    hideAll: "Ocultar todas",
    keys: "Atributos-chave",
    other: "Outros atributos",
    reset: "Padrão",
    showAll: "Mostrar todas",
    summary: "Atributos de resumo",
    title: "Colunas visíveis",
  },
  noEntitiesDefined: "Nenhuma entidade definida",
  goToDataEntry: "Ir para a introdução de dados",
  goToListOfRecords: "Ir para a lista de registos",
  gpsLockingEnabledWarning: "Aviso: Bloqueio de GPS ativado!",
  listOfRecords: "Registos",
  localBackup: "Cópia de segurança local",
  newRecord: "Novo registro",
  newRecordShort: "Novo",
  node: {
    cannotAddMoreItems: {
      maxCountReached:
        "Não é possível adicionar mais itens: limite máximo atingido",
    },
    cannotDeleteNode: {
      noNodeFound: "Não é possível excluir o nó: nenhum nó encontrado",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "Não é possível atualizar o valor: nenhum nó encontrado",
    },
  },
  noRecordsFound: "Nenhum registo encontrado",
  recordEditor: "Editor de registos",
  recordCompletion: {
    shortDescription: "{{percent}}% concluído",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "Mostrar valores do ciclo anterior",
      message: "Selecionar ciclo anterior:",
      cycleItem: "Ciclo {{cycleLabel}}",
    },
    foundMessage: "Registo encontrado no ciclo anterior!",
    notFoundMessage:
      "Registo no ciclo {{cycle}} com as chaves {{keyValues}} não encontrado",
    confirmFetchRecordInCycle:
      "Registo no ciclo {{cycle}} com as chaves {{keyValues}} não totalmente carregado; descarregá-lo do servidor?",
    confirmSyncRecordsSummaryAndTryAgain:
      "$t(dataEntry:recordInPreviousCycle.notFoundMessage): obter a lista de registos do servidor e tentar novamente?",
    fetchError: "Erro ao obter registo no ciclo anterior: {{details}}",
    multipleRecordsFound:
      "Vários registos com as chaves {{keyValues}} encontrados no ciclo {{cycle}}",
    valuePanelHeader: "Valor no ciclo {{prevCycle}}",
  },
  recordStatus: {
    new: "novo",
    updated: "atualizado",
    conflicting: "conflitante",
    conflictingModifiedRemotely: "modificado no dispositivo e no servidor",
    withValidationErrors: "com erros de validação",
  },
  sendData: "Enviar dados",
  showOnlyLocalRecords: "Mostrar apenas registos locais",
  syncedOn: "Sincronizado em",
  syncStatusHeader: "Estado",
  syncStatus: {
    conflictingKeys: "Já existe um registo com a(s) mesma(s) chave(s)",
    deviceDateBehindServer:
      "Não enviado: a data do dispositivo está atrasada em relação ao servidor (acerte a data e a hora e depois edite novamente o registo)",
    keysNotSpecified: "Chave(s) não especificada(s)",
    new: "Novo (ainda não carregado)",
    notModified: "Não modificado (sem alterações para carregar)",
    modifiedLocally: "Modificado localmente",
    modifiedLocallyAndRemotely:
      "Modificado localmente e no servidor remoto (conflito)",
    modifiedRemotely: "Modificado no servidor remoto",
    notInEntryStepAnymore:
      "Já não está na etapa de introdução (na etapa de limpeza ou análise)",
  },
  processingData: {
    title: "Processando dados",
  },
  uploadingData: {
    title: "Enviando dados",
    size: "Tamanho do ficheiro: {{size}}",
    speed: "Velocidade de envio: {{speed}}/s",
    eta: "Tempo restante estimado: {{eta}}",
  },
  validationReport: {
    title: "Relatório de validação",
    noErrorsFound: "Parabéns, nenhum erro encontrado!",
  },
  viewModeLabel: "Modo de visualização",
  viewMode: {
    form: "Formulário",
    oneNode: "Um nó",
  },
  code: {
    selectItem: "Selecionar item",
    selectItem_other: "Selecionar itens",
  },
  coordinate: {
    longPressMarkerToMove: "Pressione e segure o marcador para movê-lo",
    saveNewPosition: "Guardar nova posição",
    accuracy: "Precisão (m)",
    altitude: "Altitude (m)",
    altitudeAccuracy: "Precisão da altitude (m)",
    angleToTargetLocation: "Ângulo para o alvo",
    confirmConvertCoordinate:
      "Converter coordenada de SRC {{srsFrom}} para SRC {{srsTo}}?",
    connectingToSource: "A ligar a {{label}}...",
    convert: "Converter",
    currentLocation: "Localização atual",
    distance: "Distância (m)",
    externalGpsGenericLabel: "dispositivo GPS externo",
    getLocation: "Obter localização",
    heading: "Direção (graus)",
    map: {
      attributeViewerTitle: 'Localização de "{{attributeLabel}}"',
      chooserTitle: "Mostrar no mapa",
      inApp: "Arena Mobile",
      inAppDescription: "Funciona offline com mapas descarregados",
      inAppDescriptionRelocatable:
        "Funciona offline com mapas descarregados.\nA posição pode ser reposicionada",
      otherApp: "Outra aplicação…",
      otherAppDescription:
        "Escolha entre todas as aplicações instaladas que podem mostrar uma localização",
      show: "Mostrar",
      targetViewerTitle: 'Localização alvo de "{{attributeLabel}}"',
      viewerTitle: "Localização",
    },
    headingOffset: "Desvio de rumo",
    headingSource: "Fonte de direção",
    headingSourceMagnetometer: "Sensor",
    headingSourceLocation: "GPS",
    keepXAndY: "Manter X e Y",
    locationCannotBeConvertedToSrs:
      "A localização GPS não pode ser convertida para o sistema de coordenadas {{srs}}",
    locationHeadingNotAvailable: "Direção por GPS não disponível!",
    magnetometerNotAvailable: "Magnetômetro não disponível!",
    navigateToTarget: "Navegar para o alvo",
    srs: "$t(common:srs)",
    targetLocation: "Localização de destino",
    useCurrentLocation: "Usar localização atual",
    usingInternalFallback: "A usar GPS interno ({{label}} indisponível)",
    usingSource: "A usar {{label}}",
    x: "X",
    y: "Y",
    viewModeCompass: "Bússola",
    viewModeRadar: "Radar",
    locationNavigatorInfo: {
      title: "Navegador de localização",
      description:
        "Guia-o até uma coordenada de destino usando o GPS e os sensores do dispositivo. Mostra a localização do destino em relação à sua posição atual e permite-lhe navegar até ela no terreno.",
      viewModesTitle: "Modos de visualização",
      compassTitle: "Bússola",
      compassDesc:
        "Mostra uma rosa dos ventos rotativa alinhada com o Norte. Uma seta aponta para o destino. Quando muito perto do destino (modo de proximidade), a seta é substituída por um ponto no círculo de precisão que mostra a posição relativa do destino.",
      radarTitle: "Radar",
      radarDesc:
        "Mostra uma vista de radar vista de cima, com a sua posição fixa no centro. O ponto de destino move-se à sua volta em tempo real para refletir a sua direção e distância reais.",
      headingSourcesTitle: "Fontes de orientação",
      sensorTitle: "Sensor (magnetómetro)",
      sensorDesc:
        "Usa o magnetómetro integrado do dispositivo (chip de bússola). Funciona mesmo parado, mas pode ser afetado por objetos metálicos próximos ou interferências magnéticas.",
      gpsTitle: "GPS",
      gpsDesc:
        "Determina a orientação a partir do movimento GPS. Mais preciso em espaços abertos, mas requer que esteja a caminhar e pode não estar disponível em todos os dispositivos.",
    },
  },
  geo: {
    drawPolygon: "Desenhar polígono",
    editPolygon: "Editar polígono",
    selectPolygonInstruction: "Pressione em um polígono para selecioná-lo",
    selectPointInstructions: `- Toque em um ponto para selecioná-lo.  
- Toque em um ponto médio para adicionar um novo ponto.`,
    editPolygonInstructions:
      "Pressione e segure o ponto selecionado e arraste-o para movê-lo.",
    tapToAddPoints: `Toque no mapa para adicionar pontos.  
Pressione '$t(common:stop)' quando concluído.`,
    deleteSelectedPoint: "Excluir ponto selecionado",
    addCurrentLocationPoint: "Adicionar localização atual",
    addCurrentLocationPointInstructions:
      "Pressione '$t(dataEntry:geo.addCurrentLocationPoint)' para adicionar a localização atual ao polígono",
  },
  positionTracking: {
    title: "Seguimento de posição",
    start: "Iniciar seguimento",
    resume: "Retomar",
    restart: "Reiniciar",
    restartConfirm: {
      title: "Eliminar o trajeto registado?",
      message:
        "Todos os pontos registados até agora neste atributo serão eliminados e o seguimento recomeçará do início. Esta ação não pode ser anulada.",
    },
    delete: "Eliminar trajeto",
    deleteConfirm: {
      title: "Eliminar o trajeto registado?",
      message:
        "Todos os pontos registados neste atributo serão eliminados e o atributo ficará vazio. Esta ação não pode ser anulada.",
    },
    stop: "Parar",
    showTrack: "Mostrar trajeto",
    retry: "Tentar novamente",
    status: {
      idle: "Sem seguimento",
      stopped: "Seguimento parado",
      starting: "A iniciar o seguimento…",
      tracking: "Seguimento ativo",
      paused: "Seguimento em pausa",
    },
    waitingForFix: "A aguardar o GPS…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} pontos",
    trackSummary: "{{length}} · {{pointsCount}} pontos · {{duration}}",
    attributeNotEditable:
      "O valor deste atributo é registado pelo seguimento de posição",
    stopConfirm:
      "Parar o seguimento? O trajeto registado é guardado no atributo e pode ser continuado mais tarde.",
    stopCurrentConfirm:
      "Outro atributo está a ser seguido: parar esse seguimento e iniciar o seguimento deste?",
    interrupted:
      "O seguimento de posição foi interrompido: o trajeto registado foi guardado. Retome o seguimento para continuar.",
    error: {
      generic: "Não é possível iniciar o seguimento de posição",
      permissionDenied:
        "Não é possível seguir a posição: acesso à localização não concedido",
      locationServicesOff:
        "Não é possível seguir a posição: os serviços de localização estão desativados",
      notSaved:
        "Ainda não foi possível guardar o trajeto no atributo: será guardado mais tarde",
    },
  },
  itemImages: {
    viewerTitle: "Imagens",
    credit: "Créditos: {{credit}}",
    pictureTypes: {
      wholePlant: "Árvore / planta inteira",
      leaf: "Folha",
      bark: "Casca",
      flower: "Flor",
      fruit: "Fruto",
      seed: "Semente",
      general: "Geral",
      detail: "Detalhe",
      other: "Outro",
    },
  },
  taxon: {
    search: "Pesquisar táxon",
    taxonNotSelected: "--- Táxon não selecionado ---",
  },
  fileAttribute: {
    selectAudio: "Selecionar áudio",
    selectFile: "Selecionar ficheiro",
    selectPicture: "Selecionar imagem",
    selectVideo: "Selecionar vídeo",
    deleteConfirmMessage: "Excluir o arquivo existente?",
    fileMissing: "Ficheiro não encontrado no armazenamento local",
    fileSelectError: "Erro ao selecionar o ficheiro: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "Erro ao iniciar a gravação de áudio: {{error}}",
      pausingRecording: "Erro ao pausar a gravação de áudio: {{error}}",
      resumingRecording: "Erro ao retomar a gravação de áudio: {{error}}",
      savingRecording: "Erro ao guardar a gravação de áudio",
      stoppingRecording: "Erro ao parar a gravação de áudio: {{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "Pré-visualização da imagem",
    pictureResizedToSize: `Imagem redimensionada para {{size}}.
Tamanho máximo permitido: {{maxSizeMB}}MB.
Verifique as configurações ou peça ao administrador da pesquisa para alterar este limite.`,
    resolution: "Resolução",
    rotate: "Girar",
    cameraOpenError: "Erro ao abrir a câmera: {{error}}",
    rotationError: "Erro ao girar a imagem: {{error}}",
  },
  dataExport: {
    confirm: {
      title: "Confirmar exportação de dados",
      message: `Registos a exportar:
{{recordsCountSummary}}`,
      selectOptions: `Selecionar opções de exportação:`,
    },

    error: "Erro ao exportar dados. Detalhes: {{details}}",
    exportedSuccessfullyButFilesMissing:
      "Dados exportados com sucesso, mas {{missingFiles}} arquivos/imagens estão faltando ou corrompidos. Verifique seus registros e também os registros no servidor.",
    exportingData: "Exportando dados...",
    uploadBatch: "Parte {{batch}} de {{batchCount}}",
    exportToCsv: "Exportar para CSV",
    mergeConflictingRecords: "Unir registos com conflitos",
    mergeWithSameKeysNotAllowed:
      "Não é permitido unir registos com a(s) mesma(s) chave(s) neste inquérito, pelo que os registos com chaves em conflito não serão enviados. Se forem registos diferentes, altere os seus valores-chave; se forem o mesmo registo, contacte o administrador do inquérito.",
    mergeSameRecordConflictConfirm: {
      title: "Unir registos editados em ambos os dispositivos",
      message: `{{count}} registo(s) também foram modificados no servidor desde a última sincronização deste dispositivo.

A união irá combinar as suas alterações com as alterações do servidor: para cada campo, será mantido o valor editado mais recentemente, e quaisquer novas secções adicionadas em qualquer um dos dispositivos serão mantidas.

Isto não pode ser pré-visualizado antecipadamente. Deslize para confirmar e continuar.`,
    },
    noRecordsInDeviceToExport:
      "Não existem registos no dispositivo para exportar",
    onlyNewOrUpdatedRecords: "Exportar apenas registos novos ou atualizados",
    recordsMergedMessage: `Os seguintes registos foram unidos com a versão mais recente já existente no servidor:
{{recordsList}}

A versão unida desses registos foi transferida automaticamente.`,
    onlyRecordsInRemoteServerCanBeImported:
      "Apenas registos já presentes no servidor remoto ou registos que foram atualizados remotamente podem ser importados",
    option: {
      [FlatDataExportOption.addCycle]: "Adicionar ciclo",
      [FlatDataExportOption.includeAncestorAttributes]: "Atributos ancestrais",
      [FlatDataExportOption.includeCategoryItemsLabels]:
        "Etiquetas de itens de categoria",
      [FlatDataExportOption.includeFiles]: "Atributos de arquivo",
      [FlatDataExportOption.includeTaxonScientificName]:
        "Nome científico do táxon",
    },
    selectTarget: "Selecionar destino de exportação",
    selectTargetMessage: "Selecione o destino da exportação:",
    shareExportedFile: "Compartilhar arquivo exportado",
    target: {
      remote: "Servidor remoto",
      local: "Pasta local (Download)",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "Exportar sem arquivos ausentes",
      title: "Arquivos ausentes",
      message: `Os seguintes registros têm arquivos ausentes e serão exportados sem eles:\n{{recordsList}}\n\nDeseja continuar mesmo assim?`,
    },
    title: "Exportar dados",
  },
  location: {
    label: "Localização",
    gettingCurrentLocation: "Obtendo localização atual",
    usingCurrentLocation: "Usando localização atual",
  },
  unlock: {
    label: "Desbloquear",
    confirmMessage: "A edição do registro está bloqueada; desbloqueá-la?",
    confirmTitle: "Edição bloqueada",
  },
};
