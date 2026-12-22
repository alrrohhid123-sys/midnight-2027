
const MidnightMemory = {
  db: null,
  memories: [],

  async init() {
    if (!document.querySelector("[data-memory-form]")) return;

    try {
      this.db = await this.openDatabase();
      this.memories = await this.getAll();
      this.bindForm();
      this.render();
    } catch (error) {
      console.error("Memory Vault error:", error);
      MidnightSharing.notify("Memory Vault tidak dapat dibuka.");
    }
  },

  openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("MidnightMemoryVault", 1);

      request.onupgradeneeded = event => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains("memories")) {
          db.createObjectStore("memories", {
            keyPath: "id"
          });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  getAll() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction("memories", "readonly");
      const request = transaction.objectStore("memories").getAll();

      request.onsuccess = () => {
        resolve(request.result.sort(
          (a, b) => b.createdAt - a.createdAt
        ));
      };

      request.onerror = () => reject(request.error);
    });
  },

  save(memory) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction("memories", "readwrite");

      transaction.objectStore("memories").put(memory);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  },

  remove(id) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction("memories", "readwrite");

      transaction.objectStore("memories").delete(id);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  },

  bindForm() {
    const form = document.querySelector("[data-memory-form]");
    if (!form) return;

    form.addEventListener("submit", async event => {
      event.preventDefault();

      const fileInput = form.querySelector("[data-memory-image]");
      const titleInput = form.querySelector("[data-memory-title]");
      const storyInput = form.querySelector("[data-memory-story]");

      const file = fileInput?.files[0];
      const title = titleInput?.value.trim();
      const story = storyInput?.value.trim();

      if (!file || !title) {
        MidnightSharing.notify("Pilih foto dan tuliskan judul.");
        return;
      }

      if (!file.type.startsWith("image/")) {
        MidnightSharing.notify("File harus berupa gambar.");
        return;
      }

      if (file.size > 8 * 1024 * 1024) {
        MidnightSharing.notify("Ukuran foto maksimal 8 MB.");
        return;
      }

      const memory = {
        id: Date.now(),
        title,
        story: story || "",
        image: file,
        createdAt: Date.now()
      };

      try {
        await this.save(memory);

        this.memories = await this.getAll();
        form.reset();
        this.render();

        MidnightSharing.notify("Kenangan berhasil disimpan.");
      } catch (error) {
        console.error(error);
        MidnightSharing.notify("Gagal menyimpan foto.");
      }
    });
  },

  async deleteMemory(id) {
    try {
      await this.remove(id);
      this.memories = await this.getAll();
      this.render();

      MidnightSharing.notify("Kenangan berhasil dihapus.");
    } catch (error) {
      MidnightSharing.notify("Gagal menghapus kenangan.");
    }
  },

  render() {
    const container = document.querySelector("[data-memory-list]");
    if (!container) return;

    container.replaceChildren();

    if (!this.memories.length) {
      const empty = document.createElement("p");
      empty.textContent = "Your memories will live here.";
      container.appendChild(empty);
      return;
    }

    this.memories.forEach(memory => {
      const card = document.createElement("article");
      card.className = "memory-card";

      const image = document.createElement("img");
      image.src = URL.createObjectURL(memory.image);
      image.alt = memory.title;
      image.loading = "lazy";

      image.addEventListener("load", () => {
        URL.revokeObjectURL(image.src);
      }, { once: true });

      const title = document.createElement("h3");
      title.textContent = memory.title;

      const story = document.createElement("p");
      story.textContent = memory.story;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        this.deleteMemory(memory.id);
      });

      card.append(image, title, story, remove);
      container.appendChild(card);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightMemory.init();
});
