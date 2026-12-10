export default {
  title: "What's new",
  since: "Since version {{version}}",
  dontShowAgain: "Don't show these again",
  items: {
    itemImages: {
      title: "Images of category items and taxa",
      description:
        "When the survey has images for the category items or the taxa (added in Arena), they are shown in the form: as thumbnails or tiles next to the choices of code attributes, in the taxon search results and in the card of the selected taxon.\n\nTap an image to enlarge it and browse the other images of the item, with their caption and credit. Tap it again to see it in full screen and zoom in. To hide them, turn off **Show item images** in the settings.",
    },
    googleSignIn: {
      title: "Sign in with Google",
      description:
        "In **Connection to server** (press **Connect** on the home page), you can now log in with **Sign in with Google**, **Sign in with Microsoft** or the sign-in of your organization, when the Arena server supports it: the sign-in is completed in the web browser.\n\nOnly users with an Arena account can sign in this way: if you are new to Arena, press **Create an account** first.",
    },
    geoTiffMaps: {
      title: "GeoTIFF maps",
      description:
        "In **Offline maps**, the **Imported maps** tab (formerly **PDF maps**) can now import **GeoTIFF** files too, e.g. orthophotos or scanned map sheets: use **Import map** and choose a PDF or a GeoTIFF file.\n\nThe map is shown on top of the base map in all the maps of the app, even without an internet connection.",
    },
    mapLayers: {
      title: "Map: areas of interest and map layers",
      description:
        "The map of the records can now show the **areas of interest** and the **map layers** (KML or GeoJSON files) defined in the survey in Arena, e.g. administrative boundaries, protected areas or rivers.\n\nTap **Layers** to show or hide them: the layers are grouped by type (sampling points, coordinate attributes, position tracks, areas of interest, map layers).",
    },
    geoAttribute: {
      title: "Geospatial attribute: draw polygons",
      description:
        "Surveys can now include **geospatial** attributes. In the form, tap **Draw polygon** and tap the map to add the points of the boundary (or, while walking along it, use **Add current location**), then press **Stop**.\n\nTap a point to select it and drag it, tap a midpoint to add a new point, then **Save**. The polygon can also be downloaded as GeoJSON.",
    },
    offlineMaps: {
      title: "Offline maps",
      description:
        "Open **Offline maps** from the main menu and use **Add area** to download the map of your area of interest before going to the field: it will be available even without an internet connection.\n\nIn the **Imported maps** tab you can also import georeferenced PDF or GeoTIFF maps: they are shown on top of the base map.",
    },
    recordsMap: {
      title: "Records on the map",
      description:
        "In the list of records, tap the **map** button at the top to see your data on the map: the sampling points (visited or not), the locations recorded in coordinate attributes and the position tracks.\n\nUse **Layers** to choose what to show, and tap a point to see its details and **Open** the record.",
    },
    autoSync: {
      title: "Automatic data sync",
      description:
        "Turn on **Auto sync** at the bottom of the list of records (or in **Settings**): when you are connected to the server, new and modified records are uploaded automatically in the background, without sending them manually.\n\nTap the sync status icon next to it to follow the progress or to **Sync now**.",
    },
    externalGps: {
      title: "External GPS devices",
      description:
        "Use a Bluetooth GPS receiver (e.g. Bad Elf) for more accurate coordinates: in **Settings > Location & GPS**, open **GPS source** and choose **Pair a new device…**.\n\nWith **Auto**, the external GPS is used whenever it is connected, otherwise the internal GPS of the device.",
    },
  },
};
