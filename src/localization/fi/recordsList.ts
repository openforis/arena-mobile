export default {
  cloneRecords: {
    title: "Kloonaa",
    confirm: {
      message:
        "Kloonataanko valitut {{recordsCount}} tietuetta jaksoon {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Vain laitteeseen tuodut tai paikallisesti muokatut tietueet voidaan kloonata seuraavaan sykliin",
    completeSuccessfully: "Tietueet kloonattu onnistuneesti jaksoon {{cycle}}!",
  },
  confirmFetchRecordFromServer: "Haetaanko tietue palvelimelta?",
  continueLastRecord: {
    title: "Jatka viimeisintä tietuetta",
    page: "Sivu: {{page}}",
  },
  continueEditing: {
    title: "Jatka muokkausta",
    confirm: {
      message: "Jatketaanko muokkausta siitä, mihin jäit?",
    },
  },
  dateModifiedRemotely: "Muokkauspäivä etänä",
  deleteRecordsConfirm: {
    title: "Poista tietueet",
    message: "Poistetaanko valitut tietueet?",
  },
  duplicateKey: {
    title: "Avain on kahtena",
    message: `Toinen tietue samalla avaimella ({{keyValues}}) on jo olemassa.`,
  },
  exportRecords: {
    title: "Vie",
  },
  fetchRecord: "Hae tietue",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Tietueita ei voi hakea: tämän kyselyn ei pitäisi näkyä Arena Mobile -sovelluksessa",
      recordsDownloadNotAllowed:
        "Tietueiden haku Arena-palvelimelta ei ole sallittua",
    },
  },
  filters: {
    toSend: "Lähetettävät ({{total}})",
    withErrors: "Virheelliset ({{total}})",
    modifiedToday: "Muokattu tänään ({{total}})",
  },
  importRecordsFromFile: {
    title: "Tuo",
    confirmMessage: `Tuodaanko tietueet valitusta tiedostosta
  {{fileName}}?`,
    invalidFileType: "Virheellinen tiedostotyyppi (oletus .zip)",
    overwriteExistingRecords: "Ylikirjoita olemassa olevat tietueet",
    selectFile: "Valitse tiedosto",
  },
  importCompleteSuccessfully: `Tietueiden tuonti onnistui!
  - {{processedRecords}} tietuetta käsitelty
  - {{insertedRecords}} tietuetta lisätty
  - {{updatedRecords}} tietuetta päivitetty`,
  importFailed: "Tietueiden tuonti epäonnistui: {{details}}",
  loadStatus: {
    title: "Ladattu",
    C: "Valmis",
    P: "Osittainen (ilman tiedostoja)",
    S: "Vain yhteenveto",
  },
  noRecordsMatchingFilters:
    "Valittuja suodattimia vastaavia tietueita ei löydy",
  origin: { title: "Alkuperäinen", L: "Paikallinen", R: "Palvelin" },
  owner: "Omistaja",
  readOnly: "Vain luku",
  readOnlyOfAnotherUserGroup:
    "Toisen käyttäjäryhmän tietue: sitä voi katsella tai kloonata, mutta ei muokata",
  readOnlyRole:
    "Roolisi tässä kyselyssä sallii tietueiden katselun, mutta ei niiden muokkaamista",
  recordHasErrorsOrWarningsTooltip: "Tietueessa on {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Kaikki tietueet",
    local: "Laitteessa olevat tietueet",
  },
  revalidateRecords: {
    title: "Validoi uudelleen",
    allRecordsTitle: "Validoi kaikki tietueet uudelleen",
    confirm: {
      message:
        "Lasketaanko validointi uudelleen valituille {{recordsCount}} tietueelle? Käytä tätä, jos tietue näyttää virheitä tai varoituksia, joita et löydä sitä muokatessasi.",
    },
    completeSuccessfully: "Tietueet validoitu uudelleen onnistuneesti!",
  },
  sendData: {
    error: {
      generic: "Tietoja ei voi lähettää palvelimelle: {{details}}",
      surveyNotVisibleInMobile:
        "نظرسنجی فعلی نباید در آرنا موبایل قابل مشاهده باشد",
      recordsUploadNotAllowed:
        "Tietueiden lataaminen palvelimelle ei ole sallittua",
      recordsWithErrorsUploadNotAllowed:
        "Tietueiden, joissa on validointivirheitä, lataaminen palvelimelle ei ole sallittua",
    },
  },
  uploadState: {
    title: "Lähetetty",
    notUploaded: "Ei vielä lähetetty",
    modifiedAfterUpload: "Muokattu lähettämisen jälkeen",
    uploaded: "Lähetetty palvelimelle",
  },
};
