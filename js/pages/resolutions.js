
const MidnightResolutions = {
  goals: [],

  init() {
    this.goals = MidnightStorage.getGoals();
    this.bindForm();
    this.render();
  },

  bindForm() {
    const form = document.querySelector("[data-goal-form]");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const input = form.querySelector("[data-goal-input]");
      const category = form.querySelector("[data-goal-category]");

      const title = input?.value.trim();

      if (!title) {
        MidnightSharing.notify("Tuliskan targetmu terlebih dahulu.");
        return;
      }

      this.goals.unshift({
        id: Date.now(),
        title,
        category: category?.value || "Personal",
        completed: false,
        createdAt: new Date().toISOString()
      });

      this.save();
      form.reset();
      this.render();

      MidnightSharing.notify("Target berhasil ditambahkan.");
    });
  },

  toggleGoal(id) {
    this.goals = this.goals.map(goal =>
      goal.id === id
        ? { ...goal, completed: !goal.completed }
        : goal
    );

    this.save();
    this.render();
  },

  deleteGoal(id) {
    this.goals = this.goals.filter(goal => goal.id !== id);

    this.save();
    this.render();
  },

  save() {
    MidnightStorage.saveGoals(this.goals);
  },

  render() {
    const container = document.querySelector("[data-goal-list]");
    if (!container) return;

    container.replaceChildren();

    this.goals.forEach(goal => {
      const card = document.createElement("article");
      card.className = `goal-card ${goal.completed ? "completed" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = goal.completed;
      checkbox.setAttribute("aria-label", `Complete ${goal.title}`);
      checkbox.addEventListener("change", () => {
        this.toggleGoal(goal.id);
      });

      const details = document.createElement("div");

      const title = document.createElement("h3");
      title.textContent = goal.title;

      const category = document.createElement("small");
      category.textContent = goal.category;

      details.append(title, category);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        this.deleteGoal(goal.id);
      });

      card.append(checkbox, details, remove);
      container.appendChild(card);
    });

    this.updateProgress();
  },

  updateProgress() {
    const total = this.goals.length;
    const completed = this.goals.filter(goal => goal.completed).length;
    const percentage = total
      ? Math.round((completed / total) * 100)
      : 0;

    const count = document.querySelector("[data-goal-count]");
    const progress = document.querySelector("[data-goal-progress]");
    const percentageText = document.querySelector("[data-goal-percentage]");

    if (count) count.textContent = `${completed} / ${total} completed`;

    if (progress) {
      progress.style.width = `${percentage}%`;
      progress.setAttribute("aria-valuenow", percentage);
    }

    if (percentageText) {
      percentageText.textContent = `${percentage}%`;
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MidnightResolutions.init();
});
