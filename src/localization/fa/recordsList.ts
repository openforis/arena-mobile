export default {
  cloneRecords: {
    title: "کلون",
    confirm: {
      message:
        "{{recordsCount}} رکورد انتخاب شده را به چرخه {{cycle}} کلون کنید؟",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "فقط رکوردهای وارد شده در دستگاه یا تغییر یافته در محلی را می توان به چرخه بعدی کلون کرد",
    completeSuccessfully: "رکوردها با موفقیت به چرخه {{cycle}} کلون شدند!",
  },
  confirmFetchRecordFromServer: "رکورد را از سرور واکشی کنید؟",
  continueLastRecord: {
    title: "ادامهٔ آخرین رکورد",
    page: "صفحه: {{page}}",
  },
  continueEditing: {
    title: "ادامه ویرایش",
    confirm: {
      message: "ادامه ویرایش از جایی که متوقف کردید؟",
    },
  },
  dateModifiedRemotely: "تاریخ تغییر در سرور",
  deleteRecordsConfirm: {
    title: "حذف رکوردها",
    message: "آیا از حذف رکوردهای انتخاب شده مطمئن هستید؟",
  },
  duplicateKey: {
    title: "کلید تکراری",
    message: `رکورد دیگری با همان کلید ({{keyValues}}) از قبل وجود دارد.`,
  },
  exportRecords: {
    title: "اکسپورت",
  },
  fetchRecord: "واکشی رکورد",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "واکشی رکوردها امکان‌پذیر نیست: این نظرسنجی نباید در آرنا موبایل قابل مشاهده باشد",
      recordsDownloadNotAllowed: "واکشی رکوردها از سرور آرنا مجاز نیست",
    },
  },
  filters: {
    toSend: "برای ارسال ({{total}})",
    withErrors: "دارای خطا ({{total}})",
    modifiedToday: "تغییر یافته امروز ({{total}})",
  },
  importRecordsFromFile: {
    title: "وارد کردن",
    confirmMessage: `رکوردها را از فایل انتخاب شده 
  {{fileName}} وارد کنید؟`,
    invalidFileType: "نوع فایل نامعتبر است (انتظار می رود .zip باشد)",
    overwriteExistingRecords: "بازنویسی رکوردهای موجود",
    selectFile: "انتخاب فایل",
  },
  importCompleteSuccessfully: `وارد کردن رکوردها با موفقیت انجام شد!
  - {{processedRecords}} رکورد پردازش شد
  - {{insertedRecords}} رکورد درج شد
  - {{updatedRecords}} رکورد به روز شد`,
  importFailed: "وارد کردن رکوردها با شکست مواجه شد: {{details}}",
  loadStatus: {
    title: "بارگذاری شده",
    C: "کامل",
    P: "جزئی (بدون فایل ها)",
    S: "فقط خلاصه",
  },
  noRecordsMatchingFilters: "هیچ رکوردی با فیلترهای انتخاب شده مطابقت ندارد",
  origin: { title: "منشاء", L: "محلی", R: "از راه دور" },
  owner: "مالک",
  readOnly: "فقط خواندنی",
  readOnlyOfAnotherUserGroup:
    "رکورد گروه کاربری دیگر: قابل مشاهده یا کپی است، اما قابل ویرایش نیست",
  readOnlyRole:
    "نقش شما در این پیمایش امکان مشاهده رکوردها را می‌دهد، اما امکان ویرایش آن‌ها را نمی‌دهد",
  recordHasErrorsOrWarningsTooltip:
    "این رکورد {{count}} {{itemsTypeText}} دارد",
  recordType: {
    all: "همه رکوردها",
    local: "رکوردهای موجود در دستگاه",
  },
  revalidateRecords: {
    title: "اعتبارسنجی مجدد",
    allRecordsTitle: "اعتبارسنجی مجدد همه رکوردها",
    confirm: {
      message:
        "اعتبارسنجی {{recordsCount}} رکورد انتخاب شده دوباره محاسبه شود؟ اگر رکوردی خطاها یا هشدارهایی را نشان می‌دهد که هنگام ویرایش آن نمی‌توانید پیدا کنید، از این گزینه استفاده کنید.",
    },
    completeSuccessfully: "رکوردها با موفقیت دوباره اعتبارسنجی شدند!",
  },
  sendData: {
    error: {
      generic: "ارسال داده‌ها به سرور امکان‌پذیر نیست: {{details}}",
      surveyNotVisibleInMobile:
        "نظرسنجی فعلی نباید در آرنا موبایل قابل مشاهده باشد",
      recordsUploadNotAllowed: "بارگذاری سوابق در سرور مجاز نیست",
      recordsWithErrorsUploadNotAllowed:
        "بارگذاری سوابق با خطاهای اعتبارسنجی در سرور مجاز نیست",
    },
  },
  uploadState: {
    title: "ارسال شده",
    notUploaded: "هنوز ارسال نشده",
    modifiedAfterUpload: "پس از ارسال تغییر یافته",
    uploaded: "به سرور ارسال شده",
  },
};
