
/* =========================================
   MIDNIGHT 2027
   ARCHIVE FIGURE
   INTERACTIVE EXPERIENCE ENGINE
========================================= */

"use strict";

/* =========================================
   01. ELEMENT REFERENCES
========================================= */

const starCanvas = document.getElementById("starCanvas");
const fireworksCanvas = document.getElementById("fireworksCanvas");

const starCtx = starCanvas.getContext("2d");
const fireCtx = fireworksCanvas.getContext("2d");

const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

const fireworksStage = document.getElementById("fireworksStage");
const fireworksButton = document.getElementById("fireworksButton");
const finaleButton = document.getElementById("finaleButton");

const wishAuthor = document.getElementById("wishAuthor");
const wishPreview = document.getElementById("wishPreview");

let width = window.innerWidth;
let height = window.innerHeight;

let fireworks = [];
let particles = [];
let stars = [];

let animationFrame = null;


/* =========================================
   02. CANVAS RESIZE
========================================= */

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;

  [starCanvas, fireworksCanvas].forEach(canvas => {
    canvas.width = Math.round(width * devicePixelRatio);
    canvas.height = Math.round(height * devicePixelRatio);

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    const ctx = canvas.getContext("2d");
    ctx.setTransform(
      devicePixelRatio, 0,
      0, devicePixelRatio,
      0, 0
    );
  });

  createStars();
}

window.addEventListener("resize", resizeCanvas);


/* =========================================
   03. STAR FIELD
========================================= */

