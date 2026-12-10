export default {
  title: "Nouveautés",
  since: "Depuis la version {{version}}",
  dontShowAgain: "Ne plus afficher",
  items: {
    itemImages: {
      title: "Images des éléments de catégories et des taxons",
      description:
        "Lorsque l'enquête comporte des images pour les éléments des catégories ou pour les taxons (ajoutées dans Arena), elles sont affichées dans le formulaire : en miniatures ou en tuiles à côté des choix des attributs code, dans les résultats de la recherche de taxons et dans la carte du taxon sélectionné.\n\nTouchez une image pour l'agrandir et parcourir les autres images de l'élément, avec leur légende et leur crédit. Touchez-la à nouveau pour l'afficher en plein écran et zoomer. Pour les masquer, désactivez **Afficher les images des éléments** dans les paramètres.",
    },
    googleSignIn: {
      title: "Se connecter avec Google",
      description:
        "Dans **Connexion au serveur** (appuyez sur **Se connecter** sur la page d'accueil), vous pouvez maintenant vous connecter avec **Se connecter avec Google**, **Se connecter avec Microsoft** ou la connexion de votre organisation, si le serveur Arena le permet : la connexion se termine dans le navigateur web.\n\nSeuls les utilisateurs ayant un compte Arena peuvent se connecter ainsi : si vous êtes nouveau sur Arena, appuyez d'abord sur **Créer un compte**.",
    },
    geoTiffMaps: {
      title: "Cartes GeoTIFF",
      description:
        "Dans **Cartes hors ligne**, l'onglet **Cartes importées** (anciennement **Cartes PDF**) peut désormais aussi importer des fichiers **GeoTIFF**, p. ex. des orthophotos ou des feuilles de carte numérisées : utilisez **Importer une carte** et choisissez un fichier PDF ou GeoTIFF.\n\nLa carte s'affiche par-dessus la carte de base dans toutes les cartes de l'application, même sans connexion internet.",
    },
    mapLayers: {
      title: "Carte : zones d'intérêt et couches de carte",
      description:
        "La carte des enregistrements peut maintenant afficher les **zones d'intérêt** et les **couches de carte** (fichiers KML ou GeoJSON) définies dans l'enquête dans Arena, p. ex. limites administratives, aires protégées ou rivières.\n\nTouchez **Couches** pour les afficher ou les masquer : les couches sont regroupées par type (points d'échantillonnage, attributs de coordonnées, traces de position, zones d'intérêt, couches de carte).",
    },
    geoAttribute: {
      title: "Attribut géospatial : dessiner des polygones",
      description:
        "Les enquêtes peuvent désormais inclure des attributs **géospatiaux**. Dans le formulaire, touchez **Dessiner un polygone** et touchez la carte pour ajouter les points de la limite (ou, en la parcourant, utilisez **Ajouter la position actuelle**), puis appuyez sur **Arrêter**.\n\nTouchez un point pour le sélectionner et le déplacer, touchez un point milieu pour ajouter un nouveau point, puis **Enregistrer**. Le polygone peut aussi être téléchargé au format GeoJSON.",
    },
    offlineMaps: {
      title: "Cartes hors ligne",
      description:
        "Ouvrez **Cartes hors ligne** depuis le menu principal et utilisez **Ajouter une zone** pour télécharger la carte de votre zone d'intérêt avant d'aller sur le terrain : elle sera disponible même sans connexion internet.\n\nDans l'onglet **Cartes importées**, vous pouvez aussi importer des cartes PDF ou GeoTIFF géoréférencées : elles s'affichent par-dessus la carte de base.",
    },
    recordsMap: {
      title: "Enregistrements sur la carte",
      description:
        "Dans la liste des enregistrements, touchez le bouton **carte** en haut pour voir vos données sur la carte : les points d'échantillonnage (visités ou non), les positions enregistrées dans les attributs de coordonnées et les traces de position.\n\nUtilisez **Couches** pour choisir ce qui est affiché, et touchez un point pour voir ses détails et **Ouvrir** l'enregistrement.",
    },
    autoSync: {
      title: "Synchronisation automatique des données",
      description:
        "Activez **Synchronisation automatique** en bas de la liste des enregistrements (ou dans les **Paramètres**) : lorsque vous êtes connecté au serveur, les enregistrements nouveaux et modifiés sont envoyés automatiquement en arrière-plan, sans avoir à les envoyer manuellement.\n\nTouchez l'icône d'état de la synchronisation à côté pour suivre la progression ou pour **Synchroniser maintenant**.",
    },
    externalGps: {
      title: "Appareils GPS externes",
      description:
        "Utilisez un récepteur GPS Bluetooth (par ex. Bad Elf) pour des coordonnées plus précises : dans **Paramètres > Localisation et GPS**, ouvrez **Source GPS** et choisissez **Associer un nouvel appareil…**.\n\nAvec **Auto**, le GPS externe est utilisé dès qu'il est connecté, sinon le GPS interne de l'appareil.",
    },
  },
};
