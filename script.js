let tasks = [];

window.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("addBtn");
    const themeToggle = document.getElementById("themeToggle");
    addBtn.addEventListener("click", addTask);
    themeToggle.addEventListener("click", toggleTheme);
    displayTasks();
});

function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById("themeToggle");
    body.classList.toggle("dark-mode");
    themeToggle.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

function addTask() {
    const input = document.getElementById("taskInput");
    const priorityInput = document.getElementById("taskPriority");
    const error = document.getElementById("errorMsg");

    const taskText = input.value.trim();
    const priority = priorityInput.value;

    if (taskText === "") {
        error.textContent = "Please enter a task.";
        return;
    }

    if (taskText.length === 1) {
        error.textContent = "Please enter at least 2 characters.";
        return;
    }

    error.textContent = "";

    const newTask = {
        text: taskText,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);
    input.value = "";
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    const taskSummary = document.getElementById("taskSummary");
    taskList.innerHTML = "";

    const priorityOrder = {
        High: 1,
        Medium: 2,
        Low: 3
    };

    const sortedTasks = tasks
        .map((task, index) => ({ task, index }))
        .sort((a, b) => priorityOrder[a.task.priority] - priorityOrder[b.task.priority]);

    if (sortedTasks.length === 0) {
        taskSummary.textContent = "No tasks yet. Add a new task to get started.";
        const progressFill = document.getElementById("progressFill");
        const progressPercentLabel = document.getElementById("progressPercent");
        if (progressFill && progressPercentLabel) {
            progressFill.style.width = "0%";
            progressPercentLabel.textContent = "0%";
        }
        return;
    }

    const counts = sortedTasks.reduce(
        (acc, { task }) => {
            acc.total += 1;
            acc[task.priority.toLowerCase()] += 1;
            if (task.completed) acc.completed += 1;
            return acc;
        },
        { total: 0, high: 0, medium: 0, low: 0, completed: 0 }
    );

    taskSummary.innerHTML = `
        <div><strong>${counts.total}</strong> task${counts.total === 1 ? "" : "s"}</div>
        <div>${counts.high} high · ${counts.medium} medium · ${counts.low} low</div>
    `;

    const progressPercent = counts.total === 0 ? 0 : Math.round((counts.completed / counts.total) * 100);
    const progressFill = document.getElementById("progressFill");
    const progressPercentLabel = document.getElementById("progressPercent");
    if (progressFill && progressPercentLabel) {
        progressFill.style.width = `${progressPercent}%`;
        progressPercentLabel.textContent = `${progressPercent}%`;
    }

    sortedTasks.forEach(({ task, index }) => {
        const li = document.createElement("li");
        li.classList.toggle("completed", task.completed);

        const taskLabel = document.createElement("div");
        taskLabel.classList.add("task-label");

        const title = document.createElement("span");
        title.textContent = task.text;

        const meta = document.createElement("span");
        meta.classList.add("task-meta");
        meta.textContent = `Priority: ${task.priority}`;

        const badge = document.createElement("div");
        badge.classList.add("priority-badge");

        if (task.priority === "High") {
            badge.classList.add("badge-high");
            badge.textContent = "High";
        } else if (task.priority === "Medium") {
            badge.classList.add("badge-medium");
            badge.textContent = "Medium";
        } else {
            badge.classList.add("badge-low");
            badge.textContent = "Low";
        }

        taskLabel.appendChild(title);
        taskLabel.appendChild(meta);

        const checkBtn = document.createElement("button");
        checkBtn.textContent = task.completed ? "✔" : "✓";
        checkBtn.classList.add("check-btn");
        checkBtn.title = task.completed ? "Mark incomplete" : "Mark complete";
        checkBtn.addEventListener("click", () => {
            task.completed = !task.completed;
            displayTasks();
        });
                //deleteing the task
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.title = "Remove task";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            displayTasks();
        });

        const badgeWrapper = document.createElement("div");
        badgeWrapper.appendChild(badge);

        const actions = document.createElement("div");
        actions.classList.add("task-actions");
        actions.appendChild(checkBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskLabel);
        li.appendChild(badgeWrapper);
        li.appendChild(actions);
        taskList.appendChild(li);
    });
}
