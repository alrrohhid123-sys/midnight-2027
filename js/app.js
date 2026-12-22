
/* =====================================
   MIDNIGHT 2027
   Main Application Controller
   Created by Archive Figure
===================================== */

const MidnightApp = {
  config: {
    name: "MIDNIGHT 2027",
    version: "2.0.0",
    timezone: "Asia/Jakarta",
    language: "id"
  },

  init() {
    this.setCurrentYear();
    this.setActivePage();
    this.initializeReveal();
    this.initializeNavigation();

    document.documentElement.dataset.app = "midnight-2027";

    console.log(
      "%c MIDNIGHT 2027 ",
      "background:#d6b36a;color:#080d1b;padding:8px 14px;font-weight:bold;"
    );

    console.log("Created by Archive Figure");
    console.log("Experience initialized.");
  },

  setCurrentYear() {
    document.querySelectorAll("[data-current-year]")
      .forEach(element => {
        element.textContent = new Date().getFullYear();
      });
  },

  setActivePage() {
    const currentPage =
      location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("[data-page-link]")
      .forEach(link => {
        const target = link.getAttribute("href");

        if (target === currentPage) {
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
  },

  initializeNavigation() {
    const menuButton =
      document.querySelector("[data-menu-toggle]");

    const navigation =
      document.querySelector("[data-navigation]");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", () => {
      const isOpen =
        navigation.classList.toggle("is-open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightApp.init();
});
