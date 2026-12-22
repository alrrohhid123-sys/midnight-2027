
const MidnightWishes = {
  wishes: [],

  init() {
    this.wishes = MidnightStorage.getWishes();
    this.bindForm();
    this.render();
  },

  bindForm() {
    const form = document.querySelector("[data-wish-form]");

    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const input = form.querySelector("[data-wish-input]");
      const category = form.querySelector("[data-wish-category]");

      const message = input?.value.trim();

      if (!message) {
        MidnightSharing.notify("Tuliskan harapanmu terlebih dahulu.");
        return;
      }

      const wish = {
        id: Date.now(),
        message,
        category: category?.value || "Personal",
        createdAt: new Date().toISOString()
      };

      this.wishes.unshift(wish);

      MidnightStorage.saveWishes(this.wishes);

      form.reset();
      this.render();

      MidnightSharing.notify("Harapanmu berhasil disimpan.");
    });
  },

  deleteWish(id) {
    this.wishes = this.wishes.filter(wish => wish.id !== id);

    MidnightStorage.saveWishes(this.wishes);
    this.render();
  },

  render() {
    const container = document.querySelector("[data-wish-list]");

    if (!container) return;

    container.innerHTML = "";

    if (this.wishes.length === 0) {
      container.innerHTML = `
        <p class="wish-empty">
          Your wishes for 2027 will appear here.
        </p>
      `;
      return;
    }

    this.wishes.forEach(wish => {
      const card = document.createElement("article");
      card.className = "wish-card";

      const category = document.createElement("span");
      category.className = "wish-category";
      category.textContent = wish.category;

      const message = document.createElement("p");
      message.className = "wish-message";
      message.textContent = wish.message;

      const date = document.createElement("small");
      date.textContent = new Date(wish.createdAt)
        .toLocaleDateString("id-ID");

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        this.deleteWish(wish.id);
      });

      card.append(category, message, date, remove);
      container.appendChild(card);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightWishes.init();
});
