export default {
  generic: "Neočekivana greška: {{text}}",
  fileSharingNotAvailable: "Dijeljenje fajlova nije dostupno",
  notEnoughDiskSpace:
    "Nema dovoljno slobodnog prostora na disku (potrebno je još {{requiredSpace}})",
  dataImport: {
    importFromMobileNotAllawed:
      "Uvoz podataka iz aplikacije Arena Mobile nije dozvoljen",
    invalidNodeInRecord:
      'Neispravan čvor u zapisu "{{recordUuid}}", čvor "{{nodeUuid}}" sa definicijom čvora "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "U fajlu za uvoz nije pronađen nijedan zapis ili je format fajla pogrešan",
    recordOwnedByAnotherUser:
      'Nije moguće ažurirati zapis "{{recordKeyValues}}" jer je njegov vlasnik drugi korisnik',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Atribut ili entitet "{{name}}" nije pronađen',
    invalidAttributeValuePropertyName:
      "Neispravno svojstvo vrijednosti atributa: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Neispravan naziv kategorije: {{name}}",
    invalidCategoryExtraProp:
      "Neispravno dodatno svojstvo kategorije: {{propName}}",
    invalidTaxonomyName: "Neispravan naziv taksonomije: {{name}}",
    invalidTaxonomyExtraProp:
      "Neispravno dodatno svojstvo taksonomije: {{propName}}",
    undefinedFunction: "Nedefinisana funkcija: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Greška pri izračunavanju podrazumijevane vrijednosti za "{{nodeDefName}}" ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Greška pri izračunavanju naziva fajla za "{{nodeDefName}}" ({{expressions}}): {{details}}',
  },
};
