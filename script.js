
/* ==========================================
   MIDNIGHT 2027
   THE FULL EXPERIENCE
   Created by Archive Figure
========================================== */

const $ = (id) => document.getElementById(id);

const scenes = [...document.querySelectorAll(".scene")];
let currentScene = 0;
let currentLanguage = "id";

/* ==========================================
   SCENE NAVIGATION
========================================== */

const progressBar = $("progressBar");
const sceneIndicator = $("sceneIndicator");
const backButton = $("backButton");
const nextButton = $("nextButton");

function showScene(index) {
  if (index < 0 || index >= scenes.length) return;

  currentScene = index;

  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === currentScene);
    scene.setAttribute("aria-hidden", i !== currentScene);
  });

  backButton.disabled = currentScene === 0;

  nextButton.disabled = currentScene === scenes.length - 1;
  nextButton.textContent =
    currentScene === scenes.length - 1 ? "FINISH" : "NEXT →";

  sceneIndicator.textContent =
    `${String(currentScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;

  progressBar.style.width =
    `${((currentScene + 1) / scenes.length) * 100}%`;

  if (currentScene === 6) {
    setTimeout(() => {
      launchFinale();
    }, 800);
  }
}

function nextScene() {
  if (currentScene < scenes.length - 1) {
    showScene(currentScene + 1);
  }
}

function previousScene() {
  if (currentScene > 0) {
    showScene(currentScene - 1);
  }
}

$("enterButton").addEventListener("click", () => showScene(1));
backButton.addEventListener("click", previousScene);
nextButton.addEventListener("click", nextScene);

$("homeButton").addEventListener("click", (event) => {
  event.preventDefault();
  showScene(0);
});

document.addEventListener("keydown", (event) => {
  if (
    event.target.matches("input, textarea") ||
    event.target.isContentEditable
  ) return;

  if (event.key === "ArrowRight") nextScene();
  if (event.key === "ArrowLeft") previousScene();
  if (event.key === "Home") showScene(0);
});

/* Mobile swipe navigation */

let touchStartX = 0;
let touchStartY = 0;

$("experience").addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
  touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

$("experience").addEventListener("touchend", (event) => {
  const dx = event.changedTouches[0].screenX - touchStartX;
  const dy = event.changedTouches[0].screenY - touchStartY;

  if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    if (dx < 0) nextScene();
    else previousScene();
  }
}, { passive: true });

showScene(0);


/* ==========================================
   LANGUAGE SWITCH
========================================== */

const languageButton = $("languageButton");

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "id" ? "en" : "id";

  document.querySelectorAll("[data-id][data-en]").forEach((element) => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageButton.textContent =
    currentLanguage === "id" ? "ID / EN" : "EN / ID";
});


/* ==========================================
   WIB COUNTDOWN
========================================== */

const targetDate = new Date("2027-01-01T00:00:00+07:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const difference = targetDate - now;

  if (difference <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";

    document.querySelector("#scene2 .section-title").innerHTML =
      "The moment<br><span>is here.</span>";

    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ==========================================
   STAR BACKGROUND
========================================== */

const starCanvas = $("starCanvas");
const starCtx = starCanvas.getContext("2d");

let stars = [];
let starWidth = 0;
let starHeight = 0;

function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  starWidth = window.innerWidth;
  starHeight = window.innerHeight;

  starCanvas.width = starWidth * ratio;
  starCanvas.height = starHeight * ratio;

  starCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

  stars = Array.from({
    length: Math.min(180, Math.floor(starWidth * starHeight / 6500))
  }, () => ({
    x: Math.random() * starWidth,
    y: Math.random() * starHeight,
    radius: Math.random() * 1.4 + .2,
    alpha: Math.random() * .65 + .2,
    speed: Math.random() * .012 + .003,
    phase: Math.random() * Math.PI * 2
  }));
}

function animateStars(time) {
  starCtx.clearRect(0, 0, starWidth, starHeight);

  stars.forEach((star) => {
    const alpha = star.alpha *
      (.65 + Math.sin(time * star.speed + star.phase) * .35);

    starCtx.beginPath();
    starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(244,223,177,${alpha})`;
    starCtx.fill();
  });

  requestAnimationFrame(animateStars);
}

