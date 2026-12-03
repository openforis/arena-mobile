export default {
  generic: "Kesalahan tak terduga: {{text}}",
  fileSharingNotAvailable: "Berbagi file tidak tersedia",
  notEnoughDiskSpace:
    "Tidak cukup ruang disk (diperlukan {{requiredSpace}} lagi)",
  dataImport: {
    importFromMobileNotAllawed: "Impor data dari Arena Mobile tidak diizinkan",
    invalidNodeInRecord:
      'Node tidak valid pada data isian "{{recordUuid}}", node "{{nodeUuid}}" dengan definisi node "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "Tidak ada data isian yang ditemukan di file impor atau format file salah",
    recordOwnedByAnotherUser:
      'Data isian "{{recordKeyValues}}" tidak dapat diperbarui karena dimiliki oleh pengguna lain',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Atribut atau entitas "{{name}}" tidak ditemukan',
    invalidAttributeValuePropertyName:
      "Properti nilai atribut tidak valid: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Nama kategori tidak valid: {{name}}",
    invalidCategoryExtraProp:
      "Properti tambahan kategori tidak valid: {{propName}}",
    invalidTaxonomyName: "Nama taksonomi tidak valid: {{name}}",
    invalidTaxonomyExtraProp:
      "Properti tambahan taksonomi tidak valid: {{propName}}",
    undefinedFunction: "Fungsi tidak terdefinisi: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Kesalahan saat mengevaluasi nilai default "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Kesalahan saat mengevaluasi nama file "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
