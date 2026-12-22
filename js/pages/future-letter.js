
const MidnightFutureLetter = {
  init() {
    this.bindForm();
    this.loadSavedLetter();
  },

  bindForm() {
    const form = document.querySelector("[data-future-letter-form]");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const author = form.querySelector("[data-letter-author]")?.value.trim();
      const title = form.querySelector("[data-letter-title]")?.value.trim();
      const date = form.querySelector("[data-letter-date]")?.value;
      const message = form.querySelector("[data-letter-message]")?.value.trim();

      if (!author || !title || !date || !message) {
        MidnightSharing.notify("Lengkapi semua bagian surat terlebih dahulu.");
        return;
      }

      const letter = {
        author,
        title,
        date,
        message,
        createdAt: new Date().toISOString()
      };

      MidnightStorage.saveLetter(letter);
      this.renderPreview(letter);

      MidnightSharing.notify("Surat masa depan berhasil disimpan.");
    });
  },

  loadSavedLetter() {
    const letter = MidnightStorage.getLetter();

    if (!letter) return;

    const form = document.querySelector("[data-future-letter-form]");
    if (!form) return;

    const fields = {
      "[data-letter-author]": letter.author,
      "[data-letter-title]": letter.title,
      "[data-letter-date]": letter.date,
      "[data-letter-message]": letter.message
    };

    Object.entries(fields).forEach(([selector, value]) => {
      const input = form.querySelector(selector);
      if (input) input.value = value || "";
    });

    this.renderPreview(letter);
  },

  renderPreview(letter) {
    const preview = document.querySelector("[data-letter-preview]");
    if (!preview) return;

    preview.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = letter.title;

    const author = document.createElement("p");
    author.textContent = `From: ${letter.author}`;

    const date = document.createElement("p");
    date.textContent = `Open on: ${letter.date}`;

    const message = document.createElement("p");
    message.textContent = letter.message;

    preview.append(heading, author, date, message);
  },

  download() {
    const letter = MidnightStorage.getLetter();

    if (!letter) {
      MidnightSharing.notify("Simpan suratmu terlebih dahulu.");
      return;
    }

    const content = [
      "A LETTER TO MY FUTURE SELF",
      "",
      `Title: ${letter.title}`,
      `From: ${letter.author}`,
      `Open on: ${letter.date}`,
      "",
      letter.message,
      "",
      "Created with MIDNIGHT 2027",
      "Created by Archive Figure"
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "my-future-letter-2027.txt";
    link.click();

    URL.revokeObjectURL(url);
  },

  bindDownload() {
    document.querySelectorAll("[data-letter-download]")
      .forEach(button => {
        button.addEventListener("click", () => this.download());
      });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightFutureLetter.init();
  MidnightFutureLetter.bindDownload();
});
