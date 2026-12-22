
/* =====================================
   MIDNIGHT 2027
   Local Storage Manager
   Created by Archive Figure
===================================== */

const MidnightStorage = {
  prefix: "midnight-2027-",

  save(key, value) {
    try {
      localStorage.setItem(
        this.prefix + key,
        JSON.stringify(value)
      );
      return true;
    } catch (error) {
      console.error("Storage save failed:", error);
      return false;
    }
  },

  get(key, fallback = null) {
    try {
      const value = localStorage.getItem(this.prefix + key);

      return value === null
        ? fallback
        : JSON.parse(value);
    } catch (error) {
      console.error("Storage read failed:", error);
      return fallback;
    }
  },

  remove(key) {
    localStorage.removeItem(this.prefix + key);
  },

  clearAll() {
    Object.keys(localStorage)
      .filter(key => key.startsWith(this.prefix))
      .forEach(key => localStorage.removeItem(key));
  },

  saveVisitor(name) {
    return this.save("visitor", {
      name,
      updatedAt: new Date().toISOString()
    });
  },

  getVisitor() {
    return this.get("visitor", { name: "" });
  },

  saveWishes(wishes) {
    return this.save("wishes", wishes);
  },

  getWishes() {
    return this.get("wishes", []);
  },

  saveGoals(goals) {
    return this.save("goals", goals);
  },

  getGoals() {
    return this.get("goals", []);
  },

  saveLetter(letter) {
    return this.save("future-letter", letter);
  },

  getLetter() {
    return this.get("future-letter", null);
  }
};
