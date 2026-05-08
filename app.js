const newTodoInput = document.querySelector(".todo-input-row .todo-text-input");
const tasksList = document.getElementById("tasks-list");
const darkmode = document.querySelector(".dark-mode");

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const li = document.createElement("li");
  li.className = "task-item";

  const label = document.createElement("label");
  label.className = "task-check-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.setAttribute("aria-label", "Mark complete");

  const ring = document.createElement("span");
  ring.className = "task-check-ui";
  ring.setAttribute("aria-hidden", "true");

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = trimmed;

  label.appendChild(checkbox);
  label.appendChild(ring);

  li.appendChild(label);
  li.appendChild(textSpan);

  checkbox.addEventListener("change", function () {
    li.classList.toggle("task-item--done", checkbox.checked);
  });

  tasksList.appendChild(li);
  newTodoInput.value = "";
}

newTodoInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addTask(newTodoInput.value);
  }
});

if (darkmode) {
  darkmode.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("theme-dark");
    darkmode.setAttribute("aria-pressed", String(isDark));
    darkmode.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  });
}