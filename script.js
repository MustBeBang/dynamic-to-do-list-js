document.addEventListener('DOMContentLoaded', () => {
  // Select DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Load tasks from Local Storage and display them
  function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.forEach(taskText => {
      addTask(taskText, false); // false means do not save again to Local Storage
    });
  }

  // Add a new task to the list and optionally update Local Storage
  function addTask(taskText = null, save = true) {
    // If taskText is null, get from input field and trim
    if (taskText === null) {
      taskText = taskInput.value.trim();

      // Validate input
      if (taskText === '') {
        alert('Please enter a task.');
        return;
      }
    }

    // Create new task list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';

    // Remove task and update Local Storage on click
    removeBtn.onclick = () => {
      taskList.removeChild(li);
      if (save) {
        removeTaskFromStorage(taskText);
      }
    };

    // Append remove button to task item and task item to list
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear input field if task came from input
    if (taskText !== null && save) {
      taskInput.value = '';
    }

    // Save the new task in Local Storage if required
    if (save) {
      saveTaskToStorage(taskText);
    }
  }

  // Save a task to Local Storage
  function saveTaskToStorage(taskText) {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }

  // Remove a task from Local Storage
  function removeTaskFromStorage(taskText) {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const updatedTasks = storedTasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  }

  // Attach event listeners for adding tasks
  addButton.addEventListener('click', () => addTask(null, true));
  taskInput.addEventListener('keypress', event => {
    if (event.key === 'Enter') {
      addTask(null, true);
    }
  });

  // Load tasks when page is loaded
  loadTasks();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText !== '') {
    // Create a new li element and set its textContent
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';

    // Assign onclick event to remove the li element from taskList
    removeBtn.onclick = () => {
      taskList.removeChild(li);
    };

    // Append the remove button to li, then append li to taskList
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear the task input field
    taskInput.value = '';
  } else {
    alert('Please enter a task.');
  }
}
