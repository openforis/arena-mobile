export default {
  cloneRecords: {
    title: "Klon",
    confirm: {
      message:
        "Klonas de valda {{recordsCount}} posterna till cykel {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Endast poster som importerats till enheten eller ändrats lokalt kan klonas till nästa cykel",
    completeSuccessfully: "Poster har klonats till cykel {{cycle}}!",
  },
  confirmFetchRecordFromServer: "Hämta post från servern?",
  continueLastRecord: {
    title: "Fortsätt med senaste posten",
    page: "Sida: {{page}}",
  },
  continueEditing: {
    title: "Fortsätt redigera",
    confirm: {
      message: "Fortsätta redigera där du slutade?",
    },
  },
  dateModifiedRemotely: "Datum ändrat på distans",
  deleteRecordsConfirm: {
    title: "Ta bort poster",
    message: "Ta bort de valda posterna?",
  },
  duplicateKey: {
    title: "Duplicerad nyckel",
    message: `En annan post med samma nyckel ({{keyValues}}) finns redan.`,
  },
  exportRecords: {
    title: "Exportera",
  },
  fetchRecord: "Hämta post",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Kan inte hämta poster: denna undersökning ska inte vara synlig i Arena Mobile",
      recordsDownloadNotAllowed:
        "Att hämta poster från Arena-servern är inte tillåtet",
    },
  },
  filters: {
    toSend: "Att skicka ({{total}})",
    withErrors: "Med fel ({{total}})",
    modifiedToday: "Ändrade idag ({{total}})",
  },
  importRecordsFromFile: {
    title: "Importera",
    confirmMessage: `Importera poster från vald fil
  {{fileName}}?`,
    invalidFileType: "Ogiltig filtyp (förväntades .zip)",
    overwriteExistingRecords: "Skriv över befintliga poster",
    selectFile: "Välj fil",
  },
  importCompleteSuccessfully: `Import av poster slutförd!
  - {{processedRecords}} poster behandlade
  - {{insertedRecords}} poster infogade
  - {{updatedRecords}} poster uppdaterade`,
  importFailed: "Import av poster misslyckades: {{details}}",
  loadStatus: {
    title: "Laddad",
    C: "Komplett",
    P: "Delvis (utan filer)",
    S: "Endast sammanfattning",
  },
  noRecordsMatchingFilters: "Inga poster matchar de valda filtren",
  origin: { title: "Ursprung", L: "Lokal", R: "Fjärr" },
  owner: "Ägare",
  readOnly: "Skrivskyddad",
  readOnlyOfAnotherUserGroup:
    "Post från en annan användargrupp: den kan visas eller klonas, men inte redigeras",
  readOnlyRole:
    "Din roll i denna undersökning gör det möjligt att visa posterna, men inte att redigera dem",
  recordHasErrorsOrWarningsTooltip: "Posten har {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Alla poster",
    local: "Poster på enheten",
  },
  revalidateRecords: {
    title: "Validera om",
    allRecordsTitle: "Validera om alla poster",
    confirm: {
      message:
        "Beräkna om valideringen för de valda {{recordsCount}} posterna? Använd detta om en post visar fel eller varningar som du inte kan hitta när du redigerar den.",
    },
    completeSuccessfully: "Poster har validerats om!",
  },
  sendData: {
    error: {
      generic: "Kan inte skicka data till servern: {{details}}",
      surveyNotVisibleInMobile:
        "Den aktuella undersökningen ska inte vara synlig i Arena Mobile",
      recordsUploadNotAllowed:
        "Det är inte tillåtet att ladda upp poster till servern",
      recordsWithErrorsUploadNotAllowed:
        "Det är inte tillåtet att ladda upp poster med valideringsfel till servern",
    },
  },
  uploadState: {
    title: "Skickad",
    notUploaded: "Inte skickad än",
    modifiedAfterUpload: "Ändrad efter sändning",
    uploaded: "Skickad till servern",
  },
};
