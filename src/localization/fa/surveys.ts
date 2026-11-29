export default {
  authGroupName: {
    systemAdmin: "مدیر سیستم",
    surveyAdmin: "مدیر نظرسنجی",
    surveyEditor: "ویرایشگر نظرسنجی",
    surveyManager: "سرپرست نظرسنجی",
    surveyGuest: "مهمان",
    dataEditor: "ویرایشگر داده",
    dataCleanser: "پاکسازی‌کننده داده",
    dataAnalyst: "تحلیل‌گر داده",
  },
  confirmDeleteSurvey: {
    title: "حذف فرم‌های آماربرداری",
    message: "آیا از حذف فرم‌های آماربرداری انتخاب‌شده مطمئن هستید؟",
    message_other: "آیا از حذف فرم‌های آماربرداری انتخاب‌شده مطمئن هستید؟",
  },
  currentSurvey: "فرم‌های آماربرداری فعلی",
  description: "توضیحات",
  errorFetchingLocalSurvey: "خطا در بارگذاری فرم‌های آماربرداری از حافظه داخلی",
  errorFetchingSurveys: "خطا در دریافت فرم‌های آماربرداری از سرور از راه دور",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "راهنمای میدانی",
  importSurvey: "وارد کردن فرم‌های آماربرداری",
  importSurveyConfirmMessage:
    'فرم‌های آماربرداری "{{surveyName}}" را وارد کنید؟',
  loadStatus: {
    label: "وضعیت بارگذاری",
    notInDevice: "در دستگاه نیست",
    updated: "به‌روز شده",
    upToDate: "به‌روز است",
  },
  loginToSeeSurveysOnServer: "برای دیدن فرم‌های موجود در سرور وارد شوید",
  manageSurveys: "مدیریت فرم‌های آماربرداری",
  noAvailableSurveysFound: "هیچ فرمی در دسترس یافت نشد",
  noSurveysInDevice: "هیچ فرمی در این دستگاه وجود ندارد",
  noSurveysMatchingYourSearch: "هیچ فرمی مطابق با جستجوی شما یافت نشد",
  publishedOn: "منتشر شده در",
  role: {
    label: "نقش: {{role}}",
  },
  selectSurvey: "یک فرم آماربرداری انتخاب کنید",
  showSurveysOnServer: "نمایش فرم‌های موجود در سرور",
  status: {
    notInArenaServer: "در سرور آرنا موجود نیست",
    notVisibleInMobile: "در آرنا موبایل قابل مشاهده نیست",
  },
  statusMessage: "وضعیت نظرسنجی این است: {{status}}",
  tabs: {
    local: "در دستگاه ({{total}})",
    remote: "در سرور",
    remoteWithTotal: "در سرور ({{total}})",
  },
  title: "فرم‌های آماربرداری",
  updateStatus: {
    error: "خطا در بازیابی وضعیت به‌روزرسانی فرم آماربرداری",
    networkNotAvailable:
      "امکان تأیید وضعیت به‌روزرسانی فرم آماربرداری وجود ندارد: $t(networkNotAvailable)",
    notUpToDate: "به‌روزرسانی فرم آماربرداری در دسترس است",
    upToDate: "فرم آماربرداری به‌روز است",
  },
  updateSurvey: "به‌روزرسانی فرم آماربرداری",
  updateSurveyWithNewVersionConfirmMessage:
    'نسخه جدیدی از فرم آماربرداری "{{surveyName}}" وجود دارد؛ آن را به‌روزرسانی کنید؟',
  updateSurveyConfirmMessage:
    'فرم آماربرداری "{{surveyName}}" از قبل در این دستگاه وجود دارد؛ آن را به‌روزرسانی کنید؟',
  userGroup: {
    fetching: "در حال دریافت گروه کاربری...",
    label: "گروه کاربری: {{name}}",
    none: "هیچ گروه کاربری اختصاص داده نشده است",
  },
};
