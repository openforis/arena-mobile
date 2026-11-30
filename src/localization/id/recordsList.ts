export default {
  cloneRecords: {
    title: "Klon",
    confirm: {
      message:
        "Klon {{recordsCount}} data isian yang dipilih ke dalam siklus {{cycle}}?",
    },
    onlyRecordsImportedInDeviceOrModifiedLocallyCanBeCloned:
      "Hanya data isian yang diimpor ke perangkat atau diubah secara lokal yang dapat diklon ke siklus berikutnya",
    completeSuccessfully:
      "Data isian telah berhasil diklon ke dalam siklus {{cycle}}!",
  },
  confirmFetchRecordFromServer: "Ambil data dari server?",
  continueLastRecord: {
    title: "Lanjutkan catatan terakhir",
    page: "Halaman: {{page}}",
  },
  continueEditing: {
    title: "Lanjutkan pengeditan",
    confirm: {
      message: "Lanjutkan pengeditan dari bagian terakhir Anda?",
    },
  },
  dateModifiedRemotely: "Tanggal diubah dari jarak jauh",
  deleteRecordsConfirm: {
    title: "Hapus data",
    message: "Hapus data isian yang dipilih?",
  },
  duplicateKey: {
    title: "Kunci duplikat",
    message: `Data isian lain dengan kunci yang sama ({{keyValues}}) sudah ada.`,
  },
  exportRecords: {
    title: "Ekspor",
  },
  fetchRecord: "Ambil data isian",
  fetchRecords: {
    title: "$t(common:fetch)",
    error: {
      surveyNotVisibleInMobile:
        "Tidak dapat mengambil data isian: survei ini seharusnya tidak terlihat di Arena Mobile",
      recordsDownloadNotAllowed:
        "Pengambilan data isian dari server Arena tidak diizinkan",
    },
  },
  filters: {
    toSend: "Untuk dikirim ({{total}})",
    withErrors: "Dengan kesalahan ({{total}})",
    modifiedToday: "Diubah hari ini ({{total}})",
  },
  importRecordsFromFile: {
    title: "Impor",
    confirmMessage: `Impor data isan dari berkas yang dipilih
  {{fileName}}?`,
    invalidFileType: "Jenis berkas tidak valid (diharapkan .zip)",
    overwriteExistingRecords: "Timpa data yang ada",
    selectFile: "Pilih berkas",
  },
  importCompleteSuccessfully: `Impor data isian telah selesai dengan sukses!
  - {{processedRecords}} data isan diproses
  - {{insertedRecords}} data isian dimasukkan
  - {{updatedRecords}} data isian diperbarui`,
  importFailed: "Impor data isian gagal: {{details}}",
  loadStatus: {
    title: "Dimuat",
    C: "Selesai",
    P: "Sebagian (tanpa berkas)",
    S: "Hanya ringkasan",
  },
  noRecordsMatchingFilters:
    "Tidak ada catatan yang cocok dengan filter yang dipilih",
  origin: { title: "Asal", L: "Lokal", R: "Jarak Jauh" },
  owner: "Pemilik",
  readOnly: "Hanya baca",
  readOnlyOfAnotherUserGroup:
    "Catatan grup pengguna lain: dapat dilihat atau dikloning, tetapi tidak dapat diedit",
  readOnlyRole:
    "Peran Anda dalam survei ini memungkinkan melihat catatan, tetapi tidak mengeditnya",
  recordHasErrorsOrWarningsTooltip:
    "Data isian memiliki {{count}} {{itemsTypeText}}",
  recordType: {
    all: "Semua data isian",
    local: "Data isian di perangkat",
  },
  revalidateRecords: {
    title: "Validasi ulang",
    allRecordsTitle: "Validasi ulang semua data isian",
    confirm: {
      message:
        "Hitung ulang validasi untuk {{recordsCount}} data isian yang dipilih? Gunakan ini jika data isian menampilkan kesalahan atau peringatan yang tidak dapat Anda temukan saat mengeditnya.",
    },
    completeSuccessfully: "Data isian berhasil divalidasi ulang!",
  },
  sendData: {
    error: {
      generic: "Tidak dapat mengirim data ke server: {{details}}",
      surveyNotVisibleInMobile:
        "Survei saat ini seharusnya tidak terlihat di Arena Mobile",
      recordsUploadNotAllowed: "Mengunggah catatan ke server tidak diizinkan",
      recordsWithErrorsUploadNotAllowed:
        "Mengunggah catatan dengan kesalahan validasi ke server tidak diizinkan",
    },
  },
  uploadState: {
    title: "Terkirim",
    notUploaded: "Belum dikirim",
    modifiedAfterUpload: "Diubah setelah dikirim",
    uploaded: "Terkirim ke server",
  },
};
