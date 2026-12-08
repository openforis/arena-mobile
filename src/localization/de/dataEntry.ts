import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "Dieser Datensatz gehört zu einer anderen Benutzergruppe: Er kann nur angezeigt werden. Klonen Sie ihn, um ihn zu bearbeiten",
  autoSync: {
    checkbox: "Automatische Synchronisierung",
    synced: "{{count}} Datensatz automatisch synchronisiert",
    synced_other: "{{count}} Datensätze automatisch synchronisiert",
    statusLabel: "Synchronisierungsstatus:",
    statusTitle: "Synchronisierungsstatus",
    syncInProgressToast:
      "Die automatische Synchronisierung läuft. Bitte warten Sie, bis sie abgeschlossen ist, bevor Sie Daten manuell senden.",
    batteryDataWarning:
      "Kann Akku- und Datenverbrauch erhöhen, wenn kein WLAN genutzt wird",
    syncNow: "Jetzt synchronisieren",
    recordSyncInProgress:
      "Dieser Datensatz wird mit dem Server synchronisiert. Bitte einen Moment warten",
    status: {
      syncedTooltip: "Alle Datensätze sind mit dem Server synchronisiert",
      pendingTooltip:
        "Einige Datensätze müssen noch synchronisiert werden. Sie werden automatisch gesendet",
      errorTooltip:
        "Einige Datensätze weisen Synchronisierungsfehler auf und benötigen Ihre Aufmerksamkeit. Öffnen Sie 'Daten senden', um sie zu beheben",
      needsManualFixTooltip:
        "Einige Datensätze können erst synchronisiert werden, wenn Sie sie korrigieren (z. B. fehlende Schlüsselwerte, gleiche Schlüssel wie ein Datensatz auf dem Server, wenn Zusammenführen nicht erlaubt ist, oder nicht mehr im Erfassungsschritt). Prüfen Sie ihren Synchronisierungsstatus in der Datensatzliste",
      mergeWithSameKeysNotAllowedNote:
        "Einige Datensätze haben dieselben Schlüssel wie ein bereits auf dem Server vorhandener Datensatz, und das Zusammenführen ist für diese Erhebung nicht erlaubt. Handelt es sich um verschiedene Datensätze, ändern Sie ihre Schlüsselwerte; handelt es sich um denselben Datensatz, wenden Sie sich an den Administrator der Erhebung.",
      syncingTooltip: "Datensätze werden synchronisiert...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "Synchronisierungsstatus noch nicht geprüft. Verwenden Sie 'Status prüfen', um ihn zu überprüfen",
      offlineTooltip:
        "Keine Internetverbindung. Die automatische Synchronisierung wird fortgesetzt, sobald Sie wieder online sind",
      authErrorTooltip:
        "Ihre Sitzung mit dem Server ist abgelaufen. Melden Sie sich erneut an, um die automatische Synchronisierung fortzusetzen",
      checkErrorTooltip:
        "Der Synchronisierungsstatus konnte aufgrund eines Serverfehlers nicht geprüft werden. Erneut versuchen",
      noCandidatesMessage: "Derzeit nichts zu senden",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "Knoten werden nicht mehr gelten",
    message: `Die folgenden Knoten werden nicht mehr gelten:  
  
{{attributeNames}}  
  
Ihre Werte werden gelöscht.  
Fortfahren?`,
  },
  confirmGoToListOfRecords: `Zur Datensatzliste wechseln?
  
  (Alle Änderungen bereits gespeichert)`,
  checkStatus: "Status prüfen",
  closestSamplingPoint: {
    findClosestSamplingPoint: "Nächsten Probenahmepunkt finden",
    findingClosestSamplingPoint: "Nächsten Probenahmepunkt wird gesucht",
    minDistanceItemFound:
      "Element in einer Entfernung von {{minDistance}}m gefunden",
    minDistanceItemFound_other:
      "Elemente in einer Entfernung von {{minDistance}}m gefunden",
    useSelectedItem: "Ausgewähltes Element verwenden",
  },
  confirmDeleteSelectedItems: {
    message: "Ausgewählte Elemente löschen?",
  },
  confirmDeleteValue: {
    message: "Diesen Wert löschen?",
  },
  confirmOverwriteValue: {
    message: "Vorhandenen Wert überschreiben?",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message:
      "Wenn Sie fortfahren, werden einige abhängige, aufgezählte Entitäten ({{entityDefs}}) neu nummeriert, wodurch die bestehenden, eingegebenen Werte (falls vorhanden) gelöscht werden.\n\nMöchten Sie die aufgezählten Entitäten aktualisieren?",
    title: "Aufgezählte Entitäten aktualisieren",
  },
  createRecordError: "Fehler beim Erstellen eines neuen Datensatzes: {{error}}",
  userGroupNotReady: {
    title: "Benutzerinformationen noch nicht bereit",
    message: `Ihre Benutzergruppeninformationen wurden noch nicht vom Server abgerufen. Diese Umfrage enthält Attribute, die basierend auf Ihrer Benutzergruppe vorausgefüllt werden. Wenn Sie den Datensatz jetzt erstellen, könnten diese leer oder falsch bleiben.

Möchten Sie sie erneut vom Server abrufen?`,
    fetchAgain: "Erneut abrufen",
    stillNotReady:
      "Ihre Benutzergruppeninformationen konnten nicht vom Server abgerufen werden. Datensatz nicht erstellt.",
  },
  updateAttributeError: "Fehler beim Aktualisieren des Werts: {{error}}",
  cycle: "Zyklus",
  cycleForNewRecords: "Zyklus für neue Datensätze:",
  options: "Optionen",
  editNodeDef: "{{nodeDef}} bearbeiten",
  viewNodeDef: "{{nodeDef}} anzeigen",
  errorFetchingRecordsSyncStatus: `Fehler beim Abrufen von Datensätzen vom Server.
  
  Verbindungseinstellungen prüfen.
  
  Details: {{details}}`,
  errorGeneratingRecordsExportFile:
    "Fehler beim Erstellen der Exportdatei für Datensätze: {{details}}",
  errorLoadingRecords: "Fehler beim Laden von Datensätzen: {{details}}",
  exportNewOrUpdatedRecords: "Neue oder aktualisierte Datensätze exportieren",
  formLanguage: "Formularsprache:",
  entityListColumns: {
    button: "Spalten",
    hideAll: "Alle ausblenden",
    keys: "Schlüsselattribute",
    other: "Weitere Attribute",
    reset: "Standard",
    showAll: "Alle anzeigen",
    summary: "Zusammenfassungsattribute",
    title: "Sichtbare Spalten",
  },
  noEntitiesDefined: "Keine Entitäten definiert",
  goToDataEntry: "Zur Dateneingabe gehen",
  goToListOfRecords: "Zur Datensatzliste gehen",
  gpsLockingEnabledWarning: "Warnung: GPS-Ortung aktiviert!",
  listOfRecords: "Datensatzliste",
  localBackup: "Lokale Sicherung",
  newRecord: "Neuer Datensatz",
  newRecordShort: "Neu",
  node: {
    cannotAddMoreItems: {
      maxCountReached:
        "Es können keine weiteren Artikel hinzugefügt werden: maximale Anzahl erreicht",
    },
    cannotDeleteNode: {
      noNodeFound: "Knoten kann nicht gelöscht werden: kein Knoten gefunden",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "Wert kann nicht aktualisiert werden: kein Knoten gefunden",
    },
  },
  noRecordsFound: "Keine Datensätze gefunden",
  recordEditor: "Datensatzbearbeitung",
  recordCompletion: {
    shortDescription: "{{percent}} % abgeschlossen",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "Werte aus dem vorherigen Zyklus anzeigen",
      message: "Vorherigen Zyklus auswählen:",
      cycleItem: "Zyklus {{cycleLabel}}",
    },
    foundMessage: "Datensatz im vorherigen Zyklus gefunden!",
    notFoundMessage:
      "Datensatz im Zyklus {{cycle}} mit den Schlüsseln {{keyValues}} nicht gefunden",
    confirmFetchRecordInCycle:
      "Datensatz im Zyklus {{cycle}} mit den Schlüsseln {{keyValues}} nicht vollständig geladen; vom Server herunterladen?",
    confirmSyncRecordsSummaryAndTryAgain:
      "$t(dataEntry:recordInPreviousCycle.notFoundMessage): Liste der Datensätze vom Server abrufen und erneut versuchen?",
    fetchError:
      "Fehler beim Abrufen des Datensatzes im vorherigen Zyklus: {{details}}",
    multipleRecordsFound:
      "Mehrere Datensätze mit den Schlüsseln {{keyValues}} im Zyklus {{cycle}} gefunden",

    valuePanelHeader: "Wert im Zyklus {{prevCycle}}",
  },
  recordStatus: {
    new: "neu",
    updated: "aktualisiert",
    conflicting: "konfliktbehaftet",
    conflictingModifiedRemotely: "auf Gerät und Server geändert",
    withValidationErrors: "mit Validierungsfehlern",
  },
  sendData: "Daten senden",
  showOnlyLocalRecords: "Nur lokale Datensätze anzeigen",
  syncedOn: "Synchronisiert am",
  syncStatusHeader: "Status",
  syncStatus: {
    conflictingKeys:
      "Datensatz mit demselben Schlüssel/denselben Schlüsseln ist bereits vorhanden",
    deviceDateBehindServer:
      "Nicht hochgeladen: Das Gerätedatum liegt hinter dem des Servers (stellen Sie Datum und Uhrzeit richtig ein und bearbeiten Sie den Datensatz dann erneut)",
    keysNotSpecified: `Schlüssel nicht angegeben`,
    new: "Neu (noch nicht hochgeladen)",
    notModified: "Nicht geändert (keine Änderungen zum Hochladen)",
    modifiedLocally: "Lokal geändert",
    modifiedLocallyAndRemotely:
      "Lokal und auf dem Remote-Server geändert (Konflikt)",
    modifiedRemotely: "Auf dem Remote-Server geändert",
    notInEntryStepAnymore:
      "Nicht mehr im Eingabeschritt (im Bereinigungs- oder Analyseschritt)",
  },
  processingData: {
    title: "Daten werden verarbeitet",
  },
  uploadingData: {
    title: "Daten werden hochgeladen",
    size: "Dateigröße: {{size}}",
    speed: "Upload-Geschwindigkeit: {{speed}}/s",
    eta: "Geschätzte Restzeit: {{eta}}",
  },
  validationReport: {
    title: "Validierungsbericht",
    noErrorsFound: "Super, keine Fehler gefunden!",
  },

  viewModeLabel: "Ansichtsmodus",
  viewMode: {
    form: "Formular",
    oneNode: "Ein Knoten",
  },

  code: {
    selectItem: "Element auswählen",
    selectItem_other: "Elemente auswählen",
  },
  coordinate: {
    longPressMarkerToMove: "Marker lange drücken, um ihn zu verschieben",
    saveNewPosition: "Neue Position speichern",
    accuracy: "Genauigkeit (m)",
    altitude: "Höhe (m)",
    altitudeAccuracy: "Höhengenauigkeit (m)",
    angleToTargetLocation: "Winkel zum Zielort",
    confirmConvertCoordinate:
      "Koordinate von SRS {{srsFrom}} in SRS {{srsTo}} konvertieren?",
    connectingToSource: "Verbinde mit {{label}}...",
    convert: "Konvertieren",
    currentLocation: "Aktueller Standort",
    distance: "Entfernung (m)",
    externalGpsGenericLabel: "externes GPS-Gerät",
    getLocation: "Standort abrufen",
    heading: "Richtung (Grad)",
    map: {
      attributeViewerTitle: "Standort von „{{attributeLabel}}“",
      chooserTitle: "Auf Karte anzeigen",
      inApp: "Arena Mobile",
      inAppDescription: "Funktioniert offline mit heruntergeladenen Karten",
      inAppDescriptionRelocatable:
        "Funktioniert offline mit heruntergeladenen Karten.\nDie Position kann verschoben werden",
      otherApp: "Andere App…",
      otherAppDescription:
        "Aus allen installierten Apps wählen, die einen Standort anzeigen können",
      show: "Anzeigen",
      targetViewerTitle: "Zielposition von „{{attributeLabel}}“",
      viewerTitle: "Standort",
    },
    headingOffset: "Kursabweichung",
    headingSource: "Ausrichtungsquelle",
    headingSourceMagnetometer: "Sensor",
    headingSourceLocation: "GPS",
    keepXAndY: "X und Y behalten",
    locationCannotBeConvertedToSrs:
      "Die GPS-Position kann nicht in das Koordinatensystem {{srs}} umgerechnet werden",
    locationHeadingNotAvailable: "GPS-Richtung nicht verfügbar!",
    magnetometerNotAvailable: "Magnetometer nicht verfügbar!",
    navigateToTarget: "Zum Ziel navigieren",
    srs: "$t(common:srs)",
    targetLocation: "Zielposition",
    useCurrentLocation: "Aktuellen Standort verwenden",
    usingInternalFallback:
      "Internes GPS wird verwendet ({{label}} nicht verfügbar)",
    usingSource: "Verwende {{label}}",
    x: "X",
    y: "Y",
    viewModeCompass: "Kompass",
    viewModeRadar: "Radar",
    locationNavigatorInfo: {
      title: "Standort-Navigator",
      description:
        "Führt Sie mithilfe von GPS und Sensoren Ihres Geräts zu einer Zielkoordinate. Er zeigt den Zielstandort relativ zu Ihrer aktuellen Position an und ermöglicht Ihnen, im Gelände dorthin zu navigieren.",
      viewModesTitle: "Ansichtsmodi",
      compassTitle: "Kompass",
      compassDesc:
        "Zeigt eine nach Norden ausgerichtete, sich drehende Kompassrose an. Ein Pfeil zeigt in Richtung des Ziels. In unmittelbarer Nähe des Ziels (Annäherungsmodus) wird der Pfeil durch einen Punkt auf dem Genauigkeitskreis ersetzt, der die relative Position des Ziels anzeigt.",
      radarTitle: "Radar",
      radarDesc:
        "Zeigt eine Radaransicht von oben, in der Ihre Position in der Mitte fixiert ist. Der Zielpunkt bewegt sich in Echtzeit um Sie herum und gibt seine tatsächliche Richtung und Entfernung wieder.",
      headingSourcesTitle: "Quellen der Ausrichtung",
      sensorTitle: "Sensor (Magnetometer)",
      sensorDesc:
        "Verwendet das eingebaute Magnetometer (Kompass-Chip) des Geräts. Funktioniert auch im Stillstand, kann aber durch Metallgegenstände in der Nähe oder magnetische Störungen beeinträchtigt werden.",
      gpsTitle: "GPS",
      gpsDesc:
        "Ermittelt die Ausrichtung aus der GPS-Bewegung. Im offenen Gelände genauer, erfordert aber, dass Sie gehen, und ist möglicherweise nicht auf allen Geräten verfügbar.",
    },
  },
  geo: {
    drawPolygon: "Polygon zeichnen",
    editPolygon: "Polygon bearbeiten",
    selectPolygonInstruction: "Drücken Sie auf ein Polygon, um es auszuwählen",
    selectPointInstructions: `- Tippen Sie auf einen Punkt, um ihn auszuwählen.  
- Tippen Sie auf einen Mittelpunkt, um einen neuen Punkt hinzuzufügen.`,
    editPolygonInstructions:
      "Halten Sie den ausgewählten Punkt gedrückt und ziehen Sie ihn, um ihn zu verschieben.",
    tapToAddPoints: `Tippen Sie auf die Karte, um Punkte hinzuzufügen.  
Drücken Sie '$t(common:stop)', wenn Sie fertig sind.`,
    deleteSelectedPoint: "Ausgewählten Punkt löschen",
    addCurrentLocationPoint: "Aktuellen Standort hinzufügen",
    addCurrentLocationPointInstructions:
      "Drücken Sie '$t(dataEntry:geo.addCurrentLocationPoint)', um die aktuelle Position zum Polygon hinzuzufügen",
  },
  positionTracking: {
    title: "Positionsverfolgung",
    start: "Verfolgung starten",
    resume: "Fortsetzen",
    restart: "Neu starten",
    restartConfirm: {
      title: "Aufgezeichneten Track löschen?",
      message:
        "Alle bisher in diesem Attribut aufgezeichneten Punkte werden gelöscht und die Verfolgung beginnt von vorn. Dies kann nicht rückgängig gemacht werden.",
    },
    delete: "Track löschen",
    deleteConfirm: {
      title: "Aufgezeichneten Track löschen?",
      message:
        "Alle in diesem Attribut aufgezeichneten Punkte werden gelöscht und das Attribut bleibt leer. Dies kann nicht rückgängig gemacht werden.",
    },
    stop: "Stoppen",
    showTrack: "Track anzeigen",
    retry: "Erneut versuchen",
    status: {
      idle: "Keine Verfolgung",
      stopped: "Verfolgung gestoppt",
      starting: "Verfolgung wird gestartet…",
      tracking: "Verfolgung läuft",
      paused: "Verfolgung pausiert",
    },
    waitingForFix: "Warten auf GPS…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} Punkte",
    trackSummary: "{{length}} · {{pointsCount}} Punkte · {{duration}}",
    attributeNotEditable:
      "Der Wert dieses Attributs wird durch die Positionsverfolgung aufgezeichnet",
    stopConfirm:
      "Verfolgung stoppen? Der aufgezeichnete Track wird im Attribut gespeichert und kann später fortgesetzt werden.",
    stopCurrentConfirm:
      "Ein anderes Attribut wird gerade verfolgt: dessen Verfolgung stoppen und die Verfolgung dieses Attributs starten?",
    interrupted:
      "Die Positionsverfolgung wurde unterbrochen: Der aufgezeichnete Track wurde gespeichert. Setzen Sie die Verfolgung fort, um weiterzumachen.",
    error: {
      generic: "Positionsverfolgung kann nicht gestartet werden",
      permissionDenied:
        "Position kann nicht verfolgt werden: Zugriff auf den Standort nicht gewährt",
      locationServicesOff:
        "Position kann nicht verfolgt werden: Standortdienste sind ausgeschaltet",
      notSaved:
        "Der Track konnte noch nicht im Attribut gespeichert werden: Er wird später gespeichert",
    },
  },
  itemImages: {
    viewerTitle: "Bilder",
    credit: "Bildnachweis: {{credit}}",
    pictureTypes: {
      wholePlant: "Ganzer Baum / ganze Pflanze",
      leaf: "Blatt",
      bark: "Rinde",
      flower: "Blüte",
      fruit: "Frucht",
      seed: "Samen",
      general: "Allgemein",
      detail: "Detail",
      other: "Sonstiges",
    },
  },
  taxon: {
    search: "Taxon suchen",
    taxonNotSelected: "--- Taxon nicht ausgewählt ---",
  },
  fileAttribute: {
    selectAudio: "Audio auswählen",
    selectFile: "Datei auswählen",
    selectPicture: "Bild auswählen",
    selectVideo: "Video auswählen",
    deleteConfirmMessage: "Vorhandene Datei löschen?",
    fileMissing: "Datei nicht im lokalen Speicher gefunden",
    fileSelectError: "Fehler beim Auswählen der Datei: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "Fehler beim Starten der Audioaufnahme: {{error}}",
      pausingRecording: "Fehler beim Pausieren der Audioaufnahme: {{error}}",
      resumingRecording: "Fehler beim Fortsetzen der Audioaufnahme: {{error}}",
      savingRecording: "Fehler beim Speichern der Audioaufnahme",
      stoppingRecording: "Fehler beim Stoppen der Audioaufnahme: {{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "Bildvorschau",
    pictureResizedToSize: `Bild auf {{size}} geändert.
Maximal zulässige Größe: {{maxSizeMB}}MB.
Überprüfen Sie die Einstellungen oder bitten Sie den Umfrageadministrator, dieses Limit zu ändern.`,
    resolution: "Auflösung",
    rotate: "Drehen",
    cameraOpenError: "Fehler beim Öffnen der Kamera: {{error}}",
    rotationError: "Fehler beim Drehen des Bildes: {{error}}",
  },
  dataExport: {
    confirm: {
      title: "Export von Daten bestätigen",
      message: `Zu exportierende Datensätze:
{{recordsCountSummary}}`,
      selectOptions: `Exportoptionen auswählen:`,
    },

    error: "Fehler beim Exportieren von Daten. Details: {{details}}",
    exportedSuccessfullyButFilesMissing:
      "Daten wurden erfolgreich exportiert, aber {{missingFiles}} Dateien/Bilder fehlen oder sind defekt. Bitte überprüfen Sie Ihre Aufzeichnungen und die Aufzeichnungen auf dem Server.",
    exportingData: "Exportiere Daten...",
    uploadBatch: "Teil {{batch}} von {{batchCount}}",
    exportToCsv: "Nach CSV exportieren",
    mergeConflictingRecords: "Widersprüchliche Datensätze zusammenführen",
    mergeWithSameKeysNotAllowed:
      "Das Zusammenführen von Datensätzen mit gleichen Schlüsseln ist für diese Erhebung nicht erlaubt, daher werden Datensätze mit widersprüchlichen Schlüsseln nicht gesendet. Handelt es sich um verschiedene Datensätze, ändern Sie ihre Schlüsselwerte; handelt es sich um denselben Datensatz, wenden Sie sich an den Administrator der Erhebung.",
    mergeSameRecordConflictConfirm: {
      title: "Auf beiden Geräten bearbeitete Datensätze zusammenführen",
      message: `{{count}} Datensatz/Datensätze wurden auch auf dem Server geändert, seit dieses Gerät sie zuletzt synchronisiert hat.

Beim Zusammenführen werden Ihre Änderungen mit den Änderungen des Servers kombiniert: Für jedes Feld wird der zuletzt bearbeitete Wert beibehalten, und alle auf einem der beiden Geräte hinzugefügten neuen Abschnitte werden beibehalten.

Dies kann vorher nicht angezeigt werden. Zum Bestätigen wischen, um fortzufahren.`,
    },
    noRecordsInDeviceToExport: "Keine Datensätze auf dem Gerät zum Exportieren",
    onlyNewOrUpdatedRecords:
      "Nur neue oder aktualisierte Datensätze exportieren",
    recordsMergedMessage: `Die folgenden Datensätze wurden mit der bereits auf dem Server vorhandenen neueren Version zusammengeführt:
{{recordsList}}

Die zusammengeführte Version dieser Datensätze wurde automatisch abgerufen.`,
    onlyRecordsInRemoteServerCanBeImported:
      "Nur Datensätze, die bereits auf dem Remote-Server vorhanden sind oder die remote aktualisiert wurden, können importiert werden",
    option: {
      [FlatDataExportOption.addCycle]: "Zyklus hinzufügen",
      [FlatDataExportOption.includeAncestorAttributes]: "Vorfahrenattribute",
      [FlatDataExportOption.includeCategoryItemsLabels]:
        "Kategorie-Elementbeschriftungen",
      [FlatDataExportOption.includeFiles]: "Dateiattribute",
      [FlatDataExportOption.includeTaxonScientificName]:
        "Wissenschaftlicher Name des Taxons",
    },
    selectTarget: "Exportziel auswählen",
    selectTargetMessage: `Ziel des Exports auswählen:`,
    shareExportedFile: "Exportierte Datei teilen",
    target: {
      remote: "Remote-Server",
      local: "Lokaler Ordner (Download)",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "Exportieren ohne fehlende Dateien",
      title: "Fehlende Dateien",
      message: `Die folgenden Datensätze haben fehlende Dateien und werden ohne diese exportiert:\n{{recordsList}}\n\nMöchten Sie trotzdem fortfahren?`,
    },
    title: "Daten exportieren",
  },
  location: {
    label: "Standort",
    gettingCurrentLocation: "Aktuellen Standort wird abgerufen",
    usingCurrentLocation: "Aktueller Standort wird verwendet",
  },
  unlock: {
    label: "Entsperren",
    confirmMessage: "Die Datensatzbearbeitung ist gesperrt; entsperren?",
    confirmTitle: "Bearbeitung ist gesperrt",
  },
};
