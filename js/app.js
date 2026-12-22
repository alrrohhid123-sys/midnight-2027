
/* =====================================
   MIDNIGHT 2027
   Main Application Controller
   Created by Archive Figure
===================================== */

const MidnightApp = {
  config: {
    name: "MIDNIGHT 2027",
    version: "3.0.0",
    timezone: "Asia/Jakarta",
    language: "id"
  },

  init() {
    document.documentElement.dataset.app = "midnight-2027";

    this.setCurrentYear();
    this.setActivePage();
    this.initializeReveal();

    console.log(
      "%c MIDNIGHT 2027 ",
      "background:#d6b36a;color:#080d1b;padding:8px 14px;font-weight:bold;"
    );

    console.log("Created by Archive Figure");
    console.log("Main application initialized.");
  },

  setCurrentYear() {
    document.querySelectorAll("[data-current-year]")
      .forEach(element => {
        element.textContent = "2027";
      });
  },

  setActivePage() {
    const currentPage =
      location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("[data-page-link]")
      .forEach(link => {
        const target = link.getAttribute("href");

        if (!target) return;

        const targetPage = target.split("/").pop();

        if (targetPage === currentPage) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        }
      });
  },

  initializeReveal() {
    const elements =
      document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    elements.forEach(element => {
      observer.observe(element);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightApp.init();
});
