/* 
   To-Do List Application - JavaScript Logic
   Assignment 2 - Web Technology
   
   Features:
   - Add new tasks dynamically
   - Mark tasks as completed
   - Delete tasks
   - Persist data using localStorage
   - Update UI in real-time
*/

// ========== Global Variables ==========
// Variable to store the unique ID for each task
let taskIdCounter = 0;

// ========== DOM Elements ==========
// Get references to important HTML elements we'll manipulate
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCountSpan = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");
const clearBtn = document.getElementById("clearBtn");

// ========== Event Listeners ==========
// Add event listener to "Add Task" button
addBtn.addEventListener("click", addTask);

// Add event listener to input field to allow Enter key to add task
taskInput.addEventListener("keypress", function (event) {
  // Check if the Enter key was pressed (key code 13)
  if (event.key === "Enter") {
    addTask();
  }
});

// Add event listener to "Clear Completed" button
clearBtn.addEventListener("click", clearCompletedTasks);

// Load saved tasks when page first loads
document.addEventListener("DOMContentLoaded", loadTasks);

// ========== Function: Add Task ==========
/*
   Purpose: Create a new task and add it to the list
   Logic:
   1. Get the input value
   2. Validate that input is not empty
   3. Create a task object with unique ID and timestamp
   4. Add task to the DOM (display it)
   5. Save to localStorage
   6. Clear the input field
   7. Update the task counter
*/
function addTask() {
  // Get the text from the input field and remove extra spaces
  const taskText = taskInput.value.trim();

  // Validate: Check if input is empty
  if (taskText === "") {
    alert("Please enter a task!");
    return; // Exit function if empty
  }

  // Create a unique task ID (simple counter approach)
  taskIdCounter++;
  const taskId = "task-" + taskIdCounter + "-" + Date.now();

  // Create a task object to store task data
  const task = {
    id: taskId,
    text: taskText,
    completed: false, // Initially, task is not completed
    createdAt: new Date().toLocaleString(), // Timestamp when task was created
  };

  // Add the task to DOM (display it on the page)
  addTaskToDOM(task);

  // Save the task to localStorage for persistence
  saveTaskToLocalStorage(task);

  // Clear the input field for next task entry
  taskInput.value = "";

  // Focus back on input field for better UX
  taskInput.focus();

  // Update the task counter display
  updateTaskCount();

  // Update empty message visibility
  updateEmptyMessage();
}

// ========== Function: Add Task to DOM ==========
/*
   Purpose: Create HTML elements for a task and display it in the list
   Parameters: task - the task object containing id, text, completed status
*/
function addTaskToDOM(task) {
  // Create a new list item element
  const listItem = document.createElement("li");
  listItem.className = "task-item";
  listItem.id = task.id;

  // If task is already marked as completed, add the 'completed' class
  if (task.completed) {
    listItem.classList.add("completed");
  }

  // Create HTML content for the task item
  // This includes: checkbox, task text, and delete button
  listItem.innerHTML = `
        <input 
            type="checkbox" 
            class="checkbox" 
            ${task.completed ? "checked" : ""}
        >
        <span class="task-text">${task.text}</span>
        <button class="delete-btn">Delete</button>
    `;

  // Get the checkbox element inside this task item
  const checkbox = listItem.querySelector(".checkbox");

  // Add event listener to checkbox for toggling completion status
  checkbox.addEventListener("change", function () {
    toggleTaskCompletion(task.id);
  });

  // Get the delete button and add event listener
  const deleteBtn = listItem.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    deleteTask(task.id);
  });

  // Add the complete task item to the task list on the page
  taskList.appendChild(listItem);
}

// ========== Function: Toggle Task Completion ==========
/*
   Purpose: Mark a task as completed or uncompleted
   Logic:
   1. Find the task element in DOM
   2. Toggle the 'completed' class (adds/removes strikethrough effect)
   3. Update localStorage to reflect the change
   4. Update task counter
*/
function toggleTaskCompletion(taskId) {
  // Find the task item element by its ID
  const taskItem = document.getElementById(taskId);

  // Toggle the 'completed' class - this changes styling (strikethrough effect)
  taskItem.classList.toggle("completed");

  // Update the completion status in localStorage
  updateTaskCompletionInStorage(taskId);

  // Update the task counter
  updateTaskCount();
}

// ========== Function: Delete Task ==========
/*
   Purpose: Remove a task from the list permanently
   Logic:
   1. Find and remove the task element from DOM
   2. Remove the task from localStorage
   3. Update task counter
   4. Check if list is empty and show empty message
*/
function deleteTask(taskId) {
  // Confirm deletion with user
  if (confirm("Are you sure you want to delete this task?")) {
    // Find the task element and remove it from the page
    const taskItem = document.getElementById(taskId);
    if (taskItem) {
      taskItem.remove();
    }

    // Remove the task from localStorage
    removeTaskFromLocalStorage(taskId);

    // Update the task counter
    updateTaskCount();

    // Update empty message visibility
    updateEmptyMessage();
  }
}

