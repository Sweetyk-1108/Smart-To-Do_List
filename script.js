let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("category");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");

const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");

const addBtn = document.getElementById("addBtn");


// ADD TASK
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


function addTask() {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {

        id: Date.now(),

        title: title,

        category: categoryInput.value,

        priority: priorityInput.value,

        dueDate: dueDateInput.value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    dueDateInput.value = "";

    displayTasks();
}


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    const searchText =
        searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task => {

        const searchMatch =
            task.title.toLowerCase().includes(searchText);

        let filterMatch = true;

        if (currentFilter === "pending") {
            filterMatch = !task.completed;
        }

        if (currentFilter === "completed") {
            filterMatch = task.completed;
        }

        return searchMatch && filterMatch;

    });


    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <p style="text-align:center; padding:20px; color:#777;">
                No tasks found.
            </p>
        `;

        updateProgress();
        return;
    }


    filteredTasks.forEach(task => {

        const taskElement =
            document.createElement("div");

        taskElement.className =
            `task ${task.completed ? "completed" : ""}`;


        taskElement.innerHTML = `

            <div class="task-info">

                <div class="task-title">
                    ${task.title}
                </div>

                <div class="task-details">

                    <span class="category">
                        ${getCategoryIcon(task.category)}
                        ${task.category}
                    </span>

                    📅 ${task.dueDate || "No deadline"}

                    <span class="priority ${task.priority.toLowerCase()}">
                        ${task.priority}
                    </span>

                </div>

            </div>


            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})">

                    ${task.completed ? "↩️" : "✅"}

                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})">

                    ✏️

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">

                    🗑️

                </button>

            </div>

        `;

        taskList.appendChild(taskElement);

    });


    updateProgress();
}


// CATEGORY ICON

function getCategoryIcon(category) {

    const icons = {

        Study: "📚",

        Work: "💼",

        Personal: "🏠",

        Shopping: "🛒"

    };

    return icons[category] || "📌";
}


// COMPLETE TASK

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (task) {
        task.completed = !task.completed;
    }

    saveTasks();

    displayTasks();
}


// EDIT TASK

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newTitle =
        prompt("Edit your task:", task.title);

    if (newTitle === null) {
        return;
    }

    if (newTitle.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    task.title = newTitle.trim();

    saveTasks();

    displayTasks();
}


// DELETE TASK

function deleteTask(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();
}


// FILTER

document.querySelectorAll(".filter")
.forEach(button => {

    button.addEventListener("click", function() {

        document
            .querySelectorAll(".filter")
            .forEach(btn =>
                btn.classList.remove("active")
            );

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        displayTasks();

    });

});


// SEARCH

searchInput.addEventListener("input", displayTasks);


// PROGRESS

function updateProgress() {

    const total = tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    let percentage = 0;

    if (total > 0) {

        percentage =
            Math.round((completed / total) * 100);

    }

    document.getElementById("progressText")
        .textContent = percentage + "%";

    document.getElementById("progressFill")
        .style.width = percentage + "%";

    document.getElementById("taskCount")
        .textContent =
        `${completed} of ${total} tasks completed`;
}


// SAVE

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// DARK MODE

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});


// START

displayTasks();