
/* =====================================
   MIDNIGHT 2027
   Bilingual Language System
   Created by Archive Figure
===================================== */

const MidnightLanguage = {
  current: localStorage.getItem("midnight-language") || "id",

  translations: {
    id: {
      home: "Beranda",
      explore: "Jelajahi",
      countdown: "Hitung Mundur",
      celebration: "Perayaan",
      wishes: "Harapan",
      memories: "Kenangan",
      finale: "Penutup",
      enter: "Mulai Pengalaman",
      discover: "Jelajahi Lebih Lanjut",
      next: "Selanjutnya",
      previous: "Sebelumnya"
    },

    en: {
      home: "Home",
      explore: "Explore",
      countdown: "Countdown",
      celebration: "Celebration",
      wishes: "Wishes",
      memories: "Memories",
      finale: "Finale",
      enter: "Enter the Experience",
      discover: "Discover More",
      next: "Continue",
      previous: "Previous"
    }
  },

  init() {
    this.apply();
    this.bindButtons();
  },

  apply() {
    document.documentElement.lang = this.current;

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const translation = this.translations[this.current][key];

      if (translation) {
        element.textContent = translation;
      }
    });

    document.querySelectorAll("[data-language-toggle]").forEach(button => {
      button.textContent = this.current.toUpperCase();
    });
  },

  toggle() {
    this.current = this.current === "id" ? "en" : "id";

    localStorage.setItem("midnight-language", this.current);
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
