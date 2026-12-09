import { FlatDataExportOption } from "@openforis/arena-core";

export default {
  recordReadOnlyOfAnotherUserGroup:
    "این رکورد متعلق به گروه کاربری دیگری است: فقط قابل مشاهده است. برای ویرایش، آن را کپی کنید",
  autoSync: {
    checkbox: "همگام‌سازی خودکار",
    synced: "{{count}} رکورد به‌طور خودکار همگام‌سازی شد",
    synced_other: "{{count}} رکورد به‌طور خودکار همگام‌سازی شدند",
    statusLabel: "وضعیت همگام‌سازی:",
    statusTitle: "وضعیت همگام‌سازی",
    syncInProgressToast:
      "همگام‌سازی خودکار در حال انجام است. لطفاً پیش از ارسال دستی داده‌ها منتظر پایان آن بمانید.",
    batteryDataWarning:
      "در صورت عدم اتصال به Wi-Fi ممکن است مصرف باتری و داده افزایش یابد",
    syncNow: "همگام‌سازی اکنون",
    recordSyncInProgress:
      "این رکورد در حال همگام‌سازی با سرور است. لطفاً کمی صبر کنید",
    status: {
      syncedTooltip: "همه رکوردها با سرور همگام‌سازی شده‌اند",
      pendingTooltip:
        "برخی رکوردها هنوز باید همگام‌سازی شوند. آن‌ها به‌طور خودکار ارسال خواهند شد",
      errorTooltip:
        "برخی رکوردها دارای خطای همگام‌سازی هستند و نیاز به توجه شما دارند. برای رفع آن‌ها 'ارسال داده' را باز کنید",
      needsManualFixTooltip:
        "برخی رکوردها تا زمانی که آن‌ها را اصلاح نکنید قابل همگام‌سازی نیستند (مثلاً مقادیر کلیدی خالی، کلیدهای یکسان با رکوردی موجود در سرور وقتی ادغام مجاز نیست، یا دیگر در مرحله ورود داده نیستند). وضعیت همگام‌سازی آن‌ها را در فهرست رکوردها بررسی کنید",
      mergeWithSameKeysNotAllowedNote:
        "برخی رکوردها کلید(های) یکسانی با رکوردی دارند که از قبل در سرور موجود است و ادغام آن‌ها در این پیمایش مجاز نیست. اگر رکوردهای متفاوتی هستند، مقادیر کلیدی آن‌ها را تغییر دهید؛ اگر همان رکورد هستند، با مدیر پیمایش تماس بگیرید.",
      syncingTooltip: "در حال همگام‌سازی رکوردها...",
      progressPercent: "{{progressPercent}}%",
      uncheckedTooltip:
        "وضعیت همگام‌سازی هنوز بررسی نشده است. برای بررسی آن از 'بررسی وضعیت همگام سازی' استفاده کنید",
      offlineTooltip:
        "اتصال اینترنت وجود ندارد. همگام‌سازی خودکار پس از اتصال دوباره از سر گرفته می‌شود",
      authErrorTooltip:
        "نشست شما با سرور منقضی شده است. برای ازسرگیری همگام‌سازی خودکار دوباره وارد شوید",
      checkErrorTooltip:
        "به دلیل خطای سرور، بررسی وضعیت همگام‌سازی ممکن نشد. دوباره تلاش کنید",
      noCandidatesMessage: "در حال حاضر چیزی برای ارسال نیست",
    },
  },
  confirmUpdateNodesBecameNotApplicable: {
    title: "گره‌ها دیگر اعمال نخواهند شد",
    message: `گره‌های زیر دیگر اعمال نخواهند شد:  
  
{{attributeNames}}  
  
مقادیر آن‌ها پاک خواهند شد.  
ادامه می‌دهید؟`,
  },
  confirmGoToListOfRecords: `به لیست رکوردها بروید؟
  
  (همه تغییرات قبلاً ذخیره شده اند)`,
  checkStatus: "بررسی وضعیت همگام سازی",
  closestSamplingPoint: {
    findClosestSamplingPoint: "یافتن نزدیکترین نقطه نمونه برداری",
    findingClosestSamplingPoint: "در حال یافتن نزدیکترین نقطه نمونه برداری",
    minDistanceItemFound: "موردی در فاصله {{minDistance}} متر یافت شد",
    minDistanceItemFound_other: "مواردی در فاصله {{minDistance}} متر یافت شد",
    useSelectedItem: "استفاده از مورد انتخاب شده",
  },
  confirmDeleteSelectedItems: {
    message: "آیا از حذف موارد انتخاب شده مطمئن هستید؟",
  },
  confirmDeleteValue: {
    message: "آیا از حذف این مقدار مطمئن هستید؟",
  },
  confirmOverwriteValue: {
    message: "آیا از بازنویسی مقدار موجود مطمئن هستید؟",
  },
  confirmUpdateDependentEnumeratedEntities: {
    message:
      "اگر ادامه دهید، برخی از موجودیت‌های شمارشی وابسته ({{entityDefs}}) دوباره شمارش می‌شوند و مقادیر موجود وارد شده در آن‌ها (در صورت وجود) حذف می‌شوند.\n\nآیا موجودیت‌های شمارشی را به‌روزرسانی می‌کنید؟",
    title: "به‌روزرسانی موجودیت‌های شمارشی",
  },
  createRecordError: "خطا در ایجاد رکورد جدید: {{error}}",
  userGroupNotReady: {
    title: "اطلاعات کاربر آماده نیست",
    message: `اطلاعات گروه کاربری شما هنوز از سرور دریافت نشده است. این پیمایش دارای ویژگی‌هایی است که بر اساس گروه کاربری شما از پیش پر می‌شوند، بنابراین ایجاد رکورد در حال حاضر ممکن است آن‌ها را خالی یا نادرست باقی بگذارد.

آیا می‌خواهید دوباره آن را از سرور دریافت کنید؟`,
    fetchAgain: "دریافت مجدد",
    stillNotReady:
      "دریافت اطلاعات گروه کاربری شما از سرور ممکن نشد. رکورد ایجاد نشد.",
  },
  updateAttributeError: "خطا در به‌روزرسانی مقدار: {{error}}",
  cycle: "چرخه",
  cycleForNewRecords: "چرخه برای رکوردهای جدید:",
  options: "گزینه ها",
  editNodeDef: "ویرایش {{nodeDef}}",
  viewNodeDef: "مشاهده {{nodeDef}}",
  errorFetchingRecordsSyncStatus: `خطا در دریافت رکوردها از سرور.
  
  تنظیمات اتصال را بررسی کنید.
  
  جزئیات: {{details}}`,
  errorGeneratingRecordsExportFile:
    "خطا در ایجاد فایل اکسپورت رکوردها: {{details}}",
  errorLoadingRecords: "خطا در بارگذاری رکوردها: {{details}}",
  exportNewOrUpdatedRecords: "اکسپورت رکوردهای جدید یا به روز شده",
  formLanguage: "زبان فرم:",
  entityListColumns: {
    button: "ستون‌ها",
    hideAll: "پنهان کردن همه",
    keys: "ویژگی‌های کلیدی",
    other: "سایر ویژگی‌ها",
    reset: "پیش‌فرض",
    showAll: "نمایش همه",
    summary: "ویژگی‌های خلاصه",
    title: "ستون‌های قابل مشاهده",
  },
  noEntitiesDefined: "هیچ موجودیتی تعریف نشده است",
  goToDataEntry: "رفتن به وارد کردن داده",
  goToListOfRecords: "رفتن به لیست رکوردها",
  gpsLockingEnabledWarning: "هشدار: قفل GPS فعال است!",
  listOfRecords: "رکوردها",
  localBackup: "پشتیبان گیری محلی",
  newRecord: "رکورد جدید",
  newRecordShort: "جدید",
  node: {
    cannotAddMoreItems: {
      maxCountReached:
        "امکان افزودن موارد بیشتر وجود ندارد: حداکثر تعداد مجاز رسیده است",
    },
    cannotDeleteNode: {
      noNodeFound: "حذف گره ممکن نیست: گرهی یافت نشد",
    },
    cannotUpdateSingleAttributeValue: {
      noNodeFound: "به‌روزرسانی مقدار ممکن نیست: گرهی یافت نشد",
    },
  },
  noRecordsFound: "رکوردی یافت نشد",
  recordEditor: "ویرایشگر رکورد",
  recordCompletion: {
    shortDescription: "{{percent}}٪ تکمیل شده",
  },
  recordInPreviousCycle: {
    confirmShowValuesPreviousCycle: {
      title: "نمایش مقادیر از چرخه قبلی",
      message: "چرخه قبلی را انتخاب کنید:",
      cycleItem: "چرخه {{cycleLabel}}",
    },
    foundMessage: "رکورد در چرخه قبلی یافت شد!",
    notFoundMessage:
      "رکوردی در چرخه {{cycle}} با کلیدهای {{keyValues}} یافت نشد",
    confirmFetchRecordInCycle:
      "رکورد در چرخه {{cycle}} با کلیدهای {{keyValues}} به طور کامل بارگیری نشده است؛ می خواهید از سرور دانلود کنید؟",
    confirmSyncRecordsSummaryAndTryAgain:
      "$t(dataEntry:recordInPreviousCycle.notFoundMessage): لیست رکوردها را از سرور دریافت کرده و دوباره امتحان کنید؟",
    fetchError: "خطا در دریافت رکورد در چرخه قبلی: {{details}}",
    multipleRecordsFound:
      "چندین رکورد با کلیدهای {{keyValues}} در چرخه {{cycle}} یافت شد",

    valuePanelHeader: "مقدار در چرخه {{prevCycle}}",
  },
  recordStatus: {
    new: "جدید",
    updated: "به‌روز‌شده",
    conflicting: "متعارض",
    conflictingModifiedRemotely: "در دستگاه و سرور تغییر کرده است",
    withValidationErrors: "با خطاهای اعتبارسنجی",
  },
  sendData: "ارسال داده",
  showOnlyLocalRecords: "فقط رکوردهای محلی را نشان دهید",
  syncedOn: "همگام سازی شده در",
  syncStatusHeader: "وضعیت",
  syncStatus: {
    conflictingKeys: "رکوردی با همان کلید(ها) از قبل وجود دارد",
    deviceDateBehindServer:
      "آپلود نشد: تاریخ دستگاه از تاریخ سرور عقب‌تر است (تاریخ و زمان صحیح را تنظیم کنید و سپس رکورد را دوباره ویرایش کنید)",
    keysNotSpecified: `کلید(ها) مشخص نشده اند`,
    new: "جدید (هنوز آپلود نشده)",
    notModified: "تغییر نکرده (هیچ تغییری برای آپلود وجود ندارد)",
    modifiedLocally: "در دستگاه تغییر کرده است",
    modifiedLocallyAndRemotely: "در دستگاه و در سرور تغییر کرده است (تعارض)",
    modifiedRemotely: "در سرور تغییر کرده است",
    notInEntryStepAnymore:
      "دیگر در مرحله ورود نیست (در مرحله پاکسازی یا تجزیه و تحلیل است)",
  },
  processingData: {
    title: "در حال پردازش داده",
  },
  uploadingData: {
    title: "در حال بارگذاری داده",
    size: "اندازه فایل: {{size}}",
    speed: "سرعت آپلود: {{speed}}/ثانیه",
    eta: "زمان باقی‌مانده تخمینی: {{eta}}",
  },
  validationReport: {
    title: "گزارش اعتبارسنجی",
    noErrorsFound: "تبریک، خطایی یافت نشد!",
  },

  viewModeLabel: "حالت مشاهده",
  viewMode: {
    form: "فرم",
    oneNode: "یک گره",
  },

  code: {
    selectItem: "انتخاب مورد",
    selectItem_other: "انتخاب موارد",
  },
  coordinate: {
    longPressMarkerToMove: "برای جابه‌جایی، نشانگر را طولانی لمس کنید",
    saveNewPosition: "ذخیره موقعیت جدید",
    accuracy: "دقت (متر)",
    altitude: "ارتفاع (متر)",
    altitudeAccuracy: "دقت ارتفاع (متر)",
    angleToTargetLocation: "زاویه دید روی",
    confirmConvertCoordinate:
      "آیا از تبدیل مختصات از SRS {{srsFrom}} به SRS {{srsTo}} مطمئن هستید؟",
    connectingToSource: "در حال اتصال به {{label}}...",
    convert: "تبدیل",
    currentLocation: "موقعیت فعلی",
    distance: "فاصله (متر)",
    externalGpsGenericLabel: "دستگاه GPS خارجی",
    getLocation: "دریافت موقعیت مکانی",
    heading: "جهت (درجه)",
    map: {
      attributeViewerTitle: "موقعیت «{{attributeLabel}}»",
      chooserTitle: "نمایش روی نقشه",
      inApp: "Arena Mobile",
      inAppDescription: "با نقشه‌های دانلودشده به‌صورت آفلاین کار می‌کند",
      inAppDescriptionRelocatable:
        "با نقشه‌های دانلودشده به‌صورت آفلاین کار می‌کند.\nموقعیت قابل جابه‌جایی است",
      otherApp: "برنامه دیگر…",
      otherAppDescription:
        "از میان همه برنامه‌های نصب‌شده‌ای که می‌توانند یک مکان را نشان دهند انتخاب کنید",
      show: "نمایش",
      targetViewerTitle: "موقعیت هدف «{{attributeLabel}}»",
      viewerTitle: "موقعیت",
    },
    headingOffset: "انحراف جهت",
    headingSource: "منبع جهت",
    headingSourceMagnetometer: "حسگر",
    headingSourceLocation: "GPS",
    keepXAndY: "نگه داشتن X و Y",
    locationCannotBeConvertedToSrs:
      "موقعیت GPS را نمی‌توان به سیستم مختصات {{srs}} تبدیل کرد",
    locationHeadingNotAvailable: "جهت GPS در دسترس نیست!",
    magnetometerNotAvailable: "مگنتومتر در دسترس نیست!",
    navigateToTarget: "هدایت به هدف",
    srs: "$t(common:srs)",
    targetLocation: "موقعیت هدف",
    useCurrentLocation: "استفاده از موقعیت فعلی",
    usingInternalFallback: "استفاده از GPS داخلی ({{label}} در دسترس نیست)",
    usingSource: "در حال استفاده از {{label}}",
    x: "X",
    y: "Y",
    viewModeCompass: "Compass",
    viewModeRadar: "رادار",
    locationNavigatorInfo: {
      title: "مسیریاب موقعیت",
      description:
        "با استفاده از GPS و حسگرهای دستگاه، شما را به سمت یک مختصات هدف راهنمایی می‌کند. موقعیت هدف را نسبت به موقعیت فعلی شما نشان می‌دهد و امکان می‌دهد در میدان به سمت آن حرکت کنید.",
      viewModesTitle: "حالت‌های نمایش",
      compassTitle: "قطب‌نما",
      compassDesc:
        "یک گل‌باد چرخان قطب‌نما را که رو به شمال تنظیم شده نمایش می‌دهد. یک پیکان به سمت هدف اشاره می‌کند. هنگامی که بسیار نزدیک به هدف هستید (حالت نزدیکی)، پیکان با نقطه‌ای روی دایره دقت جایگزین می‌شود که موقعیت نسبی هدف را نشان می‌دهد.",
      radarTitle: "رادار",
      radarDesc:
        "نمای رادار از بالا را نشان می‌دهد که موقعیت شما در مرکز ثابت است. نقطه هدف به صورت بلادرنگ در اطراف شما حرکت می‌کند تا جهت و فاصله واقعی آن را نشان دهد.",
      headingSourcesTitle: "منابع جهت",
      sensorTitle: "حسگر (مغناطیس‌سنج)",
      sensorDesc:
        "از مغناطیس‌سنج داخلی دستگاه (تراشه قطب‌نما) استفاده می‌کند. در حالت ایستاده هم کار می‌کند، اما ممکن است تحت تأثیر اشیای فلزی نزدیک یا تداخل مغناطیسی قرار گیرد.",
      gpsTitle: "GPS",
      gpsDesc:
        "جهت را از حرکت GPS به دست می‌آورد. در فضاهای باز دقیق‌تر است، اما نیاز دارد که در حال راه رفتن باشید و ممکن است در همه دستگاه‌ها در دسترس نباشد.",
    },
  },
  geo: {
    drawPolygon: "رسم چندضلعی",
    editPolygon: "ویرایش چندضلعی",
    selectPolygonInstruction: "بر یک چندضلعی لمس کنید تا آن را انتخاب کنید",
    selectPointInstructions: `- برای انتخاب یک نقطه، آن را لمس کنید.  
- برای افزودن نقطه جدید، یک نقطه میانی را لمس کنید.`,
    editPolygonInstructions:
      "برای جابه‌جایی، نقطه انتخاب‌شده را لمس طولانی کرده و بکشید.",
    tapToAddPoints: `برای افزودن نقاط روی نقشه ضربه بزنید.  
وقتی تمام شد، '$t(common:stop)' را فشار دهید.`,
    deleteSelectedPoint: "حذف نقطه انتخاب شده",
    addCurrentLocationPoint: "افزودن مکان فعلی",
    addCurrentLocationPointInstructions:
      "برای افزودن مکان فعلی به چندضلعی، '$t(dataEntry:geo.addCurrentLocationPoint)' را فشار دهید",
  },
  positionTracking: {
    title: "ردیابی موقعیت",
    start: "شروع ردیابی",
    resume: "ادامه",
    restart: "شروع مجدد",
    restartConfirm: {
      title: "مسیر ثبت‌شده حذف شود؟",
      message:
        "همه نقاطی که تاکنون در این ویژگی ثبت شده‌اند حذف می‌شوند و ردیابی از ابتدا شروع می‌شود. این کار قابل بازگشت نیست.",
    },
    delete: "حذف مسیر",
    deleteConfirm: {
      title: "مسیر ثبت‌شده حذف شود؟",
      message:
        "همه نقاط ثبت‌شده در این ویژگی حذف می‌شوند و ویژگی خالی می‌ماند. این کار قابل بازگشت نیست.",
    },
    stop: "توقف",
    showTrack: "نمایش مسیر",
    retry: "تلاش مجدد",
    status: {
      idle: "ردیابی انجام نمی‌شود",
      stopped: "ردیابی متوقف شد",
      starting: "در حال شروع ردیابی…",
      tracking: "در حال ردیابی",
      paused: "ردیابی موقتاً متوقف شده",
    },
    waitingForFix: "در انتظار GPS…",
    accuracy: "±{{accuracy}} m",
    pointsCount: "{{count}} نقطه",
    trackSummary: "{{length}} · {{pointsCount}} نقطه · {{duration}}",
    attributeNotEditable: "مقدار این ویژگی توسط ردیابی موقعیت ثبت می‌شود",
    stopConfirm:
      "ردیابی متوقف شود؟ مسیر ثبت‌شده در ویژگی ذخیره می‌شود و بعداً می‌توان آن را ادامه داد.",
    stopCurrentConfirm:
      "ویژگی دیگری در حال ردیابی است: ردیابی آن متوقف شود و ردیابی این ویژگی شروع شود؟",
    interrupted:
      "ردیابی موقعیت قطع شد: مسیر ثبت‌شده ذخیره شده است. برای ادامه، ردیابی را از سر بگیرید.",
    error: {
      generic: "امکان شروع ردیابی موقعیت وجود ندارد",
      permissionDenied:
        "امکان ردیابی موقعیت وجود ندارد: دسترسی به موقعیت مکانی داده نشده است",
      locationServicesOff:
        "امکان ردیابی موقعیت وجود ندارد: خدمات موقعیت مکانی خاموش است",
      notSaved: "مسیر هنوز در ویژگی ذخیره نشده است: بعداً ذخیره خواهد شد",
    },
  },
  itemImages: {
    viewerTitle: "تصاویر",
    credit: "اعتبار: {{credit}}",
    pictureTypes: {
      wholePlant: "کل درخت / گیاه",
      leaf: "برگ",
      bark: "پوست",
      flower: "گل",
      fruit: "میوه",
      seed: "دانه",
      general: "عمومی",
      detail: "جزئیات",
      other: "سایر",
    },
  },
  taxon: {
    search: "جستجوی تاکسون",
    taxonNotSelected: "--- تاکسون انتخاب نشده است ---",
  },
  fileAttribute: {
    selectAudio: "انتخاب فایل صوتی",
    selectFile: "انتخاب فایل",
    selectPicture: "انتخاب تصویر",
    selectVideo: "انتخاب ویدیو",
    deleteConfirmMessage: "آیا از حذف فایل موجود مطمئن هستید؟",
    fileMissing: "فایل در حافظه محلی یافت نشد",
    fileSelectError: "خطا در انتخاب فایل: {{error}}",
  },
  fileAttributeAudio: {
    error: {
      startingRecording: "خطا در شروع ضبط صدا: {{error}}",
      pausingRecording: "خطا در توقف موقت ضبط صدا: {{error}}",
      resumingRecording: "خطا در ادامه ضبط صدا: {{error}}",
      savingRecording: "خطا در ذخیره ضبط صدا",
      stoppingRecording: "خطا در توقف ضبط صدا: {{error}}",
    },
  },
  fileAttributeImage: {
    imagePreview: "پیش نمایش تصویر",
    pictureResizedToSize: `اندازه تصویر به {{size}} تغییر یافت.
حداکثر اندازه مجاز: {{maxSizeMB}} مگابایت.
تنظیمات را بررسی کنید یا از مدیر نظرسنجی بخواهید این محدودیت را تغییر دهد.`,
    resolution: "رزولوشن",
    rotate: "چرخاندن",
    cameraOpenError: "خطا در باز کردن دوربین: {{error}}",
    rotationError: "خطا در چرخاندن تصویر: {{error}}",
  },
  dataExport: {
    confirm: {
      title: "تایید اکسپورت داده ها",
      message: `رکوردهای قابل اکسپورت:
{{recordsCountSummary}}`,
      selectOptions: `گزینه‌های اکسپورت را انتخاب کنید:`,
    },

    error: "خطا در اکسپورت داده ها. جزئیات: {{details}}",
    exportedSuccessfullyButFilesMissing:
      "داده‌ها با موفقیت صادر شدند اما {{missingFiles}} فایل/تصویر گم شده یا خراب است. لطفاً سوابق خود و همچنین سوابق روی سرور را بررسی کنید.",
    exportingData: "در حال اکسپورت داده ها...",
    uploadBatch: "بخش {{batch}} از {{batchCount}}",
    exportToCsv: "اکسپورت به CSV",
    mergeConflictingRecords: "ادغام رکوردهای متناقض",
    mergeWithSameKeysNotAllowed:
      "ادغام رکوردهای دارای کلید(های) یکسان در این پیمایش مجاز نیست، بنابراین رکوردهای دارای کلیدهای متناقض ارسال نخواهند شد. اگر رکوردهای متفاوتی هستند، مقادیر کلیدی آن‌ها را تغییر دهید؛ اگر همان رکورد هستند، با مدیر پیمایش تماس بگیرید.",
    mergeSameRecordConflictConfirm: {
      title: "ادغام رکوردهایی که در هر دو دستگاه ویرایش شده‌اند",
      message: `{{count}} رکورد نیز از آخرین همگام‌سازی این دستگاه، در سرور تغییر کرده است.

ادغام، تغییرات شما را با تغییرات سرور ترکیب می‌کند: برای هر فیلد، آخرین مقدار ویرایش‌شده حفظ می‌شود و بخش‌های جدیدی که در هر یک از دستگاه‌ها اضافه شده‌اند نگه داشته می‌شوند.

این عملیات از قبل قابل پیش‌نمایش نیست. برای تأیید و ادامه، بکشید.`,
    },
    noRecordsInDeviceToExport: "هیچ رکوردی در دستگاه برای اکسپورت وجود ندارد",
    onlyNewOrUpdatedRecords: "فقط رکوردهای جدید یا به روز شده را اکسپورت کنید",
    recordsMergedMessage: `رکوردهای زیر با نسخه جدیدتری که از قبل در سرور وجود داشت ادغام شدند:
{{recordsList}}

نسخه ادغام‌شده آن رکوردها به‌طور خودکار دریافت شده است.`,
    onlyRecordsInRemoteServerCanBeImported:
      "فقط رکوردهایی که قبلاً در سرور از راه دور وجود دارند یا رکوردهایی که از راه دور به روز شده اند قابل وارد کردن هستند",
    option: {
      [FlatDataExportOption.addCycle]: "افزودن چرخه",
      [FlatDataExportOption.includeAncestorAttributes]: "ویژگی‌های اجدادی",
      [FlatDataExportOption.includeCategoryItemsLabels]:
        "برچسب‌های موارد دسته‌بندی",
      [FlatDataExportOption.includeFiles]: "ویژگی‌های فایل",
      [FlatDataExportOption.includeTaxonScientificName]: "نام علمی طبقه‌بندی",
    },
    selectTarget: "انتخاب  روش اکسپورت",
    selectTargetMessage: `روش اکسپورت را انتخاب کنید:`,
    shareExportedFile: "اشتراک گذاری فایل اکسپورت شده",
    target: {
      remote: "سرور راه دور",
      local: "پوشه محلی (دانلود)",
      share: "$t(common:shareFile)",
    },
    recordsWithMissingFilesConfirm: {
      confirmButton: "اکسپورت بدون فایل‌های گم‌شده",
      title: "فایل‌های گم‌شده",
      message: `رکوردهای زیر فایل‌های گم‌شده دارند و بدون آن‌ها اکسپورت می‌شوند:\n{{recordsList}}\n\nآیا می‌خواهید ادامه دهید؟`,
    },
    title: "اکسپورت داده ها",
  },
  location: {
    label: "مکان",
    gettingCurrentLocation: "در حال دریافت موقعیت فعلی",
    usingCurrentLocation: "استفاده از موقعیت فعلی",
  },
  unlock: {
    label: "باز کردن قفل",
    confirmMessage: "ویرایش رکورد قفل شده است؛ می‌خواهید آن را باز کنید؟",
    confirmTitle: "ویرایش قفل شده است",
  },
};
