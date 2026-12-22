
/* =====================================
   MIDNIGHT 2027
   Cinematic Music Controller
   Created by Archive Figure
===================================== */

const MidnightMusic = {
  audio: null,
  isPlaying: false,

  init() {
    this.audio = new Audio("assets/audio/midnight-2027.mp3");
    this.audio.loop = true;
    this.audio.volume = 0.45;
    this.bindControls();
    this.updateUI();

    this.audio.addEventListener("play", () => {
      this.isPlaying = true;
      this.updateUI();
    });

    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
      this.updateUI();
    });

    this.audio.addEventListener("error", () => {
      console.warn("MIDNIGHT 2027 soundtrack could not be loaded.");
    });
  },

  async toggle() {
    if (!this.audio) return;

    if (this.audio.paused) {
      try {
        await this.audio.play();
      } catch (error) {
        console.warn("Playback requires user interaction.", error);
      }
    } else {
      this.audio.pause();
    }

    this.updateUI();
  },

  setVolume(value) {
    if (!this.audio) return;

    this.audio.volume = Math.max(0, Math.min(1, Number(value)));
    this.audio.muted = this.audio.volume === 0;
  },

  mute() {
    if (!this.audio) return;

    this.audio.muted = !this.audio.muted;
    this.updateUI();
  },

  bindControls() {
    document.querySelectorAll("[data-music-toggle]").forEach(button => {
      button.addEventListener("click", () => this.toggle());
    });

    document.querySelectorAll("[data-music-volume]").forEach(input => {
      input.addEventListener("input", event => {
        this.setVolume(event.target.value);
      });
    });

    document.querySelectorAll("[data-music-mute]").forEach(button => {
      button.addEventListener("click", () => this.mute());
    });
  },

  updateUI() {
    document.querySelectorAll("[data-music-toggle]").forEach(button => {
      button.textContent = this.isPlaying ? "PAUSE MUSIC" : "PLAY MUSIC";
      button.setAttribute("aria-pressed", String(this.isPlaying));
    });

    document.querySelectorAll("[data-music-mute]").forEach(button => {
      button.textContent = this.audio?.muted ? "UNMUTE" : "MUTE";
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightMusic.init();
});
