const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = [];
let currentFilter = "all";

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    taskInput.value = "";

    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Toggle task
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });

    renderTasks();
}

// // Filter tasks
function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span 
                onclick="toggleTask(${task.id})"
                style="cursor:pointer; ${task.completed ? 'text-decoration: line-through; color:#94a3b8;' : ''}"
            >
                ${task.text}
            </span>

            <button onclick="deleteTask(${task.id})">❌</button>
        `;

        taskList.appendChild(li);
    });

    updateCounter();
}

// Counter
function updateCounter() {
    const activeTasks = tasks.filter(t => !t.completed).length;
    taskCount.textContent = `${activeTasks} tasks left`;
}

