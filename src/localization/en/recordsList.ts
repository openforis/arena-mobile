export default {
  cloneRecords: {
    title: "Clone",
    confirm: {
      message:
        "Clone the selected {{recordsCount}} records into cycle {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Only records imported in device or modified locally can be cloned",
    completeSuccessfully: "Records cloned successfully into cycle {{cycle}}!",
  },
  confirmFetchRecordFromServer: "Fetch record from server?",
  continueLastRecord: {
    title: "Continue last record",
    lastEditWithPage: "Last edit: {{date}} · {{page}}",
  },
  continueEditing: {
    title: "Continue editing",
    confirm: {
      message: "Continue editing where you left off?",
    },
  },
  dateModifiedRemotely: "Date modified remotely",
  deleteRecordsConfirm: {
    title: "Delete records",
    message: "Delete the selected records?",
  },
  duplicateKey: {
    title: "Duplicate key",
    message: `Another record with the same key ({{keyValues}}) already exists.`,
  },
  exportRecords: {
    title: "Export",
  },
  fetchRecord: "Fetch record",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Cannot fetch records: this survey should not be visible in Arena Mobile",
      recordsDownloadNotAllowed:
        "Fetching records from Arena server not allowed",
    },
  },
  filters: {
    toSend: "To send ({{total}})",
    withErrors: "With errors ({{total}})",
    modifiedToday: "Modified today ({{total}})",
  },
  importRecordsFromFile: {
    title: "Import",
    confirmMessage: `Import records from selected file
{{fileName}}?`,
    invalidFileType: "Invalid file type (expected .zip)",
    overwriteExistingRecords: "Overwrite existing records",
    selectFile: "Select file",
  },
  importCompleteSuccessfully: `Records import complete successfully!
- {{processedRecords}} records processed
- {{insertedRecords}} records inserted
- {{updatedRecords}} records updated`,
  importFailed: "Records import failed: {{details}}",
  loadStatus: {
    title: "Loaded",
    C: "Complete",
    P: "Partial (without files)",
    S: "Only summary",
  },
  noRecordsMatchingFilters: "No records matching the selected filters",
  origin: { title: "Origin", L: "Local", R: "Remote" },
  owner: "Owner",
  readOnly: "Read-only",
  readOnlyOfAnotherUserGroup:
    "Record of another user group: it can be viewed or cloned, but not edited",
  readOnlyRole:
    "Your role in this survey allows viewing the records, but not editing them",
  recordHasErrorsOrWarningsTooltip: "Record has {{count}} {{itemsTypeText}}",
  recordType: {
    all: "All records",
    local: "Records in device",
  },
  revalidateRecords: {
    title: "Revalidate",
    allRecordsTitle: "Revalidate all records",
    confirm: {
      message: `Recompute validation for the selected {{recordsCount}} records?  
Use this if a record shows errors or warnings that you can't find when editing it.`,
    },
    completeSuccessfully: "Records revalidated successfully!",
  },
  sendData: {
    error: {
      generic: "Cannot send data to the server: {{details}}",
      surveyNotVisibleInMobile:
        "the current survey should not be visible in Arena Mobile",
      recordsUploadNotAllowed: "uploading records to the server not allowed",
      recordsWithErrorsUploadNotAllowed: `uploading records with validation errors to the server not allowed`,
    },
  },
  uploadState: {
    title: "Sent",
    notUploaded: "Not sent yet",
    modifiedAfterUpload: "Modified after sending",
    uploaded: "Sent to the server",
  },
};
