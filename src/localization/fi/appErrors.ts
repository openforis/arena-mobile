export default {
  generic: "Odottamaton virhe: {{text}}",
  fileSharingNotAvailable: "Tiedoston jakaminen ei ole käytettävissä",
  notEnoughDiskSpace:
    "Ei tarpeeksi vapaata levytilaa (tarvitaan vielä {{requiredSpace}})",
  dataImport: {
    importFromMobileNotAllawed:
      "Tietojen tuonti Arena Mobilesta ei ole sallittu",
    invalidNodeInRecord:
      'Virheellinen solmu tietueessa "{{recordUuid}}", solmu "{{nodeUuid}}" solmumäärittelyllä "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound:
      "Tuontitiedostosta ei löytynyt tietueita tai tiedostomuoto on väärä",
    recordOwnedByAnotherUser:
      'Tietuetta "{{recordKeyValues}}" ei voi päivittää, koska se kuuluu toiselle käyttäjälle',
  },
  // errors thrown by arena-core (SystemError keys)
  expression: {
    identifierNotFound: 'Attribuuttia tai entiteettiä "{{name}}" ei löydy',
    invalidAttributeValuePropertyName:
      "Virheellinen attribuutin arvon ominaisuus: {{attributeName}}.{{propName}}",
    invalidCategoryName: "Virheellinen luokan nimi: {{name}}",
    invalidCategoryExtraProp:
      "Virheellinen luokan lisäominaisuus: {{propName}}",
    invalidTaxonomyName: "Virheellinen taksonomian nimi: {{name}}",
    invalidTaxonomyExtraProp:
      "Virheellinen taksonomian lisäominaisuus: {{propName}}",
    undefinedFunction: "Määrittelemätön funktio: {{name}}",
  },
  record: {
    updateSelfAndDependentsDefaultValues:
      'Virhe laskettaessa kohteen "{{nodeDefName}}" oletusarvoa ({{expressions}}): {{details}}',
    updateSelfAndDependentsFileNames:
      'Virhe laskettaessa kohteen "{{nodeDefName}}" tiedostonimeä ({{expressions}}): {{details}}',
  },
};
