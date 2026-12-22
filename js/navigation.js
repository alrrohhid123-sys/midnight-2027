
/* =====================================
   MIDNIGHT 2027
   SPA Navigation Controller
   Created by Archive Figure
===================================== */

const MidnightNavigation = {
  pages: [],
  links: [],
  toggle: null,
  nav: null,

  init() {
    this.pages = [...document.querySelectorAll("main .page")];
    this.links = [...document.querySelectorAll("[data-page-link]")];
    this.toggle = document.querySelector("[data-menu-toggle]");
    this.nav = document.querySelector("[data-navigation]");

    if (!this.pages.length) {
      console.error("MIDNIGHT 2027: No pages found.");
      return;
    }

    this.setupMenu();
    this.setupLinks();
    this.setupKeyboard();
    this.setupHistory();

    const requestedPage = location.hash.slice(1);
    const initialPage = this.pages.some(page => page.id === requestedPage)
      ? requestedPage
      : "home";

    this.showPage(initialPage, false);
  },

  showPage(pageId, updateURL = true) {
    const target = this.pages.find(page => page.id === pageId);

    if (!target) return;

    this.pages.forEach(page => {
      const isActive = page === target;

      page.classList.toggle("active", isActive);
      page.hidden = !isActive;
      page.setAttribute("aria-hidden", String(!isActive));
    });

    this.links.forEach(link => {
      const isActive = link.getAttribute("href") === `#${pageId}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (updateURL && location.hash !== `#${pageId}`) {
      history.pushState({ page: pageId }, "", `#${pageId}`);
    }

    this.closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });

    document.dispatchEvent(
      new CustomEvent("midnight:pagechange", {
        detail: { page: pageId }
      })
    );
  },

  setupLinks() {
    this.links.forEach(link => {
      link.addEventListener("click", event => {
        const pageId = link.getAttribute("href")?.slice(1);

        if (!pageId) return;
        if (!this.pages.some(page => page.id === pageId)) return;

        event.preventDefault();
        this.showPage(pageId);
      });
    });
  },

  setupMenu() {
    if (!this.toggle || !this.nav) return;

    this.toggle.addEventListener("click", () => {
      const isOpen = !this.nav.classList.contains("is-open");

      this.nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      this.toggle.setAttribute("aria-expanded", String(isOpen));
    });
  },

  closeMenu() {
    if (!this.nav || !this.toggle) return;

    this.nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    this.toggle.setAttribute("aria-expanded", "false");
  },

  setupKeyboard() {
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        this.closeMenu();
      }
    });
  },

  setupHistory() {
    window.addEventListener("popstate", () => {
      const pageId = location.hash.slice(1) || "home";
      this.showPage(pageId, false);
    });

    window.addEventListener("hashchange", () => {
      const pageId = location.hash.slice(1) || "home";

      if (this.pages.some(page => page.id === pageId)) {
        this.showPage(pageId, false);
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightNavigation.init();
});
