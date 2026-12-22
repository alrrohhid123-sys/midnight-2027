
/* ======================================================
   MIDNIGHT 2027
   THE FULL EXPERIENCE
   Created by Archive Figure
   Main JavaScript Engine v4.0
====================================================== */

"use strict";

/* ======================================================
   CONFIGURATION
====================================================== */

const Midnight = {
  config: {
    name: "MIDNIGHT 2027",
    version: "4.0.0",
    timezone: "Asia/Jakarta",
    targetDate: "2027-01-01T00:00:00+07:00",
    musicPath: "/midnight-2027/assets/audio/midnight-2027.mp3",
    maxWishLength: 180
  },

  state: {
    scene: 0,
    language: localStorage.getItem("midnight-language") || "id",
    musicPlaying: false,
    finaleRunning: false,
    fireworksEnabled: true,
    initialized: false
  },

  elements: {},

  init() {
    if (this.state.initialized) return;

    this.state.initialized = true;

    this.cacheElements();
    this.navigation.init();
    this.language.init();
    this.countdown.init();
    this.stars.init();
    this.fireworks.init();
    this.wishes.init();
    this.music.init();
    this.fullscreen.init();
    this.accessibility.init();

    this.navigation.show(0);
    this.updateYear();

    console.log(
      "%c MIDNIGHT 2027 ",
      "background:#d8b779;color:#080b16;padding:12px 20px;font-weight:bold;font-size:18px"
    );

    console.log("Created by Archive Figure");
    console.log("Experience engine initialized.");
  },

  cacheElements() {
    const ids = [
      "experience",
      "progressBar",
      "sceneIndicator",
      "backButton",
      "nextButton",
      "enterButton",
      "homeButton",
      "languageButton",
      "musicButton",
      "fullscreenButton",
      "fireworksCanvas",
      "starCanvas",
      "fireworksStage",
      "fireworksButton",
      "finaleButton",
      "visitorName",
      "visitorWish",
      "wishPreview",
      "wishAuthor",
      "generateWish",
      "downloadWish",
      "days",
      "hours",
      "minutes",
      "seconds"
    ];

    ids.forEach(id => {
      this.elements[id] = document.getElementById(id);
    });

    this.elements.scenes = [
      ...document.querySelectorAll(".scene")
    ];
  },

  updateYear() {
    document.querySelectorAll("[data-current-year]").forEach(el => {
      el.textContent = "2027";
    });
  }
};


/* ======================================================
   NAVIGATION SYSTEM
====================================================== */

Midnight.navigation = {

  init() {
    const e = Midnight.elements;

    e.enterButton?.addEventListener("click", () => {
      this.show(1);
    });

    e.homeButton?.addEventListener("click", event => {
      event.preventDefault();
      this.show(0);
    });

    e.backButton?.addEventListener("click", () => {
      this.previous();
    });

    e.nextButton?.addEventListener("click", () => {
      this.next();
    });

    document.addEventListener("keydown", event => {
      if (
        event.target.matches(
          "input, textarea, select, button"
        ) ||
        event.target.isContentEditable
      ) return;

      if (event.key === "ArrowRight") this.next();
      if (event.key === "ArrowLeft") this.previous();
      if (event.key === "Home") this.show(0);
    });

    this.setupSwipe();
  },

  show(index) {
    const scenes = Midnight.elements.scenes;

    if (index < 0 || index >= scenes.length) return;

    Midnight.state.scene = index;

    scenes.forEach((scene, i) => {
      const active = i === index;

      scene.classList.toggle("active", active);
      scene.setAttribute("aria-hidden", String(!active));
    });

    const e = Midnight.elements;

    if (e.backButton) {
      e.backButton.disabled = index === 0;
    }

    if (e.nextButton) {
      e.nextButton.disabled = index === scenes.length - 1;

      e.nextButton.textContent =
        index === scenes.length - 1
          ? "FINISH"
          : "NEXT →";
    }

    if (e.progressBar) {
      e.progressBar.style.width =
        `${((index + 1) / scenes.length) * 100}%`;
    }

    if (e.sceneIndicator) {
      e.sceneIndicator.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
    }

    if (index === scenes.length - 1) {
      setTimeout(() => {
        Midnight.fireworks.launchFinale();
      }, 800);
    }

    window.dispatchEvent(
      new CustomEvent("midnight:scenechange", {
        detail: { scene: index }
      })
    );
  },

  next() {
    this.show(Midnight.state.scene + 1);
  },

  previous() {
    this.show(Midnight.state.scene - 1);
  },

  setupSwipe() {
    const target = Midnight.elements.experience;

    if (!target) return;

    let startX = 0;
    let startY = 0;

    target.addEventListener("touchstart", event => {
      startX = event.changedTouches[0].screenX;
      startY = event.changedTouches[0].screenY;
    }, { passive: true });

    target.addEventListener("touchend", event => {
      const dx = event.changedTouches[0].screenX - startX;
      const dy = event.changedTouches[0].screenY - startY;

      if (
        Math.abs(dx) > 80 &&
        Math.abs(dx) > Math.abs(dy) * 1.3
      ) {
        dx < 0 ? this.next() : this.previous();
      }
    }, { passive: true });
  }
};


