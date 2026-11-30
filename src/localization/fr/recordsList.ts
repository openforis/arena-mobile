export default {
  cloneRecords: {
    title: "Cloner",
    confirm: {
      message:
        "Cloner les {{recordsCount}} enregistrements sélectionnés dans le cycle {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Seuls les enregistrements importés sur l'appareil ou modifiés localement peuvent être clonés dans le cycle suivant",
    completeSuccessfully:
      "Enregistrements clonés avec succès dans le cycle {{cycle}}!",
  },
  confirmFetchRecordFromServer:
    "Récupérer l'enregistrement depuis le serveur ?",
  continueLastRecord: {
    title: "Continuer le dernier enregistrement",
    page: "Page : {{page}}",
  },
  continueEditing: {
    title: "Continuer l'édition",
    confirm: {
      message: "Continuer l'édition là où vous vous êtes arrêté(e) ?",
    },
  },
  dateModifiedRemotely: "Date de modification à distance",
  deleteRecordsConfirm: {
    title: "Supprimer les enregistrements",
    message: "Supprimer les enregistrements sélectionnés?",
  },
  duplicateKey: {
    title: "Clé dupliquée",
    message:
      "Un autre enregistrement avec la même clé ({{keyValues}}) existe déjà.",
  },
  exportRecords: {
    title: "Exporter",
  },
  fetchRecord: "Récupérer l'enregistrement",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Impossible de récupérer les enregistrements : cette enquête ne devrait pas être visible dans Arena Mobile",
      recordsDownloadNotAllowed:
        "La récupération des enregistrements depuis le serveur Arena n'est pas autorisée",
    },
  },
  filters: {
    toSend: "À envoyer ({{total}})",
    withErrors: "Avec erreurs ({{total}})",
    modifiedToday: "Modifiés aujourd'hui ({{total}})",
  },
  importRecordsFromFile: {
    title: "Importer",
    confirmMessage:
      "Importer les enregistrements depuis le fichier sélectionné\n{{fileName}}?",
    invalidFileType: "Type de fichier non valide (attendu: .zip)",
    overwriteExistingRecords: "Remplacer les enregistrements existants",
    selectFile: "Sélectionner un fichier",
  },
  importCompleteSuccessfully:
    "Importation des enregistrements terminée avec succès!\n- {{processedRecords}} enregistrements traités\n- {{insertedRecords}} enregistrements insérés\n- {{updatedRecords}} enregistrements mis à jour",
  importFailed: "Échec de l'importation des enregistrements: {{details}}",
  loadStatus: {
    title: "Chargé",
    C: "Complet",
    P: "Partiel (sans fichiers)",
    S: "Résumé uniquement",
  },
  noRecordsMatchingFilters:
    "Aucun enregistrement ne correspond aux filtres sélectionnés",
  origin: {
    title: "Origine",
    L: "Local",
    R: "Distant",
  },
  owner: "Propriétaire",
  readOnly: "Lecture seule",
  readOnlyOfAnotherUserGroup:
    "Enregistrement d'un autre groupe d'utilisateurs : il peut être consulté ou cloné, mais pas modifié",
  readOnlyRole:
    "Votre rôle dans ce formulaire permet de consulter les enregistrements, mais pas de les modifier",
  recordHasErrorsOrWarningsTooltip:
    "L'enregistrement a {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Tous les enregistrements",
    local: "Enregistrements sur l'appareil",
  },
  revalidateRecords: {
    title: "Revalider",
    allRecordsTitle: "Revalider tous les enregistrements",
    confirm: {
      message:
        "Recalculer la validation pour les {{recordsCount}} enregistrements sélectionnés ? Utilisez cette option si un enregistrement affiche des erreurs ou des avertissements que vous ne trouvez pas en le modifiant.",
    },
    completeSuccessfully: "Enregistrements revalidés avec succès !",
  },
  sendData: {
    error: {
      generic: "Impossible d'envoyer les données au serveur : {{details}}",
      surveyNotVisibleInMobile:
        "L'enquête actuelle ne devrait pas être visible dans Arena Mobile",
      recordsUploadNotAllowed:
        "Le téléchargement des enregistrements sur le serveur n'est pas autorisé",
      recordsWithErrorsUploadNotAllowed:
        "Le téléchargement des enregistrements avec des erreurs de validation sur le serveur n'est pas autorisé",
    },
  },
  uploadState: {
    title: "Envoyé",
    notUploaded: "Pas encore envoyé",
    modifiedAfterUpload: "Modifié après l'envoi",
    uploaded: "Envoyé au serveur",
  },
};
