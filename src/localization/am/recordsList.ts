export default {
  cloneRecords: {
    title: "ቅዳ",
    confirm: {
      message: "የተመረጡትን {{recordsCount}} መዝገቦች ወደ ዑደት {{cycle}} ይቅዱ?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "በመሣሪያው ላይ የገቡ ወይም በአካባቢው የተሻሻሉ መዝገቦች ብቻ ወደ ቀጣዩ ዑደት ሊቀዱ ይችላሉ",
    completeSuccessfully: "መዝገቦቹ በተሳካ ሁኔታ ወደ ዑደት {{cycle}} ተቀድተዋል!",
  },
  confirmFetchRecordFromServer: "መዝገብን ከአገልጋዩ ያውርዱ?",
  continueLastRecord: {
    title: "የመጨረሻውን መዝገብ ቀጥል",
    page: "ገጽ: {{page}}",
  },
  continueEditing: {
    title: "አርትዖት ይቀጥሉ",
    confirm: {
      message: "ካቆሙበት ቦታ አርትዖት ይቀጥሉ?",
    },
  },
  dateModifiedRemotely: "የርቀት ማሻሻያ ቀን",
  deleteRecordsConfirm: {
    title: "መዝገቦችን ሰርዝ",
    message: "የተመረጡትን መዝገቦች ይሰርዙ?",
  },
  duplicateKey: {
    title: "የተባዛ ቁልፍ",
    message: "ተመሳሳይ ቁልፍ ({{keyValues}}) ያለው ሌላ መዝገብ አስቀድሞ አለ።",
  },
  exportRecords: {
    title: "ላክ",
  },
  fetchRecord: "መዝገብ አውርድ",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "መዝገቦችን ማውረድ አይቻልም: ይህ ዳሰሳ በአሬና ሞባይል ላይ መታየት የለበትም",
      recordsDownloadNotAllowed: "መዝገቦችን ከአሬና አገልጋይ ማውረድ አይፈቀድም",
    },
  },
  filters: {
    toSend: "የሚላኩ ({{total}})",
    withErrors: "ስህተት ያለባቸው ({{total}})",
    modifiedToday: "ዛሬ የተቀየሩ ({{total}})",
  },
  importRecordsFromFile: {
    title: "አስገባ",
    confirmMessage: "መዝገቦችን ከተመረጠው ፋይል ያስገቡ\n{{fileName}}?",
    invalidFileType: "ልክ ያልሆነ የፋይል አይነት (.zip ይጠበቃል)",
    overwriteExistingRecords: "ያሉትን መዝገቦች ይተኩ",
    selectFile: "ፋይል ይምረጡ",
  },
  importCompleteSuccessfully:
    "የመዝገብ ማስገባት በተሳካ ሁኔታ ተጠናቋል!\n- {{processedRecords}} መዝገቦች ተስተናግደዋል\n- {{insertedRecords}} መዝገቦች ገብተዋል\n- {{updatedRecords}} መዝገቦች ተዘምነዋል",
  importFailed: "የመዝገብ ማስገባት አልተሳካም: {{details}}",
  loadStatus: {
    title: "የተጫነ",
    C: "የተሟላ",
    P: "ከፋይሎች በስተቀር (ከፊል)",
    S: "ማጠቃለያ ብቻ",
  },
  noRecordsMatchingFilters: "ከተመረጡት ማጣሪያዎች ጋር የሚዛመዱ መዝገቦች የሉም",
  origin: {
    title: "ምንጭ",
    L: "አካባቢያዊ",
    R: "የርቀት",
  },
  owner: "ባለቤት",
  readOnly: "ለንባብ ብቻ",
  readOnlyOfAnotherUserGroup:
    "የሌላ የተጠቃሚ ቡድን መዝገብ፦ ማየት ወይም መቅዳት ይቻላል፣ ማርትዕ ግን አይቻልም",
  readOnlyRole: "በዚህ ቅኝት ውስጥ ያለዎት ሚና መዝገቦቹን ማየት ይፈቅዳል፣ ማርትዕ ግን አይፈቅድም",
  recordHasErrorsOrWarningsTooltip: "መዝገቡ {{count}} {{itemsTypeText}} አለው",
  recordType: {
    all: "ሁሉም መዝገቦች",
    local: "በመሣሪያው ላይ ያሉ መዝገቦች",
  },
  revalidateRecords: {
    title: "እንደገና አረጋግጥ",
    allRecordsTitle: "ሁሉንም መዝገቦች እንደገና አረጋግጥ",
    confirm: {
      message:
        "ለተመረጡት {{recordsCount}} መዝገቦች ማረጋገጫን እንደገና ያስሉ? መዝገብን ሲያርትዑ ማግኘት የማይችሏቸው ስህተቶች ወይም ማስጠንቀቂያዎች ካሳየ ይህን ይጠቀሙ።",
    },
    completeSuccessfully: "መዝገቦቹ በተሳካ ሁኔታ እንደገና ተረጋግጠዋል!",
  },
  sendData: {
    error: {
      generic: "መረጃውን ወደ አገልጋዩ መላክ አይቻልም: {{details}}",
      surveyNotVisibleInMobile: "የአሁኑ ዳሰሳ በአሬና ሞባይል ላይ መታየት የለበትም",
      recordsUploadNotAllowed: "ወደ አገልጋዩ መዝገቦችን መስቀል አይፈቀድም",
      recordsWithErrorsUploadNotAllowed:
        "የማረጋገጫ ስህተቶች ያሉባቸውን መዝገቦች ወደ አገልጋዩ መስቀል አይፈቀድም",
    },
  },
  uploadState: {
    title: "ተልኳል",
    notUploaded: "ገና አልተላከም",
    modifiedAfterUpload: "ከተላከ በኋላ ተቀይሯል",
    uploaded: "ወደ አገልጋዩ ተልኳል",
  },
};