// ========== Function: Clear Completed Tasks ==========
/*
   Purpose: Delete all tasks that are marked as completed
   Logic:
   1. Find all completed tasks in DOM
   2. Remove each completed task
   3. Remove from localStorage
   4. Update UI
*/
function clearCompletedTasks() {
  // Get all task items with 'completed' class
  const completedTasks = document.querySelectorAll(".task-item.completed");

  // If no completed tasks exist, inform user
  if (completedTasks.length === 0) {
    alert("No completed tasks to clear!");
    return;
  }

  // Confirm action with user
  if (confirm(`Delete ${completedTasks.length} completed task(s)?`)) {
    // Loop through each completed task and delete it
    completedTasks.forEach((taskItem) => {
      const taskId = taskItem.id;
      taskItem.remove(); // Remove from DOM
      removeTaskFromLocalStorage(taskId); // Remove from localStorage
    });

    // Update task counter and empty message
    updateTaskCount();
    updateEmptyMessage();
  }
}

// ========== Function: Update Task Counter ==========
/*
   Purpose: Display the current number of tasks in the counter
   Logic:
   1. Count all active (non-completed) tasks
   2. Update the counter display
*/
function updateTaskCount() {
  // Count all task items currently in the DOM that are NOT completed
  const allTasks = document.querySelectorAll(".task-item");
  const completedTasks = document.querySelectorAll(".task-item.completed");
  const activeTasks = allTasks.length - completedTasks.length;

  // Update the counter text
  taskCountSpan.textContent = activeTasks;
}

// ========== Function: Update Empty Message ==========
/*
   Purpose: Show or hide the "No tasks" message based on list state
   Logic:
   - If no tasks exist, show the empty message
   - If tasks exist, hide the empty message
*/
function updateEmptyMessage() {
  // Count all tasks
  const allTasks = document.querySelectorAll(".task-item");

  // If no tasks, show empty message; otherwise hide it
  if (allTasks.length === 0) {
    emptyMessage.classList.add("show");
  } else {
    emptyMessage.classList.remove("show");
  }
}

// ========== localStorage Functions ==========

// ========== Function: Save Task to localStorage ==========
/*
   Purpose: Store a task in browser's localStorage for persistence
   localStorage Structure:
   - Key: 'todoTasks' (array of task objects)
   - Value: JSON string of all tasks
*/
function saveTaskToLocalStorage(task) {
  // Get existing tasks from localStorage, or create empty array
  let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

  // Add the new task to the array
  tasks.push(task);

  // Convert array back to JSON string and save to localStorage
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// ========== Function: Update Task Completion in localStorage ==========
/*
   Purpose: Update the completion status of a task in localStorage
*/
function updateTaskCompletionInStorage(taskId) {
  // Get all tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

  // Find the task with matching ID and toggle its completed status
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      task.completed = !task.completed; // Toggle completion
    }
    return task;
  });

  // Save the updated tasks back to localStorage
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// ========== Function: Remove Task from localStorage ==========
/*
   Purpose: Delete a specific task from localStorage
*/
function removeTaskFromLocalStorage(taskId) {
  // Get all tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

  // Filter out the task with matching ID (keep all except the deleted one)
  tasks = tasks.filter((task) => task.id !== taskId);

  // Save the updated tasks back to localStorage
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// ========== Function: Load Tasks from localStorage ==========
/*
   Purpose: Retrieve all saved tasks from localStorage when page loads
   Logic:
   1. Get tasks array from localStorage
   2. For each saved task, add it to the DOM
   3. Update task counter and empty message
*/
function loadTasks() {
  // Get tasks from localStorage; return empty array if nothing is saved
  const tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

  // For each saved task, add it to the page using addTaskToDOM
  tasks.forEach((task) => {
    addTaskToDOM(task);
  });

  // Update task counter to show correct count
  updateTaskCount();

  // Update empty message (show if no tasks)
  updateEmptyMessage();

  // Set the taskIdCounter to highest existing ID for unique IDs
  if (tasks.length > 0) {
    const lastTask = tasks[tasks.length - 1];
    // Extract the ID number from the task ID
    const idMatch = lastTask.id.match(/task-(\d+)/);
    if (idMatch) {
      taskIdCounter = parseInt(idMatch[1]);
    }
  }
}

// ========== Summary of JavaScript Logic ==========
/*
   This script implements a complete To-Do List application with:
   
   1. DOM MANIPULATION:
      - Create and modify HTML elements dynamically
      - Update styles based on task status (completed/active)
      - Handle user interactions via event listeners
   
   2. LOCAL STORAGE:
      - Save all tasks to browser's localStorage
      - Load tasks automatically when page refreshes
      - Update localStorage whenever tasks are modified
      - Persist data across browser sessions
   
   3. STATE MANAGEMENT:
      - Track individual task states (completed or active)
      - Maintain task counter showing active tasks
      - Update UI to reflect current state
   
   4. EVENT HANDLING:
      - Click events for buttons
      - Change events for checkboxes
      - Keypress events for Enter key support
      - DOMContentLoaded for initial page load
*/
