export default {
  generic: "Erreur inattendue : {{text}}",
  fileSharingNotAvailable: "Le partage de fichiers n'est pas disponible",
  notEnoughDiskSpace:
    "Espace disque insuffisant ({{requiredSpace}} supplémentaires sont nécessaires)",
  dataImport: {
    importFromMobileNotAllawed:
      "Importation de données depuis Arena Mobile non autorisée",
    invalidNodeInRecord: `Nœud invalide dans l'enregistrement "{{recordUuid}}", nœud "{{nodeUuid}}" avec la définition de nœud "{{nodeDefName}}" (uuid "{{nodeDefUuid}}") : {{details}}`,
    noRecordsFound:
      "Aucun enregistrement trouvé dans le fichier d'importation ou format de fichier incorrect",
    recordOwnedByAnotherUser: `Impossible de mettre à jour l'enregistrement "{{recordKeyValues}}" car il appartient à un autre utilisateur`,
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: "Attribut ou entité « {{name}} » introuvable",
    invalidAttributeValuePropertyName:
      "Propriété de valeur d'attribut non valide : {{attributeName}}.{{propName}}",
    invalidCategoryName: "Nom de catégorie non valide : {{name}}",
    invalidCategoryExtraProp:
      "Propriété supplémentaire de catégorie non valide : {{propName}}",
    invalidTaxonomyName: "Nom de taxonomie non valide : {{name}}",
    invalidTaxonomyExtraProp:
      "Propriété supplémentaire de taxonomie non valide : {{propName}}",
    undefinedFunction: "Fonction non définie : {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      "Erreur lors de l'évaluation de la valeur par défaut de « {{nodeDefName}} » ({{expressions}}) : {{details}}",
    updateSelfAndDependentsFileNames:
      "Erreur lors de l'évaluation du nom de fichier de « {{nodeDefName}} » ({{expressions}}) : {{details}}",
  },
};
