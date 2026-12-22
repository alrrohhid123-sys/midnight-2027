
const MidnightWorldClock = {
  cities: [
    { name: "Auckland", zone: "Pacific/Auckland" },
    { name: "Sydney", zone: "Australia/Sydney" },
    { name: "Tokyo", zone: "Asia/Tokyo" },
    { name: "Singapore", zone: "Asia/Singapore" },
    { name: "Jakarta", zone: "Asia/Jakarta" },
    { name: "Dubai", zone: "Asia/Dubai" },
    { name: "London", zone: "Europe/London" },
    { name: "Paris", zone: "Europe/Paris" },
    { name: "New York", zone: "America/New_York" },
    { name: "Los Angeles", zone: "America/Los_Angeles" }
  ],

  formatTime(zone) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(new Date());
  },

  update() {
    document.querySelectorAll("[data-world-clock]").forEach(element => {
      const zone = element.dataset.worldClock;
      element.textContent = this.formatTime(zone);
    });

    document.querySelectorAll("[data-world-date]").forEach(element => {
      const zone = element.dataset.worldDate;
      element.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(new Date());
    });
  },

  init() {
    if (!document.querySelector("[data-world-clock]")) return;

    this.update();
    setInterval(() => this.update(), 1000);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightWorldClock.init();
});
