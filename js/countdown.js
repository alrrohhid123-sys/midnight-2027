
/* =====================================
   MIDNIGHT 2027
   Countdown Engine
   Timezone: Asia/Jakarta (WIB)
   Created by Archive Figure
===================================== */

const MidnightCountdown = {
  targetDate: new Date("2027-01-01T00:00:00+07:00").getTime(),
  timer: null,

  init() {
    this.update();
    this.timer = setInterval(() => this.update(), 1000);
  },

  update() {
    const now = Date.now();
    const distance = this.targetDate - now;

    if (distance <= 0) {
      this.showCelebration();
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
      (distance % (1000 * 60)) / 1000
    );

    this.setValue("[data-countdown-days]", days);
    this.setValue("[data-countdown-hours]", hours);
    this.setValue("[data-countdown-minutes]", minutes);
    this.setValue("[data-countdown-seconds]", seconds);
  },

  setValue(selector, value) {
    document.querySelectorAll(selector).forEach(element => {
      element.textContent = String(value).padStart(2, "0");
    });
  },

  showCelebration() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    this.setValue("[data-countdown-days]", 0);
    this.setValue("[data-countdown-hours]", 0);
    this.setValue("[data-countdown-minutes]", 0);
    this.setValue("[data-countdown-seconds]", 0);

    document.querySelectorAll("[data-countdown-status]").forEach(element => {
      element.textContent = "HAPPY NEW YEAR 2027";
    });

    document.dispatchEvent(
      new CustomEvent("midnight:countdown-complete")
    );
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightCountdown.init();
});
