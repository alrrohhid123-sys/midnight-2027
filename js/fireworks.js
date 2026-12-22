
const MidnightFireworks = {
  canvas: null,
  ctx: null,
  particles: [],
  animationFrame: null,
  running: false,

  colors: [
    "#d6b36a",
    "#f0d99b",
    "#ffffff",
    "#e7a6a6",
    "#9db9e8",
    "#c9a7e8"
  ],

  resize() {
    if (!this.canvas) return;

    const rect = this.canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = rect.width * ratio;
    this.canvas.height = rect.height * ratio;

    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  },

  launch(x, y) {
    if (!this.canvas) return;

    const rect = this.canvas.getBoundingClientRect();
    const centerX = x ?? Math.random() * rect.width;
    const centerY = y ?? rect.height * (0.2 + Math.random() * 0.45);
    const color = this.colors[
      Math.floor(Math.random() * this.colors.length)
    ];

    const amount = 75 + Math.floor(Math.random() * 45);

    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5;

      this.particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70 + Math.random() * 35,
        maxLife: 105,
        radius: 1 + Math.random() * 2,
        color
      });
    }

    if (!this.running) this.animate();
  },

  animate() {
    if (!this.canvas || !this.ctx) return;

    this.running = true;

    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;

    this.ctx.clearRect(0, 0, width, height);

    this.particles = this.particles.filter(p => p.life > 0);

    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.vx *= 0.99;
      p.life--;

      const opacity = Math.max(0, p.life / p.maxLife);

      this.ctx.globalAlpha = opacity;
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = p.color;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });

    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;

    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(
        () => this.animate()
      );
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, width, height);
    }
  },

  bindControls() {
    document.querySelectorAll("[data-fireworks-launch]")
      .forEach(button => {
        button.addEventListener("click", () => this.launch());
      });

    if (this.canvas) {
      this.canvas.addEventListener("click", event => {
        const rect = this.canvas.getBoundingClientRect();

        this.launch(
          event.clientX - rect.left,
          event.clientY - rect.top
        );
      });
    }
  },

  init() {
    this.canvas = document.querySelector("[data-fireworks-canvas]");

    if (!this.canvas) return;

    this.ctx = this.canvas.getContext("2d");

    this.resize();
    this.bindControls();

    window.addEventListener("resize", () => this.resize());
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightFireworks.init();
});