function createStars() {
  stars = [];

  const count = Math.min(
    180,
    Math.floor(width * height / 6500)
  );

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + .3,
      alpha: Math.random() * .7 + .2,
      speed: Math.random() * .012 + .003,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function drawStars(time) {
  starCtx.clearRect(0, 0, width, height);

  stars.forEach(star => {
    const glow =
      star.alpha *
      (.55 + Math.sin(time * star.speed + star.phase) * .35);

    starCtx.beginPath();

    starCtx.arc(
      star.x,
      star.y,
      star.radius,
      0,
      Math.PI * 2
    );

    starCtx.fillStyle =
      `rgba(242,220,170,${glow})`;

    starCtx.fill();
  });

  requestAnimationFrame(drawStars);
}


/* =========================================
   04. REAL-TIME WIB COUNTDOWN
========================================= */

// 1 January 2027, 00:00 WIB
// Equivalent to 31 December 2026, 17:00 UTC.

const newYearTarget = new Date(
  "2026-12-31T17:00:00Z"
).getTime();

const pad = number => String(number).padStart(2, "0");

function updateCountdown() {
  const remaining = newYearTarget - Date.now();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (remaining <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    document.querySelector(".countdown-note").textContent =
      "HAPPY NEW YEAR 2027";

    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor(remaining / 3600000) % 24;
  const minutes = Math.floor(remaining / 60000) % 60;
  const seconds = Math.floor(remaining / 1000) % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================================
   05. FIREWORKS PARTICLE ENGINE
========================================= */

const colors = [
  "#F5D78B",
  "#E8C77F",
  "#FFFFFF",
  "#C6A65D",
  "#E9B86C",
  "#D9E5F4"
];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework(x, y) {
  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  const count = Math.floor(random(55, 100));

  for (let i = 0; i < count; i++) {
    const angle = Math.PI * 2 * i / count;
    const speed = random(1.2, 5.2);

    particles.push({
      x,
      y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      alpha: 1,
      decay: random(.009, .019),

      radius: random(1, 2.6),

      color,

      gravity: .035,
      friction: .985
    });
  }

  // Small sparkling trails
  for (let i = 0; i < 20; i++) {
    particles.push({
      x,
      y,

      vx: random(-3, 3),
      vy: random(-3, 3),

      alpha: 1,
      decay: random(.018, .035),

      radius: random(.5, 1.5),

      color: "#FFFFFF",

      gravity: .025,
      friction: .97
    });
  }
}

function drawFireworks() {
  fireCtx.clearRect(0, 0, width, height);

  particles = particles.filter(particle => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vx *= particle.friction;
    particle.vy *= particle.friction;

    particle.vy += particle.gravity;

    particle.alpha -= particle.decay;

    if (particle.alpha <= 0) {
      return false;
    }

    fireCtx.beginPath();

    fireCtx.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    fireCtx.fillStyle = particle.color;
    fireCtx.globalAlpha = particle.alpha;

    fireCtx.shadowBlur = 12;
    fireCtx.shadowColor = particle.color;

    fireCtx.fill();

    fireCtx.shadowBlur = 0;
    fireCtx.globalAlpha = 1;

    return true;
  });

  requestAnimationFrame(drawFireworks);
}


/* =========================================
   06. INTERACTIVE FIREWORKS
========================================= */

function launchFirework(x, y) {
  createFirework(x, y);
}

fireworksStage.addEventListener("click", event => {
  launchFirework(event.clientX, event.clientY);
});

fireworksButton.addEventListener("click", event => {
  event.stopPropagation();

  const rect = fireworksStage.getBoundingClientRect();

  launchFirework(
    rect.left + rect.width * .5,
    rect.top + rect.height * .35
  );
});

// Random atmospheric fireworks inside the stage

function ambientFireworks() {
  const rect = fireworksStage.getBoundingClientRect();

  if (
    rect.bottom > 0 &&
    rect.top < height &&
    Math.random() > .45
  ) {
    launchFirework(
      random(rect.left + 30, rect.right - 30),
      random(rect.top + 40, rect.bottom - 40)
    );
  }
}

setInterval(ambientFireworks, 1800);


/* =========================================
   07. GRAND FINALE
========================================= */

function grandFinale() {
  const centerX = width / 2;
  const centerY = height * .4;

  for (let i = 0; i < 14; i++) {
    setTimeout(() => {
      launchFirework(
        random(centerX - width * .38, centerX + width * .38),
        random(centerY - 150, centerY + 180)
      );
    }, i * 180);
  }
}

finaleButton.addEventListener("click", () => {
  grandFinale();
});


/* =========================================
   08. WISH CARD GENERATOR
========================================= */

const nameInput = document.getElementById("visitorName");
const wishInput = document.getElementById("visitorWish");

const generateWish = document.getElementById("generateWish");
const downloadWish = document.getElementById("downloadWish");

let currentWish = {
  name: "SOMEONE WITH A DREAM",
  message:
    "May this year bring new hope, beautiful memories and endless possibilities."
};

function generateCard() {
  const name = nameInput.value.trim();
  const message = wishInput.value.trim();

  if (!name || !message) {
    alert("Please enter your name and your wish first.");
    return;
  }

  currentWish = {
    name: name,
    message: message
  };

  wishAuthor.textContent = "— " + name.toUpperCase();
  wishPreview.textContent = message;

  document.getElementById("wishCard").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

generateWish.addEventListener("click", generateCard);


/* =========================================
   09. DOWNLOAD WISH CARD
========================================= */

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];

  let line = "";

  words.forEach(word => {
    const test = line ? line + " " + word : word;

    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });

  if (line) lines.push(line);

  return lines;
}

function downloadCard() {
  const canvas = document.createElement("canvas");

  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(
    0, 0, 1080, 1350
  );

  gradient.addColorStop(0, "#111C30");
  gradient.addColorStop(1, "#060911");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1350);

  // Decorative border

  ctx.strokeStyle = "#B89B5D";
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, 990, 1260);

  ctx.strokeStyle = "rgba(216,182,109,.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(60, 60, 960, 1230);

  // Decorative symbol

  ctx.textAlign = "center";
  ctx.fillStyle = "#D8B66D";
  ctx.font = "50px Georgia";
  ctx.fillText("✦", 540, 190);

  // Main heading

  ctx.fillStyle = "#D8B66D";
  ctx.font = "20px Arial";
  ctx.letterSpacing = "7px";
  ctx.fillText("A PERSONAL MESSAGE", 540, 290);

  ctx.fillStyle = "#F5E6C5";
  ctx.font = "bold 83px Georgia";
  ctx.fillText("MY WISH", 540, 430);
  ctx.fillText("FOR 2027", 540, 525);

  // Divider

  ctx.fillStyle = "#D8B66D";
  ctx.fillRect(470, 575, 140, 2);

  // Message

  ctx.fillStyle = "#E0E1E7";
  ctx.font = "36px Georgia";

  const lines = wrapText(
    ctx,
    currentWish.message,
    800
  );

  const lineHeight = 58;
  const messageStartY =
    700 - ((lines.length - 1) * lineHeight) / 2;

  lines.forEach((line, index) => {
    ctx.fillText(
      line,
      540,
      messageStartY + index * lineHeight
    );
  });

  // Author

  ctx.fillStyle = "#D8B66D";
  ctx.font = "22px Arial";

  ctx.fillText(
    "— " + currentWish.name.toUpperCase(),
    540,
    970
  );

  // Year

  ctx.globalAlpha = .13;
  ctx.font = "bold 180px Georgia";
  ctx.fillText("2027", 540, 1170);
  ctx.globalAlpha = 1;

  // Footer

  ctx.fillStyle = "#B8BECA";
  ctx.font = "16px Arial";
  ctx.fillText(
    "CREATED WITH MIDNIGHT 2027",
    540,
    1245
  );

  const link = document.createElement("a");

  link.download = "MIDNIGHT-2027-WISH.png";
  link.href = canvas.toDataURL("image/png");

  link.click();
}

