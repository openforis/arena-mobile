export default {
  title: "Novedades",
  since: "Desde la versión {{version}}",
  dontShowAgain: "No volver a mostrar",
  items: {
    itemImages: {
      title: "Imágenes de los elementos de categorías y de los taxones",
      description:
        "Cuando la encuesta tiene imágenes para los elementos de las categorías o para los taxones (añadidas en Arena), se muestran en el formulario: como miniaturas o mosaicos junto a las opciones de los atributos de código, en los resultados de la búsqueda de taxones y en la tarjeta del taxón seleccionado.\n\nToque una imagen para ampliarla y ver las demás imágenes del elemento, con su leyenda y su crédito. Tóquela de nuevo para verla a pantalla completa y hacer zoom. Para ocultarlas, desactive **Mostrar imágenes de los elementos** en la configuración.",
    },
    googleSignIn: {
      title: "Iniciar sesión con Google",
      description:
        "En **Conexión al servidor** (pulsa **Conectar** en la página de inicio), ahora puedes iniciar sesión con **Iniciar sesión con Google**, **Iniciar sesión con Microsoft** o el inicio de sesión de tu organización, si el servidor de Arena lo admite: el inicio de sesión se completa en el navegador web.\n\nSolo los usuarios con una cuenta de Arena pueden iniciar sesión así: si eres nuevo en Arena, pulsa primero **Crear una cuenta**.",
    },
    geoTiffMaps: {
      title: "Mapas GeoTIFF",
      description:
        "En **Mapas sin conexión**, la pestaña **Mapas importados** (antes **Mapas PDF**) ahora también puede importar archivos **GeoTIFF**, p. ej. ortofotos u hojas de mapas escaneadas: usa **Importar mapa** y elige un archivo PDF o GeoTIFF.\n\nEl mapa se muestra sobre el mapa base en todos los mapas de la aplicación, incluso sin conexión a internet.",
    },
    mapLayers: {
      title: "Mapa: áreas de interés y capas de mapa",
      description:
        "El mapa de los registros ahora puede mostrar las **áreas de interés** y las **capas de mapa** (archivos KML o GeoJSON) definidas en la encuesta en Arena, p. ej. límites administrativos, áreas protegidas o ríos.\n\nToca **Capas** para mostrarlas u ocultarlas: las capas están agrupadas por tipo (puntos de muestreo, atributos de coordenadas, recorridos, áreas de interés, capas de mapa).",
    },
    geoAttribute: {
      title: "Atributo geoespacial: dibujar polígonos",
      description:
        "Las encuestas ahora pueden incluir atributos **geoespaciales**. En el formulario, toca **Dibujar polígono** y toca el mapa para añadir los puntos del límite (o, mientras lo recorres, usa **Agregar ubicación actual**), luego pulsa **Detener**.\n\nToca un punto para seleccionarlo y arrastrarlo, toca un punto medio para añadir un nuevo punto y luego **Guardar**. El polígono también se puede descargar como GeoJSON.",
    },
    offlineMaps: {
      title: "Mapas sin conexión",
      description:
        "Abre **Mapas sin conexión** desde el menú principal y usa **Añadir área** para descargar el mapa de tu zona de interés antes de ir al campo: estará disponible incluso sin conexión a internet.\n\nEn la pestaña **Mapas importados** también puedes importar mapas PDF o GeoTIFF georreferenciados: se muestran sobre el mapa base.",
    },
    recordsMap: {
      title: "Registros en el mapa",
      description:
        "En la lista de registros, toca el botón **mapa** en la parte superior para ver tus datos en el mapa: los puntos de muestreo (visitados o no), las ubicaciones registradas en los atributos de coordenadas y los recorridos de posición.\n\nUsa **Capas** para elegir qué mostrar y toca un punto para ver sus detalles y **Abrir** el registro.",
    },
    autoSync: {
      title: "Sincronización automática de datos",
      description:
        "Activa **Sincronización automática** en la parte inferior de la lista de registros (o en **Ajustes**): cuando estás conectado al servidor, los registros nuevos y modificados se suben automáticamente en segundo plano, sin necesidad de enviarlos manualmente.\n\nToca el icono del estado de sincronización a su lado para seguir el progreso o para **Sincronizar ahora**.",
    },
    externalGps: {
      title: "Dispositivos GPS externos",
      description:
        "Usa un receptor GPS Bluetooth (p. ej. Bad Elf) para obtener coordenadas más precisas: en **Ajustes > Ubicación y GPS**, abre **Fuente GPS** y elige **Emparejar un nuevo dispositivo…**.\n\nCon **Automático**, se usa el GPS externo siempre que esté conectado; si no, el GPS interno del dispositivo.",
    },
  },
};