resizeStars();
requestAnimationFrame(animateStars);


/* ==========================================
   FIREWORKS ENGINE
========================================== */

const fireworksCanvas = $("fireworksCanvas");
const fwCtx = fireworksCanvas.getContext("2d");

let fwWidth = 0;
let fwHeight = 0;
let particles = [];
let rockets = [];
let finaleRunning = false;

const fireworkColors = [
  "#f4dfb1",
  "#d8b779",
  "#ffffff",
  "#e6a85c",
  "#c5d7ff",
  "#f3b8a6",
  "#d9c3ff"
];

function resizeFireworks() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  fwWidth = window.innerWidth;
  fwHeight = window.innerHeight;

  fireworksCanvas.width = fwWidth * ratio;
  fireworksCanvas.height = fwHeight * ratio;

  fwCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchFirework(x, y) {
  const color = fireworkColors[
    Math.floor(Math.random() * fireworkColors.length)
  ];

  const count = 65 + Math.floor(Math.random() * 45);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4.5 + 1.1;

    particles.push({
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
}

function launchRocket(x, y) {
  rockets.push({
    x,
    y: fwHeight + 5,
    targetY: y,
    speed: Math.random() * 4 + 6,
    color: fireworkColors[
      Math.floor(Math.random() * fireworkColors.length)
    ]
  });
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwWidth, fwHeight);

  rockets.forEach((rocket, index) => {
    rocket.y -= rocket.speed;

    fwCtx.beginPath();
    fwCtx.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
    fwCtx.fillStyle = rocket.color;
    fwCtx.fill();

    if (rocket.y <= rocket.targetY) {
      launchFirework(rocket.x, rocket.y);
      rockets.splice(index, 1);
    }
  });

  particles = particles.filter((particle) => particle.life > 0);

  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.vx *= .99;
    particle.vy *= .99;
    particle.life -= particle.decay;

    fwCtx.globalAlpha = Math.max(0, particle.life);
    fwCtx.fillStyle = particle.color;
    fwCtx.beginPath();
    fwCtx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );
    fwCtx.fill();
  });

  fwCtx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

resizeFireworks();
requestAnimationFrame(animateFireworks);


/* Interactive fireworks area */

$("fireworksStage").addEventListener("click", (event) => {
  const rect = $("fireworksStage").getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  launchFirework(
    rect.left + x,
    rect.top + y
  );
});

$("fireworksButton").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      launchRocket(
        fwWidth * (.15 + Math.random() * .7),
        fwHeight * (.2 + Math.random() * .4)
      );
    }, i * 180);
  }
});


/* ==========================================
   GRAND FINALE
========================================== */

function launchFinale() {
  if (finaleRunning) return;

  finaleRunning = true;

  for (let i = 0; i < 22; i++) {
    setTimeout(() => {
      launchRocket(
        fwWidth * (.08 + Math.random() * .84),
        fwHeight * (.12 + Math.random() * .55)
      );
    }, i * 220);
  }

  setTimeout(() => {
    finaleRunning = false;
  }, 6500);
}

$("finaleButton").addEventListener("click", () => {
  launchFinale();
});


/* ==========================================
   WISH CARD
========================================== */

function updateWishPreview() {
  const name = $("visitorName").value.trim();
  const wish = $("visitorWish").value.trim();

  $("wishAuthor").textContent = name || "YOUR NAME";

  $("wishPreview").textContent =
    wish || "A year of beautiful beginnings.";
}

$("visitorName").addEventListener("input", updateWishPreview);
$("visitorWish").addEventListener("input", updateWishPreview);

