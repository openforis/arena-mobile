export default {
  authGroupName: {
    systemAdmin: "Administrator sistem",
    surveyAdmin: "Administrator survei",
    surveyEditor: "Editor survei",
    surveyManager: "Manajer survei",
    surveyGuest: "Tamu",
    dataEditor: "Editor data",
    dataCleanser: "Pembersih data",
    dataAnalyst: "Analis data",
  },
  confirmDeleteSurvey: {
    title: "Hapus survei",
    message: "Hapus survei yang dipilih?",
    message_other: "Hapus survei-survei yang dipilih?",
  },
  currentSurvey: "Survei saat ini",
  description: "Deskripsi",
  errorFetchingLocalSurvey: "Kesalahan memuat survei dari penyimpanan internal",
  errorFetchingSurveys: "Kesalahan mengambil survei dari serverh",
  errorFetchingSurveysWithDetails:
    "$t(surveys:errorFetchingSurveys): {{details}}",
  fieldManual: "Manual lapangan",
  importSurvey: "Impor survei",
  importSurveyConfirmMessage: 'Impor survei "{{surveyName}}"?',
  loadStatus: {
    label: "Status muat",
    notInDevice: "tidak ada di perangkat",
    updated: "diperbarui",
    upToDate: "terkini",
  },
  loginToSeeSurveysOnServer:
    "Masuk untuk melihat survei yang tersedia di server",
  manageSurveys: "Kelola survei",
  noAvailableSurveysFound: "Tidak ada survei yang tersedia ditemukan",
  noSurveysInDevice: "Tidak ada survei di perangkat ini",
  noSurveysMatchingYourSearch:
    "Tidak ada survei yang sesuai dengan pencarian Anda",
  publishedOn: "Diterbitkan pada",
  role: {
    label: "Peran: {{role}}",
  },
  selectSurvey: "Pilih survei",
  showSurveysOnServer: "Tampilkan survei di server",
  status: {
    notInArenaServer: "Tidak ada di server Arena",
    notVisibleInMobile: "Tidak terlihat di Arena Mobile",
  },
  statusMessage: "Status survei adalah: {{status}}",
  tabs: {
    local: "Di perangkat ({{total}})",
    remote: "Di server",
    remoteWithTotal: "Di server ({{total}})",
  },
  title: "Survei",
  updateStatus: {
    error: "Kesalahan saat mengambil status pembaruan survei",
    networkNotAvailable:
      "Tidak dapat memverifikasi status pembaruan survei: $t(networkNotAvailable)",
    notUpToDate: "Pembaruan survei tersedia",
    upToDate: "Survei terkini",
  },
  updateSurvey: "Perbarui survei",
  updateSurveyWithNewVersionConfirmMessage:
    'Survei "{{surveyName}}" memiliki versi baru; perbarui?',
  updateSurveyConfirmMessage:
    'Survei "{{surveyName}}" sudah ada di perangkat ini; perbarui?',
  userGroup: {
    fetching: "Mengambil grup pengguna...",
    label: "Grup pengguna: {{name}}",
    none: "Tidak ada grup pengguna yang ditetapkan",
  },
};
