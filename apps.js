let config = {};
let tasksCache = [];

const statusEl = document.getElementById("status-message");
const taskForm = document.getElementById("task-form");
const editIdInput = document.getElementById("edit-task-id");
const titleInput = document.getElementById("task-title");
const descInput = document.getElementById("task-description");
const submitBtn = document.getElementById("task-submit");
const cancelBtn = document.getElementById("cancel-edit");
const taskListEl = document.getElementById("task-list");

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#c0392b" : "#27ae60";
}

function getHeaders(extra = {}) {
  return {
    apikey: config.supabasePublishableKey,
    Authorization: `Bearer ${config.supabasePublishableKey}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

function getBaseUrl() {
  return `${config.supabaseUrl}/rest/v1/${config.tableName}`;
}

async function init() {
  try {
    const res = await fetch("config.json");
    if (!res.ok) throw new Error("Failed to load config.json");
    config = await res.json();
    await loadTasks();
  } catch (err) {
    setStatus(`Initialization error: ${err.message}`, true);
  }
}

// 1. GET all tasks
async function loadTasks() {
  try {
    const res = await fetch(`${getBaseUrl()}?select=*&order=id.asc`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: Could not fetch tasks`);
    tasksCache = await res.json();
    renderTasks(tasksCache);
  } catch (err) {
    setStatus(`Error loading tasks: ${err.message}`, true);
  }
}

function renderTasks(tasks) {
  taskListEl.innerHTML = "";
  if (tasks.length === 0) {
    taskListEl.innerHTML = "<p>No tasks found. Add one above!</p>";
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement("div");
    item.className = "task-item";
    item.setAttribute("data-id", task.id);

    item.innerHTML = `
      <h3 class="task-title">${escapeHtml(task.title)}</h3>
      <p class="task-description">${escapeHtml(task.description || "")}</p>
      <p class="task-status">Status: ${task.completed ? "Completed" : "Incomplete"}</p>
      <div class="task-actions">
        <button type="button" class="toggle-task">
          ${task.completed ? "Mark Incomplete" : "Mark Completed"}
        </button>
        <button type="button" class="edit-task">Edit</button>
        <button type="button" class="delete-task">Delete</button>
      </div>
    `;

    item.querySelector(".toggle-task").addEventListener("click", () => toggleTask(task));
    item.querySelector(".edit-task").addEventListener("click", () => startEdit(task));
    item.querySelector(".delete-task").addEventListener("click", () => deleteTask(task.id));

    taskListEl.appendChild(item);
  });
}

// 2. POST new task or PUT updated task
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const editId = editIdInput.value;

  if (!title) {
    setStatus("Task title is required.", true);
    return;
  }

  try {
    if (editId) {
      const existing = tasksCache.find((t) => String(t.id) === String(editId));
      const payload = {
        id: Number(editId),
        title,
        description,
        completed: existing ? existing.completed : false,
      };
      const res = await fetch(`${getBaseUrl()}?id=eq.${editId}`, {
        method: "PUT",
        headers: getHeaders({ Prefer: "return=representation" }),
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to update task`);
      setStatus("Task updated successfully.");
    } else {
      const payload = { title, description, completed: false };
      const res = await fetch(getBaseUrl(), {
        method: "POST",
        headers: getHeaders({ Prefer: "return=representation" }),
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to create task`);
      setStatus("Task added successfully.");
    }

    resetForm();
    await loadTasks();
  } catch (err) {
    setStatus(`Save error: ${err.message}`, true);
  }
});

// 3. Toggle completion via PUT
async function toggleTask(task) {
  try {
    const updated = {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: !task.completed,
    };
    const res = await fetch(`${getBaseUrl()}?id=eq.${task.id}`, {
      method: "PUT",
      headers: getHeaders({ Prefer: "return=representation" }),
      body: JSON.stringify(updated),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to update status`);
    setStatus("Task status updated.");
    await loadTasks();
  } catch (err) {
    setStatus(`Toggle error: ${err.message}`, true);
  }
}

// 4. DELETE task
async function deleteTask(id) {
  try {
    const res = await fetch(`${getBaseUrl()}?id=eq.${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to delete task`);
    if (editIdInput.value === String(id)) resetForm();
    setStatus("Task deleted.");
    await loadTasks();
  } catch (err) {
    setStatus(`Delete error: ${err.message}`, true);
  }
}

function startEdit(task) {
  editIdInput.value = task.id;
  titleInput.value = task.title;
  descInput.value = task.description || "";
  submitBtn.textContent = "Update Task";
  cancelBtn.style.display = "inline-block";
}

function resetForm() {
  editIdInput.value = "";
  taskForm.reset();
  submitBtn.textContent = "Add Task";
  cancelBtn.style.display = "none";
}

cancelBtn.addEventListener("click", resetForm);

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

init();