/* ======================================================
   LANGUAGE SYSTEM
====================================================== */

Midnight.language = {

  translations: {
    id: {
      entrance: "MASUK KE PENGALAMAN",
      journey: "Setiap perjalanan memiliki ceritanya sendiri. Ada hal yang kita rayakan, ada yang kita pelajari, dan ada yang harus kita lepaskan.",
      countdown: "AWAL YANG BARU",
      fireworks: "Sentuh area di bawah untuk meluncurkan kembang api.",
      wish: "Tuliskan harapanmu untuk tahun yang baru.",
      create: "BUAT KARTU HARAPAN",
      download: "UNDUH KARTU HARAPAN",
      next: "LANJUT →",
      back: "← KEMBALI"
    },

    en: {
      entrance: "ENTER THE EXPERIENCE",
      journey: "Every journey has its own story. There are things to celebrate, lessons to learn, and moments to let go.",
      countdown: "A NEW BEGINNING",
      fireworks: "Tap the area below to launch your fireworks.",
      wish: "Write down your wishes for the year ahead.",
      create: "CREATE MY WISH CARD",
      download: "DOWNLOAD WISH CARD",
      next: "NEXT →",
      back: "← BACK"
    }
  },

  init() {
    this.apply(Midnight.state.language);

    Midnight.elements.languageButton?.addEventListener(
      "click",
      () => {
        const next =
          Midnight.state.language === "id" ? "en" : "id";

        Midnight.state.language = next;

        localStorage.setItem("midnight-language", next);

        this.apply(next);
      }
    );
  },

  apply(language) {
    document.querySelectorAll("[data-id][data-en]").forEach(el => {
      el.textContent = el.dataset[language];
    });

    const button = Midnight.elements.languageButton;

    if (button) {
      button.textContent =
        language === "id" ? "ID / EN" : "EN / ID";
    }

    document.documentElement.lang = language;
  }
};


/* ======================================================
   WIB COUNTDOWN
====================================================== */

Midnight.countdown = {

  target: new Date(
    Midnight.config.targetDate
  ).getTime(),

  timer: null,

  init() {
    this.update();

    this.timer = setInterval(() => {
      this.update();
    }, 1000);
  },

  update() {
    const difference = this.target - Date.now();

    if (difference <= 0) {
      this.complete();
      return;
    }

    const days = Math.floor(
      difference / 86400000
    );

    const hours = Math.floor(
      (difference % 86400000) / 3600000
    );

    const minutes = Math.floor(
      (difference % 3600000) / 60000
    );

    const seconds = Math.floor(
      (difference % 60000) / 1000
    );

    this.set("days", days);
    this.set("hours", hours);
    this.set("minutes", minutes);
    this.set("seconds", seconds);
  },

  set(id, value) {
    const element = Midnight.elements[id];

    if (element) {
      element.textContent =
        String(value).padStart(2, "0");
    }
  },

  complete() {
    clearInterval(this.timer);

    ["days", "hours", "minutes", "seconds"].forEach(id => {
      this.set(id, 0);
    });

    const heading = document.querySelector(
      "#scene2 .section-title"
    );

    if (heading) {
      heading.innerHTML =
        "The moment<br><span>is here.</span>";
    }

    document.dispatchEvent(
      new CustomEvent("midnight:countdown-complete")
    );
  }
};


