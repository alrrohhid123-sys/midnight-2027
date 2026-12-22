
const MidnightSharing = {
  getSiteUrl() {
    return window.location.origin + window.location.pathname;
  },

  async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      this.notify("Berhasil disalin!");
    } catch (error) {
      this.notify("Tidak dapat menyalin otomatis.");
    }
  },

  async shareWebsite() {
    const data = {
      title: "MIDNIGHT 2027",
      text: "A New Year. A New Chapter. Celebrate the arrival of 2027 with us.",
      url: this.getSiteUrl()
    };

    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          this.notify("Gagal membagikan tautan.");
        }
      }
    } else {
      await this.copy(data.url);
    }
  },

  async shareWish(message) {
    const text =
      `My wish for 2027:\n${message}\n\n` +
      `Celebrate with me at ${this.getSiteUrl()}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My 2027 Wish",
          text
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await this.copy(text);
        }
      }
    } else {
      await this.copy(text);
    }
  },

  downloadImage(canvas, filename = "midnight-2027-wish.png") {
    if (!(canvas instanceof HTMLCanvasElement)) {
      this.notify("Gambar belum tersedia.");
      return;
    }

    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
  },

  notify(message) {
    let toast = document.querySelector("[data-midnight-toast]");

    if (!toast) {
      toast = document.createElement("div");
      toast.dataset.midnightToast = "";
      toast.className = "midnight-toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(this.toastTimer);

    this.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  },

  bindControls() {
    document.querySelectorAll("[data-share-website]")
      .forEach(button => {
        button.addEventListener("click", () => {
          this.shareWebsite();
        });
      });

    document.querySelectorAll("[data-copy-website]")
      .forEach(button => {
        button.addEventListener("click", () => {
          this.copy(this.getSiteUrl());
        });
      });
  },

  init() {
    this.bindControls();
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightSharing.init();
});
