(() => {

  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");

  const todoList = document.getElementById("todo-list");
  const emptyMsg = document.getElementById("empty-msg");

  const todoError = document.getElementById("todo-error");
  const dateError = document.getElementById("date-error");

  const clearBtn = document.getElementById("clear-btn");

  const themeToggle = document.getElementById("theme-toggle");

  const STORAGE_KEY = "todo_premium";
  const THEME_KEY = "theme_mode";

  let tasks = [];

  /* Load tasks */
  function loadTasks() {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  }

  /* Save tasks */
  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  /* Render list */
  function render() {
    todoList.innerHTML = "";

    if (tasks.length === 0) {
      emptyMsg.style.display = "block";
      return;
    }
    emptyMsg.style.display = "none";

    tasks.forEach(t => {
      const li = document.createElement("li");
      li.className = "todo-item";

      const left = document.createElement("div");
      left.innerHTML = `
        <div class="item-title">${t.title}</div>
        <div class="item-meta">${new Date(t.date).toLocaleDateString()}</div>
      `;

      /* Edit Button */
      const editBtn = document.createElement("button");
      editBtn.className = "action-btn";
      editBtn.textContent = "Edit";
      editBtn.onclick = () => editTask(t.id);

      /* Delete Button */
      const delBtn = document.createElement("button");
      delBtn.className = "action-btn delete-btn";
      delBtn.textContent = "Hapus";
      delBtn.onclick = () => deleteTask(t.id);

      li.appendChild(left);
      li.appendChild(editBtn);
      li.appendChild(delBtn);

      todoList.appendChild(li);
    });
  }

  /* Add Task */
  function addTask(title, date) {
    tasks.push({ id: Date.now(), title, date });
    saveTasks();
    render();
  }

  /* Edit Task */
  function editTask(id) {
    const t = tasks.find(x => x.id === id);
    if (!t) return;

    const newTitle = prompt("Ubah judul:", t.title);
    if (!newTitle || newTitle.trim() === "") return;

    t.title = newTitle.trim();
    saveTasks();
    render();
  }

  /* Delete */
  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    render();
  }

  /* Clear All */
  function clearAll() {
    if (!confirm("Hapus semua tugas?")) return;
    tasks = [];
    saveTasks();
    render();
  }

  /* Validate Input */
  function validate(title, date) {
    todoError.textContent = "";
    dateError.textContent = "";

    let ok = true;

    if (!title || title.trim().length < 2) {
      todoError.textContent = "Minimal 2 karakter.";
      ok = false;
    }

    if (!date) {
      dateError.textContent = "Tanggal wajib.";
      ok = false;
    }

    return ok;
  }

  /* Theme Load */
  function loadTheme() {
    const theme = localStorage.getItem(THEME_KEY);
    if (theme === "dark") {
      document.body.classList.add("dark");
    }
  }

  /* Theme toggle */
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      localStorage.setItem(THEME_KEY, "light");
    }
  });

  /* Form submit */
  form.addEventListener("submit", e => {
    e.preventDefault();

    const title = todoInput.value.trim();
    const date = dateInput.value;

    if (!validate(title, date)) return;

    addTask(title, date);
    form.reset();
  });

  clearBtn.addEventListener("click", clearAll);

  /* Init */
  loadTheme();
  loadTasks();
  render();

})();
