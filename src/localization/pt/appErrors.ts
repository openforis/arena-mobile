export default {
  generic: "Erro inesperado: {{text}}",
  fileSharingNotAvailable: "Compartilhamento de arquivos não está disponível",
  notEnoughDiskSpace:
    "Espaço em disco insuficiente (são necessários mais {{requiredSpace}})",
  dataImport: {
    importFromMobileNotAllawed:
      "Importação de dados a partir do Arena Mobile não permitida",
    invalidNodeInRecord:
      'Nó inválido no registo "{{recordUuid}}", nó "{{nodeUuid}}" com definição de nó "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "Não foram encontrados registos no ficheiro de importação ou o formato do ficheiro está incorreto",
    recordOwnedByAnotherUser:
      'Não é possível atualizar o registo "{{recordKeyValues}}" porque pertence a outro utilizador',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Atributo ou entidade "{{name}}" não encontrado',
    invalidAttributeValuePropertyName:
      "Propriedade de valor de atributo inválida: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Nome de categoria inválido: {{name}}",
    invalidCategoryExtraProp:
      "Propriedade extra de categoria inválida: {{propName}}",
    invalidTaxonomyName: "Nome de taxonomia inválido: {{name}}",
    invalidTaxonomyExtraProp:
      "Propriedade extra de taxonomia inválida: {{propName}}",
    undefinedFunction: "Função não definida: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Erro ao avaliar o valor padrão de "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Erro ao avaliar o nome do arquivo de "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
