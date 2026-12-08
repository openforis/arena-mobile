import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "Den här posten tillhör en annan användargrupp: den kan bara visas. Klona den för att redigera den",
  autoSync: {
    checkbox: "Automatisk synkronisering",
    synced: "{{count}} post synkroniserad automatiskt",
    synced_other: "{{count}} poster synkroniserade automatiskt",
    statusLabel: "Synkroniseringsstatus:",
    statusTitle: "Synkroniseringsstatus",
    syncInProgressToast:
      "Automatisk synkronisering pågår. Vänta tills den är klar innan du skickar data manuellt.",
    batteryDataWarning:
      "Kan öka batteri- och dataanvändningen när du inte är ansluten till Wi-Fi",
    syncNow: "Synkronisera nu",
    recordSyncInProgress:
      "Den här posten synkroniseras med servern. Vänta ett ögonblick",
    status: {
      syncedTooltip: "Alla poster är synkroniserade med servern",
      pendingTooltip:
        "Vissa poster behöver fortfarande synkroniseras. De skickas automatiskt",
      errorTooltip:
        "Vissa poster har synkroniseringsfel och behöver din uppmärksamhet. Öppna 'Skicka data' för att åtgärda dem",
      needsManualFixTooltip:
        "Vissa poster kan inte synkroniseras förrän du åtgärdar dem (t.ex. saknade nyckelvärden, samma nycklar som en post som redan finns på servern när sammanslagning inte är tillåten, eller inte längre i inmatningssteget). Kontrollera deras synkroniseringsstatus i postlistan",
      mergeWithSameKeysNotAllowedNote:
        "Vissa poster har samma nyckel/nycklar som en post som redan finns på servern, och sammanslagning av dem är inte tillåten för denna undersökning. Om det är olika poster, ändra deras nyckelvärden; om det är samma post, kontakta undersökningens administratör.",
      syncingTooltip: "Synkroniserar poster...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "Synkroniseringsstatus har inte kontrollerats än. Använd 'Kontrollera status' för att kontrollera den",
      offlineTooltip:
        "Ingen internetanslutning. Automatisk synkronisering återupptas när du är online igen",
      authErrorTooltip:
        "Din session med servern har gått ut. Logga in igen för att återuppta automatisk synkronisering",
      checkErrorTooltip:
        "Det gick inte att kontrollera synkroniseringsstatus på grund av ett serverfel. Försök igen",
      noCandidatesMessage: "Inget att skicka just nu",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "Noder kommer inte längre att gälla",
    message: `Följande noder kommer inte längre att gälla:  
  
{{attributeNames}}  
  
Deras värden kommer att rensas.  
Fortsätta?`,
  },
  confirmGoToListOfRecords: `Gå till listan med poster?
  
  (alla ändringar är redan sparade)`,
  checkStatus: "Kontrollera status",
  closestSamplingPoint: {
    findClosestSamplingPoint: "Hitta närmaste provtagningspunkt",
    findingClosestSamplingPoint: "Söker efter närmaste provtagningspunkt",
    minDistanceItemFound: "Objekt hittat på ett avstånd av {{minDistance}}m",
    minDistanceItemFound_other:
      "Objekt hittades på ett avstånd av {{minDistance}}m",
    useSelectedItem: "Använd valt objekt",
  },
  confirmDeleteSelectedItems: {
    message: "Ta bort de valda objekten?",
  },
  confirmDeleteValue: {
    message: "Ta bort det här värdet?",
  },
  confirmOverwriteValue: {
    message: "Skriv över befintligt värde?",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message:
      "Om du fortsätter kommer vissa beroende, uppräknade entiteter ({{entityDefs}}) att räknas om, vilket raderar befintliga värden som har infogats i dem (om några).\n\nVill du uppdatera de uppräknade entiteterna?",
    title: "Uppdatera uppräknade entiteter",
  },
  createRecordError: "Fel vid skapande av ny post: {{error}}",
  userGroupNotReady: {
    title: "Användarinformation inte redo",
    message: `Din användargruppsinformation har ännu inte hämtats från servern. Denna undersökning har attribut som förifylls baserat på din användargrupp, så att skapa posten nu kan lämna dem tomma eller felaktiga.

Vill du hämta den igen från servern?`,
    fetchAgain: "Hämta igen",
    stillNotReady:
      "Det gick inte att hämta din användargruppsinformation från servern. Posten skapades inte.",
  },
  updateAttributeError: "Fel vid uppdatering av värde: {{error}}",
  cycle: "Cykel",
  cycleForNewRecords: "Cykel för nya poster:",
  options: "Alternativ",
  editNodeDef: "Redigera {{nodeDef}}",
  viewNodeDef: "Visa {{nodeDef}}",
  errorFetchingRecordsSyncStatus: `Fel vid hämtning av poster från servern.
  
  Kontrollera anslutningsinställningarna.
  
  Detaljer: {{details}}`,
  errorGeneratingRecordsExportFile:
    "Fel vid generering av exportfil för poster: {{details}}",
  errorLoadingRecords: "Fel vid laddning av poster: {{details}}",
  exportNewOrUpdatedRecords: "Exportera nya eller uppdaterade poster",
  formLanguage: "Formulärspråk:",
  entityListColumns: {
    button: "Kolumner",
    hideAll: "Dölj alla",
    keys: "Nyckelattribut",
    other: "Övriga attribut",
    reset: "Standard",
    showAll: "Visa alla",
    summary: "Sammanfattningsattribut",
    title: "Synliga kolumner",
  },
  noEntitiesDefined: "Inga entiteter definierade",
  goToDataEntry: "Gå till datainmatning",
  goToListOfRecords: "Gå till listan med poster",
  gpsLockingEnabledWarning: "Varning: GPS-låsning aktiverad!",
  listOfRecords: "Poster",
  localBackup: "Lokal säkerhetskopia",
  newRecord: "Ny post",
  newRecordShort: "Ny",
  node: {
    cannotAddMoreItems: {
      maxCountReached:
        "Kan inte lägga till fler objekt: maximalt antal har nåtts",
    },
    cannotDeleteNode: {
      noNodeFound: "Kan inte ta bort noden: ingen nod hittades",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "Kan inte uppdatera värdet: ingen nod hittades",
    },
  },
  noRecordsFound: "Inga poster hittades",
  recordEditor: "Postredigerare",
  recordCompletion: {
    shortDescription: "{{percent}} % klart",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "Visa värden från föregående cykel",
      message: "Välj föregående cykel:",
      cycleItem: "Cykel {{cycleLabel}}",
    },
    foundMessage: "Post i föregående cykel hittades!",
    notFoundMessage:
      "Post i cykel {{cycle}} med nycklar {{keyValues}} hittades inte",
    confirmFetchRecordInCycle:
      "Post i cykel {{cycle}} med nycklar {{keyValues}} är inte fullständigt laddad; ladda ner den från servern?",
    confirmSyncRecordsSummaryAndTryAgain:
      "$t(dataEntry:recordInPreviousCycle.notFoundMessage): hämta listan med poster från servern och försök igen?",
    fetchError: "Fel vid hämtning av post i föregående cykel: {{details}}",
    multipleRecordsFound:
      "Flera poster med nycklar {{keyValues}} hittades i cykel {{cycle}}",

    valuePanelHeader: "Värde i cykel {{prevCycle}}",
  },
  recordStatus: {
    new: "ny",
    updated: "uppdaterad",
    conflicting: "konfliktfylld",
    conflictingModifiedRemotely: "ändrad på både enhet och server",
    withValidationErrors: "med valideringsfel",
  },
  sendData: "Skicka data",
  showOnlyLocalRecords: "Visa endast lokala poster",
  syncedOn: "Synkroniserad den",
  syncStatusHeader: "Status",
  syncStatus: {
    conflictingKeys: "Post med samma nyckel/nycklar finns redan",
    deviceDateBehindServer:
      "Inte uppladdad: enhetens datum ligger efter serverns (ställ in rätt datum och tid och redigera sedan posten igen)",
    keysNotSpecified: `Nyckel/nycklar inte angivna`,
    new: "Ny (inte uppladdad än)",
    notModified: "Inte ändrad (inga ändringar att ladda upp)",
    modifiedLocally: "Ändrad lokalt",
    modifiedLocallyAndRemotely:
      "Ändrad både lokalt och på fjärrservern (konflikt)",
    modifiedRemotely: "Ändrad på fjärrservern",
    notInEntryStepAnymore:
      "Inte längre i inmatningssteget (i rensnings- eller analyssteget)",
  },
  processingData: {
    title: "Bearbetar data",
  },
  uploadingData: {
    title: "Laddar upp data",
    size: "Filstorlek: {{size}}",
    speed: "Uppladdningshastighet: {{speed}}/s",
    eta: "Beräknad återstående tid: {{eta}}",
  },
  validationReport: {
    title: "Valideringsrapport",
    noErrorsFound: "Bra, inga fel hittades!",
  },

  viewModeLabel: "Visningsläge",
  viewMode: {
    form: "Formulär",
    oneNode: "En nod",
  },

  code: {
    selectItem: "Välj objekt",
    selectItem_other: "Välj objekt",
  },
  coordinate: {
    longPressMarkerToMove: "Håll ned markören för att flytta den",
    saveNewPosition: "Spara ny position",
    accuracy: "Noggrannhet (m)",
    altitude: "Höjd (m)",
    altitudeAccuracy: "Höjdnoggrannhet (m)",
    angleToTargetLocation: "Vinkel till mål",
    confirmConvertCoordinate:
      "Konvertera koordinat från SRS {{srsFrom}} till SRS {{srsTo}}?",
    connectingToSource: "Ansluter till {{label}}...",
    convert: "Konvertera",
    currentLocation: "Aktuell plats",
    distance: "Avstånd (m)",
    externalGpsGenericLabel: "extern GPS-enhet",
    getLocation: "Hämta plats",
    heading: "Kurs (grader)",
    map: {
      attributeViewerTitle: 'Position för "{{attributeLabel}}"',
      chooserTitle: "Visa på karta",
      inApp: "Arena Mobile",
      inAppDescription: "Fungerar offline med nedladdade kartor",
      inAppDescriptionRelocatable:
        "Fungerar offline med nedladdade kartor.\nPositionen kan flyttas",
      otherApp: "Annan app…",
      otherAppDescription:
        "Välj bland alla installerade appar som kan visa en plats",
      show: "Visa",
      targetViewerTitle: 'Målposition för "{{attributeLabel}}"',
      viewerTitle: "Plats",
    },
    headingOffset: "Kursavvikelse",
    headingSource: "Källan för riktning",
    headingSourceMagnetometer: "Sensor",
    headingSourceLocation: "GPS",
    keepXAndY: "Behåll X och Y",
    locationCannotBeConvertedToSrs:
      "GPS-positionen kan inte konverteras till koordinatsystemet {{srs}}",
    locationHeadingNotAvailable: "GPS-riktning är inte tillgänglig!",
    magnetometerNotAvailable: "Magnetometer inte tillgänglig!",
    navigateToTarget: "Navigera till mål",
    srs: "$t(common:srs)",
    targetLocation: "Målplats",
    useCurrentLocation: "Använd aktuell plats",
    usingInternalFallback:
      "Använder intern GPS ({{label}} är inte tillgänglig)",
    usingSource: "Använder {{label}}",
    x: "X",
    y: "Y",
    viewModeCompass: "Kompass",
    viewModeRadar: "Radar",
    locationNavigatorInfo: {
      title: "Platsnavigator",
      description:
        "Vägleder dig mot en målkoordinat med hjälp av enhetens GPS och sensorer. Den visar målplatsen i förhållande till din aktuella position och låter dig navigera dit i fält.",
      viewModesTitle: "Visningslägen",
      compassTitle: "Kompass",
      compassDesc:
        "Visar en roterande kompassros riktad mot norr. En pil pekar mot målet. När målet är mycket nära (närhetsläge) ersätts pilen av en punkt på noggrannhetscirkeln som visar målets relativa position.",
      radarTitle: "Radar",
      radarDesc:
        "Visar en radarvy ovanifrån med din position fast i mitten. Målpunkten rör sig runt dig i realtid och återspeglar dess faktiska riktning och avstånd.",
      headingSourcesTitle: "Riktningskällor",
      sensorTitle: "Sensor (magnetometer)",
      sensorDesc:
        "Använder enhetens inbyggda magnetometer (kompasschip). Fungerar även när du står still, men kan påverkas av metallföremål i närheten eller magnetiska störningar.",
      gpsTitle: "GPS",
      gpsDesc:
        "Beräknar riktningen utifrån GPS-rörelse. Mer exakt i öppen terräng, men kräver att du går och är kanske inte tillgänglig på alla enheter.",
    },
  },
  geo: {
    drawPolygon: "Rita polygon",
    editPolygon: "Redigera polygon",
    selectPolygonInstruction: "Tryck på en polygon för att välja den",
    selectPointInstructions: `- Tryck på en punkt för att välja den.  
- Tryck på en mittpunkt för att lägga till en ny punkt.`,
    editPolygonInstructions:
      "Tryck länge på den valda punkten och dra den för att flytta den.",
    tapToAddPoints: `Tryck på kartan för att lägga till punkter.  
Tryck '$t(common:stop)' när du är klar.`,
    deleteSelectedPoint: "Ta bort vald punkt",
    addCurrentLocationPoint: "Lägg till aktuell plats",
    addCurrentLocationPointInstructions:
      "Tryck på '$t(dataEntry:geo.addCurrentLocationPoint)' för att lägga till aktuell plats i polygonen",
  },
  positionTracking: {
    title: "Positionsspårning",
    start: "Starta spårning",
    resume: "Återuppta",
    restart: "Starta om",
    restartConfirm: {
      title: "Ta bort det inspelade spåret?",
      message:
        "Alla punkter som hittills registrerats i detta attribut tas bort och spårningen börjar om från början. Detta kan inte ångras.",
    },
    delete: "Ta bort spår",
    deleteConfirm: {
      title: "Ta bort det inspelade spåret?",
      message:
        "Alla punkter som registrerats i detta attribut tas bort och attributet lämnas tomt. Detta kan inte ångras.",
    },
    stop: "Stoppa",
    showTrack: "Visa spår",
    retry: "Försök igen",
    status: {
      idle: "Ingen spårning",
      stopped: "Spårning stoppad",
      starting: "Startar spårning…",
      tracking: "Spårar",
      paused: "Spårning pausad",
    },
    waitingForFix: "Väntar på GPS…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} punkter",
    trackSummary: "{{length}} · {{pointsCount}} punkter · {{duration}}",
    attributeNotEditable:
      "Värdet för detta attribut registreras av positionsspårningen",
    stopConfirm:
      "Stoppa spårningen? Det inspelade spåret sparas i attributet och kan fortsättas senare.",
    stopCurrentConfirm:
      "Ett annat attribut spåras: stoppa spårningen av det och börja spåra detta?",
    interrupted:
      "Positionsspårningen avbröts: det inspelade spåret har sparats. Återuppta spårningen för att fortsätta.",
    error: {
      generic: "Kan inte starta positionsspårning",
      permissionDenied:
        "Kan inte spåra positionen: åtkomst till platsen inte beviljad",
      locationServicesOff:
        "Kan inte spåra positionen: platstjänsterna är avstängda",
      notSaved: "Spåret kunde inte sparas i attributet ännu: det sparas senare",
    },
  },
  itemImages: {
    viewerTitle: "Bilder",
    credit: "Fotograf: {{credit}}",
    pictureTypes: {
      wholePlant: "Hela trädet / växten",
      leaf: "Blad",
      bark: "Bark",
      flower: "Blomma",
      fruit: "Frukt",
      seed: "Frö",
      general: "Allmän",
      detail: "Detalj",
      other: "Annat",
    },
  },
  taxon: {
    search: "Sök taxon",
    taxonNotSelected: "--- Taxon inte valt ---",
  },
  fileAttribute: {
    selectAudio: "Välj ljud",
    selectFile: "Välj fil",
    selectPicture: "Välj bild",
    selectVideo: "Välj video",
    deleteConfirmMessage: "Ta bort befintlig fil?",
    fileMissing: "Filen hittades inte i lokal lagring",
    fileSelectError: "Fel vid val av fil: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "Fel vid start av ljudinspelning: {{error}}",
      pausingRecording: "Fel vid paus av ljudinspelning: {{error}}",
      resumingRecording: "Fel vid återupptagning av ljudinspelning: {{error}}",
      savingRecording: "Fel vid sparande av ljudinspelning",
      stoppingRecording: "Fel vid stopp av ljudinspelning: {{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "Förhandsvisning av bild",
    pictureResizedToSize: `Bilden har ändrats till {{size}}.
Maximalt tillåten storlek: {{maxSizeMB}}MB.
Kontrollera inställningarna eller be undersökningsadministratören att ändra denna gräns.`,
    resolution: "Upplösning",
    rotate: "Rotera",
    cameraOpenError: "Fel vid öppning av kameran: {{error}}",
    rotationError: "Fel vid rotering av bilden: {{error}}",
  },
  dataExport: {
    confirm: {
      title: "Bekräfta dataexport",
      message: `Poster att exportera:
{{recordsCountSummary}}`,
      selectOptions: `Välj exportalternativ:`,
    },

    error: "Fel vid export av data. Detaljer: {{details}}",
    exportedSuccessfullyButFilesMissing:
      "Data exporterades framgångsrikt, men {{missingFiles}} filer/bilder saknas eller är skadade. Vänligen kontrollera dina register och även registren på servern.",
    exportingData: "Exporterar data...",
    uploadBatch: "Del {{batch}} av {{batchCount}}",
    exportToCsv: "Exportera till CSV",
    mergeConflictingRecords: "Slå samman konflikterande poster",
    mergeWithSameKeysNotAllowed:
      "Sammanslagning av poster med samma nyckel/nycklar är inte tillåten för denna undersökning, så poster med konflikterande nycklar skickas inte. Om det är olika poster, ändra deras nyckelvärden; om det är samma post, kontakta undersökningens administratör.",
    mergeSameRecordConflictConfirm: {
      title: "Slå samman poster som redigerats på båda enheterna",
      message: `{{count}} post(er) har också ändrats på servern sedan den här enheten senast synkroniserade dem.

Sammanslagning kombinerar dina ändringar med serverns ändringar: för varje fält behålls det senast redigerade värdet, och alla nya avsnitt som lagts till på endera enheten behålls.

Detta kan inte förhandsgranskas i förväg. Svep för att bekräfta och fortsätta.`,
    },
    noRecordsInDeviceToExport: "Inga poster i enheten att exportera",
    onlyNewOrUpdatedRecords: "Exportera endast nya eller uppdaterade poster",
    recordsMergedMessage: `Följande poster har slagits samman med den nyare versionen som redan finns på servern:
{{recordsList}}

Den sammanslagna versionen av dessa poster har hämtats automatiskt.`,
    onlyRecordsInRemoteServerCanBeImported:
      "Endast poster som redan finns på fjärrservern eller poster som har uppdaterats på distans kan importeras",
    option: {
      [FlatDataExportOption.addCycle]: "Lägg till cykel",
      [FlatDataExportOption.includeAncestorAttributes]: "Förfädersattribut",
      [FlatDataExportOption.includeCategoryItemsLabels]:
        "Kategoriartikeletiketter",
      [FlatDataExportOption.includeFiles]: "Filattribut",
      [FlatDataExportOption.includeTaxonScientificName]:
        "Vetenskapligt taxonnamn",
    },
    selectTarget: "Välj exportmål",
    selectTargetMessage: `Välj exportens mål:`,
    shareExportedFile: "Dela exporterad fil",
    target: {
      remote: "Fjärrserver",
      local: "Lokal mapp (Nedladdning)",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "Exportera utan saknade filer",
      title: "Saknade filer",
      message: `Följande poster har saknade filer och kommer att exporteras utan dem:\n{{recordsList}}\n\nVill du fortsätta ändå?`,
    },
    title: "Exportera data",
  },
  location: {
    label: "Plats",
    gettingCurrentLocation: "Hämtar aktuell plats",
    usingCurrentLocation: "Använder aktuell plats",
  },
  unlock: {
    label: "Lås upp",
    confirmMessage: "Postredigering är låst; lås upp den?",
    confirmTitle: "Redigering är låst",
  },
};
