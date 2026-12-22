
const MidnightInspiration = {
  quotes: [
    {
      category: "New Beginnings",
      text: "Every new chapter begins with the courage to turn the page.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Courage",
      text: "Be brave enough to become the person you once dreamed of.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Growth",
      text: "Small steps taken consistently can create extraordinary changes.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Hope",
      text: "Even the darkest night gives way to a new morning.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Dreams",
      text: "Do not let the size of your dreams intimidate the strength of your efforts.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Time",
      text: "Make your days meaningful, not merely memorable.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Self-belief",
      text: "You are allowed to grow beyond the limits you once believed in.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "New Beginnings",
      text: "A new year is not a new life. It is a new opportunity to shape yours.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Courage",
      text: "Start before you feel ready. Confidence often follows action.",
      author: "MIDNIGHT 2027"
    },
    {
      category: "Growth",
      text: "Become a little better than yesterday, one day at a time.",
      author: "MIDNIGHT 2027"
    }
  ],

  currentIndex: 0,

  init() {
    this.bindControls();
    this.showRandom();
  },

  showRandom() {
    let nextIndex = this.currentIndex;

    if (this.quotes.length > 1) {
      while (nextIndex === this.currentIndex) {
        nextIndex = Math.floor(Math.random() * this.quotes.length);
      }
    }

    this.currentIndex = nextIndex;
    this.render();
  },

  render() {
    const quote = this.quotes[this.currentIndex];

    const text = document.querySelector("[data-quote-text]");
    const author = document.querySelector("[data-quote-author]");
    const category = document.querySelector("[data-quote-category]");

    if (text) text.textContent = `“${quote.text}”`;
    if (author) author.textContent = quote.author;
    if (category) category.textContent = quote.category;
  },

  async copyQuote() {
    const quote = this.quotes[this.currentIndex];

    await MidnightSharing.copy(
      `“${quote.text}” — ${quote.author}`
    );
  },

  async shareQuote() {
    const quote = this.quotes[this.currentIndex];

    await MidnightSharing.shareWish(
      `“${quote.text}” — ${quote.author}`
    );
  },

  bindControls() {
    document.querySelectorAll("[data-quote-next]")
      .forEach(button => {
        button.addEventListener("click", () => this.showRandom());
      });

    document.querySelectorAll("[data-quote-copy]")
      .forEach(button => {
        button.addEventListener("click", () => this.copyQuote());
      });

    document.querySelectorAll("[data-quote-share]")
      .forEach(button => {
        button.addEventListener("click", () => this.shareQuote());
      });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightInspiration.init();
});
