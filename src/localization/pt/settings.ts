export default {
  title: "Definições",
  group: {
    appearance: "Aparência",
    dataEntry: "Introdução de dados",
    location: "Localização e GPS",
    maps: "Mapas",
    images: "Imagens",
  },
  animationsEnabled: {
    label: "Animações ativadas",
    description:
      "Ativa as animações de transição e de interface em toda a aplicação. Desative para melhorar o desempenho em dispositivos mais lentos",
  },
  autoSyncEnabled: {
    label: "Sincronização automática",
    description: "$t(dataEntry:autoSync.batteryDataWarning)",
  },
  autoSyncOpenRecordIntervalMinutes: {
    label:
      "Intervalo de sincronização automática durante a edição: {{value}} min",
    description:
      "Durante quanto tempo o registo atualmente aberto no editor deve permanecer sem alterações antes de a sincronização automática o carregar",
  },
  autoSyncSlowCheckIntervalMinutes: {
    label:
      "Intervalo de sincronização automática (verificação lenta): {{value}} min",
    description:
      "Depois de todos os registos estarem sincronizados, com que frequência a sincronização automática volta a verificar o servidor em busca de alterações (por exemplo, de outro dispositivo). As verificações ocorrem com mais frequência sempre que há algo novo para carregar",
  },
  dataUploadChunkSizeKB: {
    label: "Tamanho do fragmento de envio de dados",
    description:
      "Tamanho de cada parte em que um registo é dividido ao ser enviado para o servidor. Valores mais baixos são mais fiáveis em ligações lentas ou instáveis, mas exigem mais pedidos para enviar a mesma quantidade de dados",
  },
  connectionToServer: "Ligação ao servidor",
  fontScale: {
    label: "Escala de fonte: {{value}}",
    description: "Ajusta o tamanho do texto utilizado em toda a aplicação",
  },
  keepScreenAwake: {
    label: "Manter ecrã ativo",
    description:
      "Impede que o ecrã se desligue automaticamente enquanto a aplicação estiver aberta",
  },
  fullScreen: {
    label: "Ecrã completo",
    description:
      "Oculta as barras de estado e navegação do sistema para usar todo o ecrã na introdução de dados",
  },
  imageSizeLimit: {
    label: "Tamanho das imagens limitado a: {{value}}MB",
    description:
      "Tamanho máximo a que as imagens são redimensionadas antes de serem guardadas, a menos que o inquérito defina um limite menor para um atributo específico",
  },
  imageSizeUnlimited: {
    label: "Tamanho das imagens ilimitado",
    description:
      "As imagens serão armazenadas na resolução máxima fornecida pelo dispositivo, a menos que um limite seja definido no designer do formulário da pesquisa.",
  },
  language: {
    label: "Idioma da aplicação",
    description: "Define o idioma utilizado na interface da aplicação",
  },
  locationAccuracyThreshold: {
    label: "Limite de precisão da localização (metros)",
    description:
      "Precisão mínima do GPS, em metros, necessária antes de uma leitura de localização ser aceite para um atributo de coordenadas",
  },
  locationAccuracyWatchTimeout: {
    label:
      "Tempo limite de verificação da precisão da localização: {{value}} segundos",
    description:
      "Tempo máximo de espera por uma leitura de localização que satisfaça o limite de precisão antes de desistir",
  },
  locationAveragingEnabled: {
    label: "Média de localização ativada",
    description:
      "Quando ativada, a localização registada será a média de múltiplas leituras de localização, melhorando a precisão",
  },
  locationGpsLocked: {
    label: "GPS bloqueado",
    description:
      "Aviso: o consumo da bateria irá aumentar!\nO sinal de GPS será bloqueado quando a aplicação estiver em execução.\nIsto ajudará a obter uma melhor precisão nos atributos de coordenadas.",
    error:
      "Não é possível iniciar o bloqueio de GPS: fornecedor de localização não disponível ou acesso à localização não concedido",
  },
  positionTrackingAccuracyThreshold: {
    label: "Limiar de precisão do seguimento de posição: {{value}} m",
    description:
      "As localizações menos precisas do que este valor não são adicionadas ao trajeto a ser registado",
  },
  positionTrackingBatterySaver: {
    label: "Poupança de bateria no seguimento de posição",
    description:
      "Quando ativado, o trajeto será menos preciso, mas o consumo de bateria será reduzido",
  },
  positionTrackingMinDistance: {
    label: "Distância mínima do seguimento de posição: {{value}} m",
    description:
      "Distância mínima entre dois pontos do trajeto a ser registado (maior se a localização for menos precisa)",
  },
  gpsDevicePairing: {
    title: "Emparelhar um dispositivo GPS",
    scanButton: "Procurar dispositivos",
    scanningLabel: "A procurar dispositivos próximos…",
    scanAgainButton: "Procurar novamente",
    emptyResult:
      "Nenhum dispositivo encontrado. Certifique-se de que o seu recetor GPS está ligado e em modo de emparelhamento.",
    scanFailed: "Ocorreu um erro durante a pesquisa. Tente novamente.",
    recognizedDevicesNotice:
      "Apenas os dispositivos reconhecidos como recetores GPS são apresentados.",
    pairedDevicesTitle: "Dispositivos emparelhados",
    newDevicesTitle: "Novos dispositivos",
    pairButton: "Emparelhar",
    pairing: "A emparelhar…",
    pairingSucceeded: "Emparelhado com {{name}}",
    pairingFailed: "Não foi possível emparelhar com {{name}}",
    bluetoothDisabled: "O Bluetooth está desativado.",
    enableBluetoothButton: "Ativar Bluetooth",
    permissionDenied:
      "É necessária a permissão de Bluetooth para procurar dispositivos.",
    openSettingsButton: "Abrir definições da aplicação",
  },
  preferredGpsSourceId: {
    label: "Fonte GPS",
    description:
      "Escolha qual GPS é usado para registar coordenadas: o GPS interno do telemóvel ou um recetor GPS externo emparelhado (por exemplo, Bad Elf).",
    auto: "Automático (externo se disponível)",
    internal: "GPS interno",
    pairNewDevice: "Emparelhar um novo dispositivo…",
  },
  mapLayer: {
    label: "Camada de mapa predefinida",
    description:
      "Camada mostrada quando um mapa é aberto (pode ainda ser alterada no mapa com o botão de camadas)",
  },
  mapProvider: {
    label: "Fornecedor de mapas",
    description:
      "Mapa usado ao desenhar ou visualizar atributos geográficos. As camadas de mapa gratuitas podem ser descarregadas previamente para utilização offline (ver Mapas offline)",
    options: {
      default: "Google Maps (Apple Maps no iOS)",
      freeLayers:
        "Camadas de mapa gratuitas (satélite, topográfica) - utilizáveis offline",
    },
  },
  showItemImages: {
    label: "Mostrar imagens dos itens",
    description:
      "Mostra as imagens dos itens de categoria e dos táxons (quando definidas no inquérito)",
  },
  showRecordCompletion: {
    label: "Mostrar progresso de conclusão do registo",
    description:
      "Mostra uma barra de progresso com a percentagem dos requisitos cumpridos no registo atual",
  },
  showStatusBar: {
    label: "Mostrar barra de estado",
    description:
      "Mostra o estado da bateria, do armazenamento e da rede durante a edição de um registo",
  },
  theme: {
    label: "Tema",
    description: "Define o tema de cores utilizado na interface da aplicação",
    auto: "Automático",
    dark: "Escuro",
    dark2: "Escuro 2",
    light: "Claro",
    light2: "Claro 2",
  },
};
