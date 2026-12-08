export default {
  title: "Paramètres",
  group: {
    appearance: "Apparence",
    dataEntry: "Saisie de données",
    location: "Localisation et GPS",
    maps: "Cartes",
    images: "Images",
  },
  animationsEnabled: {
    label: "Animations activées",
    description:
      "Active les animations de transition et d'interface dans toute l'application. Désactivez pour améliorer les performances sur les appareils plus lents",
  },
  autoSyncEnabled: {
    label: "Synchronisation automatique",
    description: "$t(dataEntry:autoSync.batteryDataWarning)",
  },
  autoSyncOpenRecordIntervalMinutes: {
    label:
      "Intervalle de synchronisation automatique pendant l'édition : {{value}} min",
    description:
      "Durée pendant laquelle l'enregistrement actuellement ouvert dans l'éditeur doit rester inchangé avant que la synchronisation automatique ne le téléverse",
  },
  autoSyncSlowCheckIntervalMinutes: {
    label:
      "Intervalle de synchronisation automatique (vérification lente) : {{value}} min",
    description:
      "Une fois que tous les enregistrements sont déjà synchronisés, fréquence à laquelle la synchronisation automatique revérifie le serveur pour détecter des changements (par exemple depuis un autre appareil). Les vérifications sont plus fréquentes dès qu'il y a quelque chose de nouveau à envoyer",
  },
  dataUploadChunkSizeKB: {
    label: "Taille des blocs de téléversement des données",
    description:
      "Taille de chaque partie dans laquelle un enregistrement est découpé lors du téléversement vers le serveur. Des valeurs plus faibles sont plus fiables sur des connexions lentes ou instables, mais nécessitent davantage de requêtes pour envoyer la même quantité de données",
  },
  connectionToServer: "Connexion au serveur",
  fontScale: {
    label: "Échelle de la police: {{value}}",
    description: "Ajuste la taille du texte utilisé dans toute l'application",
  },
  keepScreenAwake: {
    label: "Maintenir l'écran allumé",
    description:
      "Empêche l'écran de s'éteindre automatiquement tant que l'application est ouverte",
  },
  fullScreen: {
    label: "Plein écran",
    description:
      "Masque les barres d'état et de navigation du système pour utiliser tout l'écran pour la saisie de données",
  },
  imageSizeLimit: {
    label: "Taille des images limitée à: {{value}}MB",
    description:
      "Taille maximale à laquelle les images sont redimensionnées avant d'être enregistrées, sauf si l'enquête définit une limite plus petite pour un attribut spécifique",
  },
  imageSizeUnlimited: {
    label: "Taille des images illimitée",
    description:
      "Les images seront stockées dans la résolution maximale fournie par l'appareil, à moins qu'une limite ne soit définie dans le concepteur du formulaire d'enquête.",
  },
  language: {
    label: "Langue de l'application",
    description: "Définit la langue utilisée dans l'interface de l'application",
  },
  locationAccuracyThreshold: {
    label: "Seuil de précision de la localisation (mètres)",
    description:
      "Précision GPS minimale, en mètres, requise avant qu'une lecture de localisation soit acceptée pour un attribut de coordonnées",
  },
  locationAccuracyWatchTimeout: {
    label:
      "Délai de surveillance de la précision de la localisation: {{value}} secondes",
    description:
      "Durée maximale d'attente d'une lecture de localisation atteignant le seuil de précision avant d'abandonner",
  },
  locationAveragingEnabled: {
    label: "Moyenne de localisation activée",
    description:
      "Lorsqu'elle est activée, la localisation enregistrée sera la moyenne de plusieurs lectures de localisation, améliorant la précision",
  },
  locationGpsLocked: {
    label: "GPS verrouillé",
    description:
      "Avertissement: la consommation de la batterie augmentera!\nLe signal GPS sera verrouillé lorsque l'application est en cours d'exécution.\nCela aidera à obtenir une meilleure précision dans les attributs de coordonnées.",
    error:
      "Impossible de démarrer le verrouillage GPS: fournisseur de localisation non disponible ou accès à la localisation non accordé",
  },
  positionTrackingAccuracyThreshold: {
    label: "Seuil de précision du suivi de position: {{value}} m",
    description:
      "Les positions moins précises que ce seuil ne sont pas ajoutées au tracé en cours d'enregistrement",
  },
  positionTrackingBatterySaver: {
    label: "Économie de batterie du suivi de position",
    description:
      "Si activé, le tracé sera moins précis mais la consommation de batterie sera réduite",
  },
  positionTrackingMinDistance: {
    label: "Distance minimale du suivi de position: {{value}} m",
    description:
      "Distance minimale entre deux points du tracé en cours d'enregistrement (plus grande si la position est moins précise)",
  },
  gpsDevicePairing: {
    title: "Associer un appareil GPS",
    scanButton: "Rechercher des appareils",
    scanningLabel: "Recherche d'appareils à proximité…",
    scanAgainButton: "Rechercher à nouveau",
    emptyResult:
      "Aucun appareil trouvé. Assurez-vous que votre récepteur GPS est allumé et en mode d'appairage.",
    scanFailed:
      "Une erreur s'est produite pendant la recherche. Veuillez réessayer.",
    recognizedDevicesNotice:
      "Seuls les appareils reconnus comme récepteurs GPS sont affichés.",
    pairedDevicesTitle: "Appareils associés",
    newDevicesTitle: "Nouveaux appareils",
    pairButton: "Associer",
    pairing: "Association en cours…",
    pairingSucceeded: "Associé avec {{name}}",
    pairingFailed: "Impossible de s'associer avec {{name}}",
    bluetoothDisabled: "Le Bluetooth est désactivé.",
    enableBluetoothButton: "Activer le Bluetooth",
    permissionDenied:
      "L'autorisation Bluetooth est requise pour rechercher des appareils.",
    openSettingsButton: "Ouvrir les paramètres de l'application",
  },
  preferredGpsSourceId: {
    label: "Source GPS",
    description:
      "Choisissez le GPS utilisé pour enregistrer les coordonnées : le GPS interne du téléphone ou un récepteur GPS externe apparié (par exemple, Bad Elf).",
    auto: "Auto (externe si disponible)",
    internal: "GPS interne",
    pairNewDevice: "Associer un nouvel appareil…",
  },
  mapLayer: {
    label: "Couche de carte par défaut",
    description:
      "Couche affichée à l'ouverture d'une carte (elle peut toujours être changée sur la carte avec le bouton des couches)",
  },
  mapProvider: {
    label: "Fournisseur de cartes",
    description:
      "Carte utilisée pour dessiner ou afficher les attributs géographiques. Les couches de carte gratuites peuvent être pré-téléchargées pour une utilisation hors ligne (voir Cartes hors ligne)",
    options: {
      default: "Google Maps (Apple Plans sur iOS)",
      freeLayers:
        "Couches de carte gratuites (satellite, topographique) - utilisables hors ligne",
    },
  },
  showItemImages: {
    label: "Afficher les images des éléments",
    description:
      "Affiche les images des éléments de catégorie et des taxons (si elles sont définies dans le formulaire)",
  },
  showRecordCompletion: {
    label: "Afficher la progression de l'enregistrement",
    description:
      "Affiche une barre de progression indiquant le pourcentage des exigences remplies pour l'enregistrement en cours",
  },
  showStatusBar: {
    label: "Afficher la barre d'état",
    description:
      "Affiche l'état de la batterie, du stockage et du réseau pendant la modification d'un enregistrement",
  },
  theme: {
    label: "Thème",
    description:
      "Définit le thème de couleur utilisé dans l'interface de l'application",
    auto: "Automatique",
    dark: "Sombre",
    dark2: "Sombre 2",
    light: "Clair",
    light2: "Clair 2",
  },
};
