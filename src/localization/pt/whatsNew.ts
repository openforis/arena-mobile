export default {
  title: "Novidades",
  since: "Desde a versão {{version}}",
  dontShowAgain: "Não mostrar novamente",
  items: {
    itemImages: {
      title: "Imagens dos itens de categorias e dos táxons",
      description:
        "Quando o inquérito tem imagens para os itens das categorias ou para os táxons (adicionadas no Arena), elas são mostradas no formulário: como miniaturas ou mosaicos ao lado das opções dos atributos de código, nos resultados da pesquisa de táxons e no cartão do táxon selecionado.\n\nToque numa imagem para a ampliar e ver as outras imagens do item, com a legenda e o crédito. Toque novamente para a ver em ecrã inteiro e fazer zoom. Para as ocultar, desative **Mostrar imagens dos itens** nas configurações.",
    },
    googleSignIn: {
      title: "Entrar com Google",
      description:
        "Em **Ligação ao servidor** (prima **Ligar** na página inicial), pode agora iniciar sessão com **Entrar com Google**, **Entrar com Microsoft** ou o início de sessão da sua organização, se o servidor Arena o suportar: o início de sessão é concluído no navegador web.\n\nApenas utilizadores com uma conta Arena podem iniciar sessão desta forma: se é novo no Arena, prima primeiro **Criar uma conta**.",
    },
    geoTiffMaps: {
      title: "Mapas GeoTIFF",
      description:
        "Em **Mapas offline**, o separador **Mapas importados** (antes **Mapas PDF**) agora também pode importar arquivos **GeoTIFF**, p. ex. ortofotos ou folhas de mapa digitalizadas: use **Importar mapa** e escolha um arquivo PDF ou GeoTIFF.\n\nO mapa é mostrado por cima do mapa base em todos os mapas da aplicação, mesmo sem ligação à internet.",
    },
    mapLayers: {
      title: "Mapa: áreas de interesse e camadas de mapa",
      description:
        "O mapa dos registros agora pode mostrar as **áreas de interesse** e as **camadas de mapa** (arquivos KML ou GeoJSON) definidas na pesquisa no Arena, p. ex. limites administrativos, áreas protegidas ou rios.\n\nToque em **Camadas** para mostrá-las ou ocultá-las: as camadas são agrupadas por tipo (pontos de amostragem, atributos de coordenadas, trilhas de posição, áreas de interesse, camadas de mapa).",
    },
    geoAttribute: {
      title: "Atributo geoespacial: desenhar polígonos",
      description:
        "Os inquéritos podem agora incluir atributos **geoespaciais**. No formulário, toque em **Desenhar polígono** e toque no mapa para adicionar os pontos do limite (ou, ao percorrê-lo, use **Adicionar localização atual**), depois prima **Parar**.\n\nToque num ponto para o selecionar e arrastar, toque num ponto intermédio para adicionar um novo ponto e depois **Salvar**. O polígono também pode ser transferido em formato GeoJSON.",
    },
    offlineMaps: {
      title: "Mapas offline",
      description:
        "Abra **Mapas offline** no menu principal e use **Adicionar área** para transferir o mapa da sua área de interesse antes de ir para o campo: estará disponível mesmo sem ligação à internet.\n\nNo separador **Mapas importados** também pode importar mapas PDF ou GeoTIFF georreferenciados: são mostrados por cima do mapa base.",
    },
    recordsMap: {
      title: "Registos no mapa",
      description:
        "Na lista de registos, toque no botão **mapa** no topo para ver os seus dados no mapa: os pontos de amostragem (visitados ou não), as localizações registadas nos atributos de coordenadas e os percursos de posição.\n\nUse **Camadas** para escolher o que mostrar e toque num ponto para ver os detalhes e **Abrir** o registo.",
    },
    autoSync: {
      title: "Sincronização automática de dados",
      description:
        "Ative **Sincronização automática** na parte inferior da lista de registos (ou nas **Definições**): quando estiver ligado ao servidor, os registos novos e alterados são enviados automaticamente em segundo plano, sem ter de os enviar manualmente.\n\nToque no ícone do estado da sincronização ao lado para acompanhar o progresso ou para **Sincronizar agora**.",
    },
    externalGps: {
      title: "Dispositivos GPS externos",
      description:
        "Use um recetor GPS Bluetooth (por ex. Bad Elf) para obter coordenadas mais precisas: em **Definições > Localização e GPS**, abra **Fonte GPS** e escolha **Emparelhar um novo dispositivo…**.\n\nCom **Automático**, o GPS externo é usado sempre que estiver ligado; caso contrário, o GPS interno do dispositivo.",
    },
  },
};
