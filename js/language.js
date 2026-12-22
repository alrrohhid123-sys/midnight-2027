
/* =====================================
   MIDNIGHT 2027
   Advanced Bilingual Language System
   Created by Archive Figure
===================================== */

const MidnightLanguage = {
  current: "id",

  translations: {
    id: {
      home: "Beranda",
      explore: "Jelajahi",
      countdown: "Hitung Mundur",
      celebration: "Perayaan",
      wishes: "Ruang Harapan",
      memories: "Galeri Kenangan",
      finale: "Penutup",
      chapter: "Perjalanan 2026",
      world: "Dunia di Tengah Malam",
      futureLetter: "Surat untuk Masa Depan",
      resolutions: "Resolusi 2027",
      inspiration: "Kata-Kata 2027",
      memoryVault: "Brankas Kenangan",
      enter: "Mulai Pengalaman",
      discover: "Jelajahi Lebih Lanjut",
      next: "Selanjutnya",
      previous: "Sebelumnya",
      back: "Kembali",
      start: "Mulai",
      save: "Simpan",
      download: "Unduh",
      share: "Bagikan",
      delete: "Hapus",
      close: "Tutup",
      name: "Nama",
      message: "Pesan",
      category: "Kategori",
      title: "Judul",
      date: "Tanggal",
      musicOn: "Musik Aktif",
      musicOff: "Musik Nonaktif",
      loading: "Memuat...",
      welcome: "Selamat Datang",
      createdBy: "Dibuat oleh Archive Figure",
      tagline: "Tahun Baru. Babak Baru.",
      lastChapter: "Bab Terakhir",
      makeAWish: "Tuliskan Harapanmu",
      yourFuture: "Masa Depanmu",
      yourGoals: "Targetmu untuk 2027",
      newMemory: "Tambahkan Kenangan",
      randomQuote: "Kutipan Acak"
    },

    en: {
      home: "Home",
      explore: "Explore",
      countdown: "Countdown",
      celebration: "Celebration",
      wishes: "Wishing Room",
      memories: "Memory Gallery",
      finale: "Finale",
      chapter: "The Journey of 2026",
      world: "The World at Midnight",
      futureLetter: "Letter to My Future Self",
      resolutions: "2027 Resolutions",
      inspiration: "Words of 2027",
      memoryVault: "Memory Vault",
      enter: "Enter the Experience",
      discover: "Discover More",
      next: "Continue",
      previous: "Previous",
      back: "Back",
      start: "Start",
      save: "Save",
      download: "Download",
      share: "Share",
      delete: "Delete",
      close: "Close",
      name: "Name",
      message: "Message",
      category: "Category",
      title: "Title",
      date: "Date",
      musicOn: "Music On",
      musicOff: "Music Off",
      loading: "Loading...",
      welcome: "Welcome",
      createdBy: "Created by Archive Figure",
      tagline: "A New Year. A New Chapter.",
      lastChapter: "The Last Chapter",
      makeAWish: "Make Your Wish",
      yourFuture: "Your Future",
      yourGoals: "Your Goals for 2027",
      newMemory: "Add a Memory",
      randomQuote: "Random Quote"
    }
  },

  init() {
    try {
      const saved = localStorage.getItem("midnight-language");

      if (saved === "id" || saved === "en") {
        this.current = saved;
      }
    } catch (error) {
      console.warn("Language preference unavailable.");
    }

    this.apply();
    this.bindButtons();
  },

  apply() {
    const dictionary = this.translations[this.current];

    document.documentElement.lang = this.current;

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;

      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-language-toggle]").forEach(button => {
      button.textContent = this.current === "id" ? "EN" : "ID";
      button.setAttribute(
        "aria-label",
        this.current === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"
      );
    });

    document.dispatchEvent(
      new CustomEvent("midnight:languagechange", {
        detail: { language: this.current }
      })
    );
  },

  toggle() {
    this.current = this.current === "id" ? "en" : "id";

    try {
      localStorage.setItem("midnight-language", this.current);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    this.apply();
  },

  bindButtons() {
    document.querySelectorAll("[data-language-toggle]").forEach(button => {
      button.addEventListener("click", () => this.toggle());
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightLanguage.init();
});
