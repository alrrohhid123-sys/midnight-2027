
/* =====================================
   MIDNIGHT 2027
   Navigation Controller
   Created by Archive Figure
===================================== */

const MidnightNavigation = {
  init() {
    this.setupMenu();
    this.setupActiveLinks();
    this.setupKeyboard();
  },

  setupMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const nav = document.querySelector("[data-navigation]");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");

      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });
  },

  setupActiveLinks() {
    const current = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("[data-page-link]").forEach(link => {
      const target = link.getAttribute("href");

      if (target === current) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  },

  setupKeyboard() {
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        const nav = document.querySelector("[data-navigation]");
        const toggle = document.querySelector("[data-menu-toggle]");

        nav?.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        toggle?.setAttribute("aria-expanded", "false");
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightNavigation.init();
});
