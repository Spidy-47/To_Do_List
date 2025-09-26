const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

const STORAGE_KEY = "myTasks";
let tasks = [];

// Load tasks from localStorage
function loadTasks() {
  const data = localStorage.getItem(STORAGE_KEY);
  tasks = data ? JSON.parse(data) : [];
  renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const listItem = document.createElement("li");
    if (task.done) listItem.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.cursor = "pointer";
    // Toggle done
    span.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
      }
    });

    // Delete button
    const dltBtn = document.createElement("button");
    dltBtn.textContent = "Delete";
    dltBtn.className = "deleteBtn";
    dltBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      }
    });

    listItem.appendChild(span);
    listItem.appendChild(editBtn);
    listItem.appendChild(dltBtn);
    taskList.appendChild(listItem);
  });
}

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    tasks.push({ text: taskText, done: false });
    saveTasks();
    renderTasks();
    taskInput.value = "";
  }
}

// Button click
addTaskButton.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// Load tasks on page start
loadTasks();
