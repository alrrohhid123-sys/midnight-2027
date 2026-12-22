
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

    const closeMenu = () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");

      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    this.closeMenu = closeMenu;
  },

  setupActiveLinks() {
    const currentPath = location.pathname.replace(/\/+$/, "");

    document.querySelectorAll("[data-page-link]").forEach(link => {
      const target = new URL(link.getAttribute("href"), location.href);
      const targetPath = target.pathname.replace(/\/+$/, "");

      if (targetPath === currentPath) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  },

  setupKeyboard() {
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        this.closeMenu?.();
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightNavigation.init();
});