$("generateWish").addEventListener("click", () => {
  const name = $("visitorName").value.trim();
  const wish = $("visitorWish").value.trim();

  if (!name || !wish) {
    alert("Please enter your name and your wish first.");
    return;
  }

  updateWishPreview();

  $("downloadWish").textContent = "✓ YOUR CARD IS READY";
});

$("downloadWish").addEventListener("click", () => {
  const name = $("visitorName").value.trim();
  const wish = $("visitorWish").value.trim();

  if (!name || !wish) {
    alert("Please enter your name and wish first.");
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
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
  ctx.fillText("✦  A MESSAGE FOR THE NEW YEAR  ✦", 540, 260);

  ctx.fillStyle = "#f4dfb1";
  ctx.font = "bold 125px Georgia";
  ctx.fillText("2027", 540, 470);

  ctx.fillStyle = "#f4f0e8";
  ctx.font = "48px Georgia";

  const words = wish.split(/\s+/);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const test = line ? line + " " + word : word;

    if (ctx.measureText(test).width > 780 && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });

  if (line) lines.push(line);

  const visibleLines = lines.slice(0, 5);
  const startY = 650 - (visibleLines.length - 1) * 34;

  visibleLines.forEach((text, index) => {
    ctx.fillText(text, 540, startY + index * 75);
  });

  ctx.fillStyle = "#d8b779";
  ctx.font = "30px Arial";
  ctx.fillText("WITH BEST WISHES,", 540, 1050);

  ctx.fillStyle = "#f4dfb1";
  ctx.font = "46px Georgia";
  ctx.fillText(name.slice(0, 30), 540, 1120);

  ctx.fillStyle = "rgba(244,223,177,.65)";
  ctx.font = "24px Arial";
  ctx.fillText("CREATED BY ARCHIVE FIGURE", 540, 1220);

  const link = document.createElement("a");
  link.download = "MIDNIGHT-2027-WISH.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});


/* ==========================================
   ORIGINAL AMBIENT MUSIC
========================================== */

let audioContext = null;
let masterGain = null;
let musicPlaying = false;
let musicNodes = [];

function startMusic() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    alert("Audio is not supported by this browser.");
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioContext.destination);
  }

  audioContext.resume();

  const notes = [130.81, 164.81, 196.00, 261.63];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.value = index === 0 ? .12 : .045;

    oscillator.connect(gain);
    gain.connect(masterGain);

    oscillator.start();

    musicNodes.push({ oscillator, gain });
  });

  masterGain.gain.cancelScheduledValues(audioContext.currentTime);
  masterGain.gain.setTargetAtTime(
    .7,
    audioContext.currentTime,
    .8
  );

  musicPlaying = true;
  $("musicButton").textContent = "♫ MUSIC ON";
}

function stopMusic() {
  if (!audioContext || !masterGain) return;

  masterGain.gain.cancelScheduledValues(audioContext.currentTime);
  masterGain.gain.setTargetAtTime(
    0,
    audioContext.currentTime,
    .25
  );

  musicPlaying = false;
  $("musicButton").textContent = "♫ MUSIC OFF";

  setTimeout(() => {
    musicNodes.forEach(({ oscillator }) => {
      try { oscillator.stop(); } catch (_) {}
    });

    musicNodes = [];
  }, 1200);
}

$("musicButton").addEventListener("click", () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});


/* ==========================================
   FULLSCREEN
========================================== */

$("fullscreenButton").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    console.warn("Fullscreen unavailable:", error);
  }
});


/* ==========================================
   RESIZE
========================================== */

window.addEventListener("resize", () => {
  resizeStars();
  resizeFireworks();
});


/* ==========================================
   INITIALIZATION
========================================== */

updateWishPreview();

console.log(
  "%c MIDNIGHT 2027 ",
  "background:#10182a;color:#d8b779;padding:12px;font-size:18px"
);

console.log("Created by Archive Figure");
