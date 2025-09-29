// Selectors
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskContainer = document.getElementById("taskContainer");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const timeline = document.getElementById("timeline");

// Load tasks from local storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    title: taskTitle.value,
    date: taskDate.value,
    time: taskTime.value,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  renderTimeline();

  taskForm.reset();
});

// Render Tasks
function renderTasks() {
  taskContainer.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "done" : ""}`;
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong><br>
        <small>${task.date} - ${task.time}</small>
      </div>
      <div class="task-buttons">
        <button class="complete">${task.completed ? "Undo" : "Complete"}</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // Complete Task
    li.querySelector(".complete").addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      renderTimeline();
    });

    // Delete Task
    li.querySelector(".delete").addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderTasks();
      renderTimeline();
    });

    taskContainer.appendChild(li);
  });

  updateProgress();
}

// Update Progress
function updateProgress() {
  if (tasks.length === 0) {
    progressFill.style.width = "0%";
    progressText.textContent = "0% Completed";
    return;
  }

  const completedTasks = tasks.filter((t) => t.completed).length;
  const percent = Math.round((completedTasks / tasks.length) * 100);

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}% Completed`;
}

// Render Timeline
function renderTimeline() {
  timeline.innerHTML = "";

  // Group tasks by date
  const grouped = tasks.reduce((acc, task) => {
    if (!acc[task.date]) acc[task.date] = [];
    acc[task.date].push(task);
    return acc;
  }, {});

  // Sort dates
  const sortedDates = Object.keys(grouped).sort();

  sortedDates.forEach((date) => {
    const dateDiv = document.createElement("div");
    dateDiv.className = "timeline-date";
    dateDiv.innerHTML = `<h3>${date}</h3>`;

    grouped[date].forEach((task) => {
      const taskDiv = document.createElement("div");
      taskDiv.className = `timeline-task ${task.completed ? "done" : "pending"}`;
      taskDiv.textContent = `${task.time} - ${task.title}`;
      dateDiv.appendChild(taskDiv);
    });

    timeline.appendChild(dateDiv);
  });
}

// Save Tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Initial Render
renderTasks();
renderTimeline();