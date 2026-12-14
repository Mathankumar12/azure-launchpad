const starterTasks = [
  { id: 1, text: "Create an Azure account or sign in", done: false },
  { id: 2, text: "Create a GitHub repository for this app", done: false },
  { id: 3, text: "Deploy the app to Azure Static Web Apps", done: false },
  { id: 4, text: "Open the live URL and test the app", done: false }
];

let tasks = JSON.parse(localStorage.getItem("azureLaunchpadTasks") || "null") || starterTasks;
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

function save() {
  localStorage.setItem("azureLaunchpadTasks", JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.done ? "not completed" : "completed"}`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    });

    item.append(checkbox, text, remove);
    taskList.append(item);
  });

  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const remaining = total - done;
  const percent = total ? Math.round(done / total * 100) : 0;
  document.getElementById("totalCount").textContent = total;
  document.getElementById("doneCount").textContent = done;
  document.getElementById("remainingCount").textContent = remaining;
  document.getElementById("progressLabel").textContent = `${percent}% complete`;
  document.getElementById("progressFill").style.width = `${percent}%`;
  emptyState.hidden = total > 0;
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = "";
  save();
  render();
});

render();