/* ======================================================
   CINEMATIC STAR BACKGROUND
====================================================== */

Midnight.stars = {

  canvas: null,
  ctx: null,
  stars: [],
  width: 0,
  height: 0,
  frame: null,

  init() {
    this.canvas = Midnight.elements.starCanvas;

    if (!this.canvas) return;

    this.ctx = this.canvas.getContext("2d");

    if (!this.ctx) return;

    this.resize();

    window.addEventListener("resize", () => {
      this.resize();
    });

    this.animate();
  },

  resize() {
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;

    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    this.stars = Array.from({
      length: Math.min(
        180,
        Math.floor(this.width * this.height / 6500)
      )
    }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      radius: Math.random() * 1.4 + .2,
      alpha: Math.random() * .65 + .2,
      speed: Math.random() * .012 + .003,
      phase: Math.random() * Math.PI * 2
    }));
  },

  animate(time = 0) {
    if (!this.ctx) return;

    this.ctx.clearRect(
      0,
      0,
      this.width,
      this.height
    );

    this.stars.forEach(star => {
      const alpha = star.alpha * (
        .65 +
        Math.sin(time * star.speed + star.phase) * .35
      );

      this.ctx.beginPath();

      this.ctx.arc(
        star.x,
        star.y,
        star.radius,
        0,
        Math.PI * 2
      );

      this.ctx.fillStyle =
        `rgba(244,223,177,${alpha})`;

      this.ctx.fill();
    });

    this.frame = requestAnimationFrame(
      t => this.animate(t)
    );
  }
};


/* ======================================================
   FIREWORKS ENGINE
====================================================== */

Midnight.fireworks = {

  canvas: null,
  ctx: null,

  width: 0,
  height: 0,

  particles: [],
  rockets: [],

  finaleTimer: null,

  colors: [
    "#f4dfb1",
    "#d8b779",
    "#ffffff",
    "#e6a85c",
    "#c5d7ff",
    "#f3b8a6",
    "#d9c3ff"
  ],

  init() {
    this.canvas = Midnight.elements.fireworksCanvas;

    if (!this.canvas) return;

    this.ctx = this.canvas.getContext("2d");

    if (!this.ctx) return;

    this.resize();

    window.addEventListener("resize", () => {
      this.resize();
    });

    this.animate();

    Midnight.elements.fireworksStage?.addEventListener(
      "click",
      event => {
        const rect = this.canvas.getBoundingClientRect();

        this.burst(
          event.clientX,
          event.clientY
        );
      }
    );

    Midnight.elements.fireworksButton?.addEventListener(
      "click",
      () => this.show();
    );

    Midnight.elements.finaleButton?.addEventListener(
      "click",
      () => this.launchFinale()
    );
  },

  resize() {
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;

    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  },

  randomColor() {
    return this.colors[
      Math.floor(Math.random() * this.colors.length)
    ];
  },

  burst(x, y) {
    const color = this.randomColor();

    const count = 65 + Math.floor(
      Math.random() * 45
    );

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.1;

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * .012 + .009,
        gravity: .035,
        color,
        size: Math.random() * 2 + .7
      });
    }
  },

  rocket(x, targetY) {
    this.rockets.push({
      x,
      y: this.height + 5,
      targetY,
      speed: Math.random() * 4 + 6,
      color: this.randomColor()
    });
  },

  show() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.rocket(
          this.width * (.15 + Math.random() * .7),
          this.height * (.2 + Math.random() * .4)
        );
      }, i * 180);
    }
  },

  launchFinale() {
    if (Midnight.state.finaleRunning) return;

    Midnight.state.finaleRunning = true;

    for (let i = 0; i < 22; i++) {
      setTimeout(() => {
        this.rocket(
          this.width * (.08 + Math.random() * .84),
          this.height * (.12 + Math.random() * .55)
        );
      }, i * 220);
    }

    setTimeout(() => {
      Midnight.state.finaleRunning = false;
    }, 6500);
  },

  animate() {
    if (!this.ctx) return;

    this.ctx.clearRect(
      0,
      0,
      this.width,
      this.height
    );

    this.rockets = this.rockets.filter(rocket => {
      rocket.y -= rocket.speed;

      this.ctx.beginPath();

      this.ctx.arc(
        rocket.x,
        rocket.y,
        2,
        0,
        Math.PI * 2
      );

      this.ctx.fillStyle = rocket.color;
      this.ctx.fill();

      if (rocket.y <= rocket.targetY) {
        this.burst(rocket.x, rocket.y);
        return false;
      }

      return true;
    });

    this.particles = this.particles.filter(
      particle => particle.life > 0
    );

    this.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.vy += particle.gravity;

      particle.vx *= .99;
      particle.vy *= .99;

      particle.life -= particle.decay;

      this.ctx.globalAlpha = Math.max(
        0,
        particle.life
      );

      this.ctx.fillStyle = particle.color;

      this.ctx.beginPath();

      this.ctx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      this.ctx.fill();
    });

    this.ctx.globalAlpha = 1;

    requestAnimationFrame(() => this.animate());
  }
};


