
/* =====================================
   MIDNIGHT 2027
   Cinematic Music Controller
   Created by Archive Figure
===================================== */

const MidnightMusic = {
  audio: null,
  isPlaying: false,
  defaultVolume: 0.45,

  init() {
    const musicScript = [...document.scripts].find(script =>
      /(?:^|\/)music\.js(?:\?|$)/.test(script.src)
    );

    const audioURL = musicScript
      ? new URL("../assets/audio/midnight-2027.mp3", musicScript.src).href
      : new URL("assets/audio/midnight-2027.mp3", document.baseURI).href;

    this.audio = new Audio(audioURL);
    this.audio.loop = true;
    this.audio.volume = this.defaultVolume;
    this.audio.preload = "auto";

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
        console.warn("Music playback failed:", error);
      }
    } else {
      this.audio.pause();
    }

    this.updateUI();
  },

  setVolume(value) {
    if (!this.audio) return;

    const volume = Math.max(0, Math.min(1, Number(value)));

    this.audio.volume = volume;
    this.audio.muted = volume === 0;
    this.updateUI();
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
      button.textContent = this.isPlaying
        ? "PAUSE MUSIC"
        : "PLAY MUSIC";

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