downloadWish.addEventListener("click", () => {
  downloadCard();
});


/* =========================================
   10. ORIGINAL AMBIENT MUSIC
========================================= */

// Original synthesized ambient theme.
// No copyrighted recording or external audio file.

let audioContext = null;
let masterGain = null;
let musicPlaying = false;
let musicNodes = [];

function startMusic() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    musicLabel.textContent = "UNAVAILABLE";
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;

    masterGain.connect(audioContext.destination);
  }

  audioContext.resume().then(() => {
    if (musicPlaying) return;

    musicPlaying = true;

    // Warm atmospheric chord tones
    const notes = [
      110,
      164.81,
      220,
      261.63,
      329.63
    ];

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = index % 2 === 0
        ? "sine"
        : "triangle";

      oscillator.frequency.value = frequency;

      gain.gain.value = index === 0 ? .16 : .045;

      oscillator.connect(gain);
      gain.connect(masterGain);

      oscillator.start();

      musicNodes.push({
        oscillator,
        gain
      });
    });

    masterGain.gain.setTargetAtTime(
      .55,
      audioContext.currentTime,
      2
    );

    musicLabel.textContent = "MUSIC ON";
    musicToggle.classList.add("playing");
  });
}

function stopMusic() {
  if (!audioContext || !musicPlaying) return;

  musicPlaying = false;

  masterGain.gain.setTargetAtTime(
    0,
    audioContext.currentTime,
    .3
  );

  setTimeout(() => {
    if (!musicPlaying) {
      musicNodes.forEach(node => {
        try {
          node.oscillator.stop();
        } catch (error) {}

        node.oscillator.disconnect();
        node.gain.disconnect();
      });

      musicNodes = [];
    }
  }, 1500);

  musicLabel.textContent = "MUSIC OFF";
  musicToggle.classList.remove("playing");
}

musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});


/* =========================================
   11. INITIALIZE
========================================= */

resizeCanvas();

requestAnimationFrame(drawStars);
requestAnimationFrame(drawFireworks);

console.log(
  "%c MIDNIGHT 2027 ",
  "background:#111c30;color:#d8b66d;font-size:20px;padding:12px;"
);

console.log(
  "Created by Archive Figure."
);