/* ======================================================
   WISH CARD SYSTEM
====================================================== */

Midnight.wishes = {

  init() {
    const e = Midnight.elements;

    if (!e.visitorName || !e.visitorWish) return;

    e.visitorName.value =
      localStorage.getItem("midnight-name") || "";

    e.visitorWish.value =
      localStorage.getItem("midnight-wish") || "";

    e.visitorName.addEventListener(
      "input",
      () => this.updatePreview()
    );

    e.visitorWish.addEventListener(
      "input",
      () => this.updatePreview()
    );

    e.generateWish?.addEventListener(
      "click",
      () => this.generate()
    );

    e.downloadWish?.addEventListener(
      "click",
      () => this.download()
    );

    this.updatePreview();
  },

  getData() {
    const e = Midnight.elements;

    return {
      name: e.visitorName?.value.trim() || "",
      wish: e.visitorWish?.value.trim() || ""
    };
  },

  updatePreview() {
    const { name, wish } = this.getData();

    const e = Midnight.elements;

    if (e.wishAuthor) {
      e.wishAuthor.textContent = name || "YOUR NAME";
    }

    if (e.wishPreview) {
      e.wishPreview.textContent =
        wish || "A year of beautiful beginnings.";
    }

    localStorage.setItem("midnight-name", name);
    localStorage.setItem("midnight-wish", wish);
  },

  generate() {
    const { name, wish } = this.getData();

    if (!name || !wish) {
      alert("Please enter your name and your wish first.");
      return;
    }

    this.updatePreview();

    const button = Midnight.elements.downloadWish;

    if (button) {
      button.textContent = "✓ YOUR CARD IS READY";
    }
  },

  download() {
    const { name, wish } = this.getData();

    if (!name || !wish) {
      alert("Please enter your name and wish first.");
      return;
    }

    const canvas = document.createElement("canvas");

    canvas.width = 1080;
    canvas.height = 1350;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(
      0, 0, 1080, 1350
    );

    gradient.addColorStop(0, "#182033");
    gradient.addColorStop(.55, "#0b1020");
    gradient.addColorStop(1, "#151a27");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = "#d8b779";
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, 970, 1240);

    ctx.strokeStyle = "rgba(216,183,121,.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(75, 75, 930, 1200);

    ctx.textAlign = "center";

    ctx.fillStyle = "#d8b779";
    ctx.font = "28px Arial";

    ctx.fillText(
      "✦ A MESSAGE FOR THE NEW YEAR ✦",
      540,
      260
    );

    ctx.fillStyle = "#f4dfb1";
    ctx.font = "bold 125px Georgia";
    ctx.fillText("2027", 540, 470);

    ctx.fillStyle = "#f4f0e8";
    ctx.font = "48px Georgia";

    const words = wish.split(/\s+/);
    const lines = [];
    let line = "";

    words.forEach(word => {
      const test = line ? line + " " + word : word;

      if (
        ctx.measureText(test).width > 780 &&
        line
      ) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });

    if (line) lines.push(line);

    const visibleLines = lines.slice(0, 5);

    const startY =
      650 - (visibleLines.length - 1) * 34;

    visibleLines.forEach((text, index) => {
      ctx.fillText(
        text,
        540,
        startY + index * 75
      );
    });

    ctx.fillStyle = "#d8b779";
    ctx.font = "30px Arial";
    ctx.fillText("WITH BEST WISHES,", 540, 1050);

    ctx.fillStyle = "#f4dfb1";
    ctx.font = "46px Georgia";
    ctx.fillText(name.slice(0, 30), 540, 1120);

    ctx.fillStyle = "rgba(244,223,177,.65)";
    ctx.font = "24px Arial";
    ctx.fillText(
      "CREATED BY ARCHIVE FIGURE",
      540,
      1220
    );

    const link = document.createElement("a");

    link.download = "MIDNIGHT-2027-WISH.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
  }
};


