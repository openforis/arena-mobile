export default {
  title: "Inställningar",
  group: {
    appearance: "Utseende",
    dataEntry: "Datainmatning",
    location: "Plats & GPS",
    maps: "Kartor",
    images: "Bilder",
  },
  animationsEnabled: {
    label: "Animationer aktiverade",
    description:
      "Aktiverar övergångs- och gränssnittsanimationer i hela appen. Inaktivera för att förbättra prestandan på långsammare enheter",
  },
  autoSyncEnabled: {
    label: "Automatisk synkronisering",
    description: "$t(dataEntry:autoSync.batteryDataWarning)",
  },
  autoSyncOpenRecordIntervalMinutes: {
    label:
      "Intervall för automatisk synkronisering under redigering: {{value}} min",
    description:
      "Hur länge posten som för närvarande är öppen i redigeraren måste lämnas orörd innan automatisk synkronisering laddar upp den",
  },
  autoSyncSlowCheckIntervalMinutes: {
    label:
      "Intervall för automatisk synkronisering (långsam kontroll): {{value}} min",
    description:
      "När alla poster redan är synkroniserade, hur ofta automatisk synkronisering kontrollerar servern igen efter ändringar (t.ex. från en annan enhet). Kontroller sker oftare när det finns något nytt att ladda upp",
  },
  dataUploadChunkSizeKB: {
    label: "Blockstorlek för datauppladdning",
    description:
      "Storleken på varje del som en post delas upp i vid uppladdning till servern. Lägre värden är mer tillförlitliga på långsamma eller instabila anslutningar, men kräver fler förfrågningar för att skicka samma mängd data",
  },
  connectionToServer: "Anslutning till servern",
  fontScale: {
    label: "Fontskala: {{value}}",
    description: "Justerar storleken på texten som används i hela appen",
  },
  keepScreenAwake: {
    label: "Håll skärmen vaken",
    description:
      "Förhindrar att skärmen stängs av automatiskt medan appen är öppen",
  },
  fullScreen: {
    label: "Helskärm",
    description:
      "Döljer systemets status- och navigeringsfält för att använda hela skärmen vid datainmatning",
  },
  imageSizeLimit: {
    label: "Bildstorlek begränsad till: {{value}}MB",
    description:
      "Maximal storlek som bilder skalas ner till innan de sparas, såvida inte enkäten anger en mindre gräns för ett specifikt attribut",
  },
  imageSizeUnlimited: {
    label: "Bildstorlek obegränsad",
    description:
      "Bilder kommer att lagras i den maximala upplösningen som tillhandahålls av enheten, såvida inte en gräns är inställd i enkätformulärsdesignern.",
  },
  language: {
    label: "Applikationsspråk",
    description: "Anger det språk som används i appens gränssnitt",
  },
  locationAccuracyThreshold: {
    label: "Tröskelvärde för platsnoggrannhet (meter)",
    description:
      "Minsta GPS-noggrannhet, i meter, som krävs innan en platsavläsning accepteras för ett koordinatattribut",
  },
  locationAccuracyWatchTimeout: {
    label: "Timeout för övervakning av platsnoggrannhet: {{value}} sekunder",
    description:
      "Maximal tid att vänta på en platsavläsning som uppfyller noggrannhetströskeln innan det ges upp",
  },
  locationAveragingEnabled: {
    label: "Platsgenomsnitt aktiverat",
    description:
      "När aktiverat kommer den inspelade platsen att vara genomsnittet av flera platsavläsningar, vilket förbättrar noggrannheten",
  },
  locationGpsLocked: {
    label: "GPS låst",
    description: `Varning: batteriförbrukningen kommer att öka!
GPS-signalen kommer att låsas när applikationen körs.
Det kommer att hjälpa till att få bättre noggrannhet i en koordinatattribut.`,
    error:
      "Kan inte starta GPS-låsning: platsleverantören är inte tillgänglig eller åtkomst till platsen inte beviljad",
  },
  positionTrackingAccuracyThreshold: {
    label: "Noggrannhetströskel för positionsspårning: {{value}} m",
    description:
      "Platser som är mindre exakta än så läggs inte till i spåret som spelas in",
  },
  positionTrackingBatterySaver: {
    label: "Batterisparläge för positionsspårning",
    description:
      "När aktiverat blir spåret mindre exakt, men batteriförbrukningen minskar",
  },
  positionTrackingMinDistance: {
    label: "Minsta avstånd för positionsspårning: {{value}} m",
    description:
      "Minsta avstånd mellan två punkter i spåret som spelas in (större om platsen är mindre exakt)",
  },
  gpsDevicePairing: {
    title: "Parkoppla en GPS-enhet",
    scanButton: "Sök efter enheter",
    scanningLabel: "Söker efter enheter i närheten…",
    scanAgainButton: "Sök igen",
    emptyResult:
      "Inga enheter hittades. Se till att din GPS-mottagare är påslagen och i parkopplingsläge.",
    scanFailed: "Något gick fel under sökningen. Försök igen.",
    recognizedDevicesNotice:
      "Endast enheter som identifierats som GPS-mottagare visas.",
    pairedDevicesTitle: "Parkopplade enheter",
    newDevicesTitle: "Nya enheter",
    pairButton: "Parkoppla",
    pairing: "Parkopplar…",
    pairingSucceeded: "Parkopplad med {{name}}",
    pairingFailed: "Det gick inte att parkoppla med {{name}}",
    bluetoothDisabled: "Bluetooth är avstängt.",
    enableBluetoothButton: "Aktivera Bluetooth",
    permissionDenied: "Bluetooth-behörighet krävs för att söka efter enheter.",
    openSettingsButton: "Öppna appinställningar",
  },
  preferredGpsSourceId: {
    label: "GPS-källa",
    description:
      "Välj vilken GPS som används för att registrera koordinater: telefonens interna GPS eller en parkopplad extern GPS-mottagare (t.ex. Bad Elf).",
    auto: "Auto (extern om tillgänglig)",
    internal: "Intern GPS",
    pairNewDevice: "Parkoppla en ny enhet…",
  },
  mapLayer: {
    label: "Standardkartlager",
    description:
      "Lager som visas när en karta öppnas (det kan fortfarande ändras på kartan med lagerknappen)",
  },
  mapProvider: {
    label: "Kartleverantör",
    description:
      "Karta som används när geografiska attribut ritas eller visas. Kostnadsfria kartlager kan hämtas i förväg för offlineanvändning (se Offlinekartor)",
    options: {
      default: "Google Maps (Apple Kartor på iOS)",
      freeLayers:
        "Kostnadsfria kartlager (satellit, topografisk) - fungerar offline",
    },
  },
  showItemImages: {
    label: "Visa bilder för poster",
    description:
      "Visar bilderna för kategoriposter och taxa (om de har definierats i undersökningen)",
  },
  showRecordCompletion: {
    label: "Visa postens ifyllnadsgrad",
    description:
      "Visar en förloppsindikator med andelen uppfyllda krav för den aktuella posten",
  },
  showStatusBar: {
    label: "Visa statusfältet",
    description:
      "Visar batteri-, lagrings- och nätverksstatus medan en post redigeras",
  },
  theme: {
    label: "Tema",
    description: "Anger färgtemat som används i appens gränssnitt",
    auto: "Auto",
    dark: "Mörk",
    dark2: "Mörk 2",
    light: "Ljus",
    light2: "Ljus 2",
  },
};
