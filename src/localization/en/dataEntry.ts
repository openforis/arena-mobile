import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "This record belongs to another user group: it can only be viewed. Clone it to edit it",
  autoSync: {
    checkbox: "Auto sync",
    synced: "Auto-synced {{count}} record",
    synced_other: "Auto-synced {{count}} records",
    statusLabel: "Sync status:",
    statusTitle: "Sync status",
    syncInProgressToast:
      "Auto-sync is in progress. Please wait for it to finish before sending data manually.",
    batteryDataWarning: "May increase battery and data usage when not on Wi-Fi",
    syncNow: "Sync now",
    recordSyncInProgress:
      "This record is being synchronized with the server. Please wait a moment",
    status: {
      syncedTooltip: "All records are synchronized with the server",
      pendingTooltip:
        "Some records still need to be synchronized. They will be sent automatically",
      errorTooltip:
        "Some records have synchronization errors and need your attention. Open 'Send data' to resolve them",
      needsManualFixTooltip:
        "Some records can't be synchronized until you fix them (e.g. missing key values, same keys as a record already on the server when merging isn't allowed, or no longer in the entry step). Check their sync status in the records list",
      mergeWithSameKeysNotAllowedNote:
        "Some records have the same key(s) as a record already on the server, and merging them is not allowed for this survey. If they are different records, change their key values; if they are the same record, contact the survey administrator.",
      syncingTooltip: "Synchronizing records...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "Sync status not checked yet. Use 'Check status' to verify it",
      offlineTooltip:
        "No internet connection. Auto-sync will resume once you're back online",
      authErrorTooltip:
        "Your session with the server has expired. Log in again to resume auto-sync",
      checkErrorTooltip:
        "Couldn't check the sync status due to a server error. Try again",
      noCandidatesMessage: "Nothing to send right now",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "Nodes will no longer apply",
    message: `The following nodes will no longer apply:  
  
{{attributeNames}}  
  
Their values will be cleared.  
Continue?`,
  },
  confirmGoToListOfRecords: `Go to list of records?

(all changes already saved)`,
  checkStatus: "Check status",
  closestSamplingPoint: {
    findClosestSamplingPoint: "Find closest sampling point",
    findingClosestSamplingPoint: "Finding closest sampling point",
    minDistanceItemFound: "Item found at a distance of {{minDistance}}m",
    minDistanceItemFound_other: "Items found at a distance of {{minDistance}}m",
    useSelectedItem: "Use selected item",
  },
  confirmDeleteSelectedItems: {
    message: "Delete the selected items?",
  },
  confirmDeleteValue: {
    message: "Delete this value?",
  },
  confirmOverwriteValue: {
    message: "Overwrite existing value?",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message: `If you continue, some enumerated entities ({{entityDefs}}) will be re-enumerated, deleting the existing values inserted into them (if any).  
  
Update the enumerated entities?`,
    title: "Update enumerated entities",
  },
  createRecordError: "Error creating new record: {{error}}",
  userGroupNotReady: {
    title: "User information not ready",
    message: `Your user group information hasn't been fetched from the server yet. This survey has attributes that are pre-filled based on your user group, so creating the record now could leave them empty or incorrect.

Do you want to fetch it again from the server?`,
    fetchAgain: "Fetch again",
    stillNotReady:
      "Could not fetch your user group information from the server. Record not created.",
  },
  updateAttributeError: "Error updating value: {{error}}",
  cycle: "Cycle",
  cycleForNewRecords: "Cycle for new records:",
  dataExport: {
    confirm: {
      title: "Confirm export data",
      message: `Records to export:
{{recordsCountSummary}}`,
      selectOptions: `Select export options:`,
    },

    error: "Error exporting data. Details: {{details}}",
    exportedSuccessfullyButFilesMissing: `Data exported successfully but {{missingFiles}} files/images are missing or broken.
Please check your records and check also records on the server`,
    exportingData: "Exporting data...",
    uploadBatch: "Part {{batch}} of {{batchCount}}",
    exportToCsv: "Export to CSV",
    mergeConflictingRecords: "Merge conflicting records",
    mergeWithSameKeysNotAllowed:
      "Merging records with the same key(s) is not allowed for this survey, so records with conflicting keys won't be sent. If they are different records, change their key values; if they are the same record, contact the survey administrator.",
    mergeSameRecordConflictConfirm: {
      title: "Merge records edited on both devices",
      message: `{{count}} record(s) were also modified on the server since this device last synced them.

Merging will combine your changes with the server's changes: for each field, the most recently edited value will be kept, and any new sections added on either device will be kept.

This cannot be previewed beforehand. Swipe to confirm and continue.`,
    },
    noRecordsInDeviceToExport: "No records in the device to export",
    onlyNewOrUpdatedRecords: "Export only new or updated records",
    recordsMergedMessage: `The following records have been merged with the newer version already on the server:
{{recordsList}}

The merged version of those records has been fetched automatically.`,
    onlyRecordsInRemoteServerCanBeImported:
      "Only records already in remote server or records that have been updated remotely can be imported",
    option: {
      [FlatDataExportOption.addCycle]: "Add cycle",
      [FlatDataExportOption.includeAncestorAttributes]: "Ancestor attributes",
      [FlatDataExportOption.includeCategoryItemsLabels]:
        "Category items labels",
      [FlatDataExportOption.includeFiles]: "File attributes",
      [FlatDataExportOption.includeTaxonScientificName]:
        "Taxon scientific name",
    },
    selectTarget: "Select export target",
    selectTargetMessage: `Select the target of the export:`,
    shareExportedFile: "Share exported file",
    target: {
      remote: "Remote server",
      local: "Local folder (Download)",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "Export without missing files",
      title: "Missing files",
      message: `The following records have missing files and will be exported without them:\n{{recordsList}}\n\nDo you want to proceed anyway?`,
    },
    title: "Export data",
  },
  editNodeDef: "Edit {{nodeDef}}",
  viewNodeDef: "View {{nodeDef}}",
  errorFetchingRecordsSyncStatus: `Error fetching records from server.

Check connection settings.

Details: {{details}}`,
  errorGeneratingRecordsExportFile:
    "Error generating records export file: {{details}}",
  errorLoadingRecords: "Error loading records: {{details}}",
  exportNewOrUpdatedRecords: "Export new or updated records",
  formLanguage: "Form language:",
  node: {
    cannotAddMoreItems: {
      maxCountReached: `Cannot add more items: 
max count reached`,
    },
    cannotDeleteNode: {
      noNodeFound: "Cannot delete node: no node found",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "Cannot update value: no node found",
    },
  },
  entityListColumns: {
    button: "Columns",
    hideAll: "Hide all",
    keys: "Key attributes",
    other: "Other attributes",
    reset: "Default",
    showAll: "Show all",
    summary: "Summary attributes",
    title: "Visible columns",
  },
  noEntitiesDefined: "No entities defined",
  goToDataEntry: "Go to data entry",
  goToListOfRecords: "Go to list of records",
  gpsLockingEnabledWarning: "Warning: GPS locking enabled!",
  listOfRecords: "Records",
  localBackup: "Local backup",
  newRecord: "New record",
  newRecordShort: "New",
  noRecordsFound: "No records found",
  options: "Options",
  recordEditor: "Record editor",
  recordCompletion: {
    shortDescription: "{{percent}}% completed",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "Show values from previous cycle",
      message: "Select previous cycle:",
      cycleItem: "Cycle {{cycleLabel}}",
    },
    foundMessage: "Record in previous cycle found!",
    notFoundMessage:
      "Record in cycle {{cycle}} with keys {{keyValues}} not found",
    confirmFetchRecordInCycle: `Record in cycle {{cycle}} with keys {{keyValues}} not fully loaded.
Download it from the server?`,
    confirmSyncRecordsSummaryAndTryAgain: `$t(dataEntry:recordInPreviousCycle.notFoundMessage).
Fetch the list of records from the server and try again?`,
    fetchError: "Error fetching record in previous cycle: {{details}}",
    multipleRecordsFound:
      "Multiple records with keys {{keyValues}} found in cycle {{cycle}}",
    valuePanelHeader: "Value in cycle {{prevCycle}}",
  },
  recordStatus: {
    new: "new",
    updated: "updated",
    conflicting: "conflicting",
    conflictingModifiedRemotely: "modified on both device and server",
    withValidationErrors: "with validation errors",
  },
  sendData: "Send data",
  showOnlyLocalRecords: "Show only local records",
  syncedOn: "Synced on",
  syncStatusHeader: "Status",
  syncStatus: {
    conflictingKeys: "Record with same key(s) already exists",
    deviceDateBehindServer:
      "Not uploaded: device date is behind the server (set the correct date and time, then edit the record again)",
    keysNotSpecified: `Key(s) not specified`,
    new: "New (not uploaded yet)",
    notModified: "Not modified (no changes to upload)",
    modifiedLocally: "Modified locally",
    modifiedLocallyAndRemotely:
      "Modified both locally and in remote server (conflict)",
    modifiedRemotely: "Modified in remote server",
    notInEntryStepAnymore:
      "Not in entry step anymore (in cleansing or analysis step)",
  },
  processingData: {
    title: "Processing data",
  },
  uploadingData: {
    title: "Uploading data",
    size: "File size: {{size}}",
    speed: "Upload speed: {{speed}}/s",
    eta: "Estimated time left: {{eta}}",
  },
  validationReport: {
    title: "Validation report",
    noErrorsFound: "Kudos, no errors found!",
  },

  viewModeLabel: "View mode",
  viewMode: {
    form: "Form",
    oneNode: "One node",
  },

  code: {
    selectItem: "Select item",
    selectItem_other: "Select items",
  },
  coordinate: {
    longPressMarkerToMove: "Long press the marker to move it",
    saveNewPosition: "Save new position",
    accuracy: "Accuracy (m)",
    altitude: "Altitude (m)",
    altitudeAccuracy: "Altitude accuracy (m)",
    angleToTargetLocation: "Angle to target",
    confirmConvertCoordinate:
      "Convert coordinate from SRS {{srsFrom}} to SRS {{srsTo}}?",
    connectingToSource: "Connecting to {{label}}...",
    convert: "Convert",
    currentLocation: "Current location",
    distance: "Distance (m)",
    externalGpsGenericLabel: "external GPS device",
    getLocation: "Get location",
    heading: "Heading (deg)",
    map: {
      attributeViewerTitle: 'Location of "{{attributeLabel}}"',
      chooserTitle: "Show on map",
      inApp: "Arena Mobile",
      inAppDescription: "Works offline with downloaded maps",
      inAppDescriptionRelocatable:
        "Works offline with downloaded maps.\nThe position can be relocated",
      otherApp: "Other app…",
      otherAppDescription:
        "Choose among all the installed apps that can show a location",
      show: "Show",
      targetViewerTitle: 'Target location of "{{attributeLabel}}"',
      viewerTitle: "Location",
    },
    headingOffset: "Direction offset",
    headingSource: "Heading source",
    headingSourceMagnetometer: "Sensor",
    headingSourceLocation: "GPS",
    keepXAndY: "Keep X and Y",
    locationCannotBeConvertedToSrs:
      "The GPS location cannot be converted to the coordinate system {{srs}}",
    locationHeadingNotAvailable: "GPS heading not available!",
    magnetometerNotAvailable: "Magnetometer not available!",
    navigateToTarget: "Navigate to target",
    srs: "$t(common:srs)",
    targetLocation: "Target location",
    useCurrentLocation: "Use current location",
    usingInternalFallback: "Using internal GPS ({{label}} unavailable)",
    usingSource: "Using {{label}}",
    x: "X",
    y: "Y",
    viewModeCompass: "Compass",
    viewModeRadar: "Radar",
    locationNavigatorInfo: {
      title: "Location Navigator",
      description:
        "Guides you toward a target coordinate using your device's GPS and sensors. It shows a target location relative to your current position and lets you navigate to it in the field.",
      viewModesTitle: "View Modes",
      compassTitle: "Compass",
      compassDesc:
        "Displays a rotating compass rose aligned to North. An arrow points toward the target. When very close to the target (proximity mode), the arrow is replaced with a dot on the accuracy circle showing the target's relative position.",
      radarTitle: "Radar",
      radarDesc:
        "Shows a top-down radar view with your position fixed at the center. The target dot moves around you in real time to reflect its actual direction and distance.",
      headingSourcesTitle: "Heading Sources",
      sensorTitle: "Sensor (Magnetometer)",
      sensorDesc:
        "Uses the device's built-in magnetometer (compass chip). Works while standing still, but can be affected by nearby metal objects or magnetic interference.",
      gpsTitle: "GPS",
      gpsDesc:
        "Derives heading from GPS movement. More accurate in open spaces, but requires you to be walking and may not be available on all devices.",
    },
  },
  geo: {
    drawPolygon: "Draw polygon",
    editPolygon: "Edit polygon",
    selectPolygonInstruction: "Tap the polygon to select it",
    selectPointInstructions: `- Tap a point to select it.  
- Tap a midpoint to add a new point.`,
    editPolygonInstructions:
      "Long-press the selected point and drag it to move it.",
    tapToAddPoints: `Tap the map to add points.  
Press '$t(common:stop)' when done.`,
    deleteSelectedPoint: "Delete selected point",
    addCurrentLocationPoint: "Add current location",
    addCurrentLocationPointInstructions:
      "Press '$t(dataEntry:geo.addCurrentLocationPoint)' to add current location to the polygon",
  },
  positionTracking: {
    title: "Position tracking",
    start: "Start tracking",
    resume: "Resume",
    restart: "Restart",
    restartConfirm: {
      title: "Delete the recorded track?",
      message:
        "All the points recorded so far in this attribute will be deleted and tracking will start from scratch. This cannot be undone.",
    },
    delete: "Delete track",
    deleteConfirm: {
      title: "Delete the recorded track?",
      message:
        "All the points recorded in this attribute will be deleted and the attribute will be left empty. This cannot be undone.",
    },
    stop: "Stop",
    showTrack: "Show track",
    retry: "Retry",
    status: {
      idle: "Not tracking",
      stopped: "Tracking stopped",
      starting: "Starting tracking…",
      tracking: "Tracking",
      paused: "Tracking paused",
    },
    waitingForFix: "Waiting for GPS…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} points",
    trackSummary: "{{length}} · {{pointsCount}} points · {{duration}}",
    attributeNotEditable:
      "The value of this attribute is recorded by position tracking",
    stopConfirm:
      "Stop tracking? The recorded track is saved in the attribute and can be continued later.",
    stopCurrentConfirm:
      "Another attribute is being tracked: stop tracking it and start tracking this one?",
    interrupted:
      "Position tracking was interrupted: the recorded track has been saved. Resume tracking to continue.",
    error: {
      generic: "Cannot start position tracking",
      permissionDenied:
        "Cannot track the position: access to location not granted",
      locationServicesOff:
        "Cannot track the position: location services are turned off",
      notSaved:
        "The track could not be saved in the attribute yet: it will be saved later",
    },
  },
  itemImages: {
    viewerTitle: "Images",
    credit: "Credit: {{credit}}",
    pictureTypes: {
      wholePlant: "Whole tree / plant",
      leaf: "Leaf",
      bark: "Bark",
      flower: "Flower",
      fruit: "Fruit",
      seed: "Seed",
      general: "General",
      detail: "Detail",
      other: "Other",
    },
  },
  taxon: {
    search: "Search taxon",
    taxonNotSelected: "--- Taxon not selected ---",
  },
  fileAttribute: {
    selectAudio: "Select audio",
    selectFile: "Select file",
    selectPicture: "Select picture",
    selectVideo: "Select video",
    deleteConfirmMessage: "Delete the existing file?",
    fileMissing: "File not found in local storage",
    fileSelectError: "Error selecting file: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "Error starting audio recording: {{error}}",
      pausingRecording: "Error pausing audio recording: {{error}}",
      resumingRecording: "Error resuming audio recording: {{error}}",
      savingRecording: "Error saving audio recording",
      stoppingRecording: "Error stopping audio recording: {{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "Image preview",
    pictureResizedToSize: `Picture resized to {{size}}.
Maximum size allowed: {{maxSizeMB}}MB.
Check settings or ask the survey administrator to change this limit.`,
    resolution: "Resolution",
    rotate: "Rotate",
    cameraOpenError: "Error opening camera: {{error}}",
    rotationError: "Error rotating image: {{error}}",
  },
  location: {
    label: "Location",
    gettingCurrentLocation: "Getting current location",
    usingCurrentLocation: "Using current location",
  },
  unlock: {
    label: "Unlock",
    confirmMessage: "Record edit is locked; unlock it?",
    confirmTitle: "Edit is locked",
  },
};