/* ======================================================
   MP3 MUSIC PLAYER
====================================================== */

Midnight.music = {

  audio: null,

  init() {
    const button = Midnight.elements.musicButton;

    this.audio = new Audio(
      Midnight.config.musicPath
    );

    this.audio.loop = true;
    this.audio.volume = .45;
    this.audio.preload = "none";

    button?.addEventListener("click", () => {
      this.toggle();
    });

    this.audio.addEventListener("play", () => {
      Midnight.state.musicPlaying = true;
      this.update();
    });

    this.audio.addEventListener("pause", () => {
      Midnight.state.musicPlaying = false;
      this.update();
    });

    this.audio.addEventListener("error", () => {
      console.warn(
        "MIDNIGHT 2027: MP3 file could not be loaded."
      );
    });

    this.update();
  },

  async toggle() {
    if (!this.audio) return;

    if (this.audio.paused) {
      try {
        await this.audio.play();
      } catch (error) {
        console.warn("Music playback failed:", error);
        alert(
          "Music could not be played. Please check the MP3 file."
        );
      }
    } else {
      this.audio.pause();
    }
  },

  setVolume(value) {
    if (!this.audio) return;

    this.audio.volume = Math.max(
      0,
      Math.min(1, value)
    );
  },

  update() {
    const button = Midnight.elements.musicButton;

    if (!button) return;

    button.textContent =
      Midnight.state.musicPlaying
        ? "♫ MUSIC ON"
        : "♫ MUSIC OFF";
  }
};


/* ======================================================
   FULLSCREEN
====================================================== */

Midnight.fullscreen = {

  init() {
    Midnight.elements.fullscreenButton?.addEventListener(
      "click",
      () => this.toggle()
    );
  },

  async toggle() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.warn("Fullscreen unavailable:", error);
    }
  }
};


/* ======================================================
   ACCESSIBILITY
====================================================== */

Midnight.accessibility = {

  init() {
    document.querySelectorAll(".scene").forEach(
      (scene, index) => {
        scene.setAttribute(
          "aria-hidden",
          String(index !== 0)
        );
      }
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) {
          Midnight.stars.frame &&
            cancelAnimationFrame(Midnight.stars.frame);
        } else if (Midnight.stars.ctx) {
          Midnight.stars.animate();
        }
      }
    );
  }
};


/* ======================================================
   START APPLICATION
====================================================== */

document.addEventListener("DOMContentLoaded", () => {
  Midnight.init();
});
