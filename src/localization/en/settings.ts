export default {
  title: "Settings",
  group: {
    appearance: "Appearance",
    dataEntry: "Data entry",
    location: "Location & GPS",
    maps: "Maps",
    images: "Images",
  },
  animationsEnabled: {
    label: "Animations enabled",
    description:
      "Enables transition and interface animations throughout the app. Disable to improve performance on slower devices",
  },
  autoSyncEnabled: {
    label: "Auto sync",
    description: "$t(dataEntry:autoSync.batteryDataWarning)",
  },
  autoSyncOpenRecordIntervalMinutes: {
    label: "Auto-sync interval while editing: {{value}} min",
    description:
      "How long the record currently open in the editor must be left untouched before auto-sync uploads it",
  },
  autoSyncSlowCheckIntervalMinutes: {
    label: "Auto-sync interval (slow check): {{value}} min",
    description:
      "Once every record is already synced, how often auto-sync checks the server again for changes (e.g. from another device). Checks happen more often whenever there's something new to upload",
  },
  dataUploadChunkSizeKB: {
    label: "Data upload chunk size",
    description:
      "Size of each piece a record is split into while uploading to the server. Lower values are more reliable on slow or unstable connections, but require more requests to send the same amount of data",
  },
  connectionToServer: "Connection to server",
  fontScale: {
    label: "Font scale: {{value}}",
    description: "Adjusts the size of the text used throughout the app",
  },
  keepScreenAwake: {
    label: "Keep screen awake",
    description:
      "Prevents the screen from turning off automatically while the app is open",
  },
  fullScreen: {
    label: "Full screen",
    description:
      "Hides the system status and navigation bars to use the full screen for data entry",
  },
  imageSizeLimit: {
    label: "Images size limited to: {{value}}MB",
    description:
      "Maximum size images are resized to before being saved, unless the survey defines a smaller limit for a specific attribute",
  },
  imageSizeUnlimited: {
    label: "Images size not limited",
    description:
      "Images will be stored in the maximum resolution provided by the device, unless a limit is set in the survey form designer",
  },
  language: {
    label: "Application language",
    description: "Sets the language used throughout the app interface",
  },
  locationAccuracyThreshold: {
    label: "Location accuracy threshold (meters)",
    description:
      "Minimum GPS accuracy, in meters, required before a location reading is accepted for a coordinate attribute",
  },
  locationAccuracyWatchTimeout: {
    label: "Location accuracy watch timeout: {{value}} seconds",
    description:
      "Maximum time to wait for a location reading that meets the accuracy threshold before giving up",
  },
  locationAveragingEnabled: {
    label: "Location averaging enabled",
    description:
      "When enabled, the recorded location will be the average of multiple location readings, improving accuracy",
  },
  locationGpsLocked: {
    label: "GPS locked",
    description: `Warning: battery consumption will increase!
GPS signal will be locked when the application is running.
It will help to get a better accuracy in coordinate attributes.`,
    error:
      "Cannot start GPS locking: location provider not available or access to location not granted",
  },
  positionTrackingAccuracyThreshold: {
    label: "Position tracking accuracy threshold: {{value}} m",
    description:
      "Locations less accurate than this are not added to the track being recorded",
  },
  positionTrackingBatterySaver: {
    label: "Position tracking battery saver",
    description:
      "When enabled, the track will be less precise but the battery consumption will be reduced",
  },
  positionTrackingMinDistance: {
    label: "Position tracking min distance: {{value}} m",
    description:
      "Minimum distance between two points of the track being recorded (larger if the location is less accurate)",
  },
  gpsDevicePairing: {
    title: "Pair a GPS device",
    scanButton: "Scan for devices",
    scanningLabel: "Scanning for nearby devices…",
    scanAgainButton: "Scan again",
    emptyResult:
      "No devices found. Make sure your GPS receiver is powered on and in pairing mode.",
    scanFailed: "Something went wrong while scanning. Please try again.",
    recognizedDevicesNotice:
      "Only devices recognized as GPS receivers are shown.",
    pairedDevicesTitle: "Paired devices",
    newDevicesTitle: "New devices",
    pairButton: "Pair",
    pairing: "Pairing…",
    pairingSucceeded: "Paired with {{name}}",
    pairingFailed: "Could not pair with {{name}}",
    bluetoothDisabled: "Bluetooth is turned off.",
    enableBluetoothButton: "Enable Bluetooth",
    permissionDenied: "Bluetooth permission is required to scan for devices.",
    openSettingsButton: "Open app settings",
  },
  preferredGpsSourceId: {
    label: "GPS source",
    description:
      "Choose which GPS is used to record coordinates: the phone's internal GPS, or a paired external GPS receiver (e.g. Bad Elf).",
    auto: "Auto (external if available)",
    internal: "Internal GPS",
    pairNewDevice: "Pair a new device…",
  },

  mapLayer: {
    label: "Default map layer",
    description:
      "Layer shown when a map is opened (it can still be changed on the map using the layers button)",
  },
  mapProvider: {
    label: "Map provider",
    description:
      "Map used when drawing or viewing geographic attributes. Free map layers can be pre-fetched for offline use (see Offline maps)",
    options: {
      default: "Google Maps (Apple Maps on iOS)",
      freeLayers: "Free map layers (satellite, topographic) - offline capable",
    },
  },
  showItemImages: {
    label: "Show item images",
    description:
      "Shows the images of the category items and taxa (when defined in the survey)",
  },
  showRecordCompletion: {
    label: "Show record completion progress",
    description:
      "Shows a progress bar with the percentage of the current record's requirements that have been met",
  },
  showStatusBar: {
    label: "Show status bar",
    description:
      "Shows battery, storage and network status while editing a record",
  },
  theme: {
    label: "Theme",
    description: "Sets the color theme used throughout the app interface",
    auto: "Auto",
    dark: "Dark",
    dark2: "Dark 2",
    light: "Light",
    light2: "Light 2",
  },
};
