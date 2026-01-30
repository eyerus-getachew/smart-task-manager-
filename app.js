(() => {
  'use strict';

  const taskInput = document.getElementById('task-input');
  const addTaskButton = document.getElementById('add-task-btn');
  const taskList = document.getElementById('task-list');
  const filterButtons = document.querySelectorAll('.filter-button');

  let tasks = [];
  let currentFilter = 'all';

  function loadTasks() {
    const storedTasks = localStorage.getItem('smartTasks');
    tasks = storedTasks ? JSON.parse(storedTasks) : [];
  }

  function saveTasks() {
    localStorage.setItem('smartTasks', JSON.stringify(tasks));
  }

  function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
      text,
      completed: false
    });

    taskInput.value = '';
    saveTasks();
    renderTasks();
  }

  function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }

  function toggleTaskCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  }

  function setActiveFilter(filter) {
    currentFilter = filter;

    filterButtons.forEach(button => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', isActive.toString());
    });

    renderTasks();
  }

  function getFilteredTasks() {
    if (currentFilter === 'active') {
      return tasks.filter(task => !task.completed);
    }
    if (currentFilter === 'completed') {
      return tasks.filter(task => task.completed);
    }
    return tasks;
  }

  function renderTasks() {
    taskList.innerHTML = '';

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
      const emptyState = document.createElement('li');
      emptyState.className = 'task-item empty-state';
      emptyState.textContent = 'No tasks yet. Add one above 👆';
      taskList.appendChild(emptyState);
      return;
    }

    filteredTasks.forEach((task, index) => {
      const taskItem = document.createElement('li');
      taskItem.className = 'task-item';
      taskItem.dataset.status = task.completed ? 'completed' : 'active';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', 'Mark task as completed');
      checkbox.addEventListener('change', () => toggleTaskCompletion(index));

      const taskText = document.createElement('span');
      taskText.className = 'task-text';
      taskText.textContent = task.text;

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'delete-task-button';
      deleteButton.setAttribute('aria-label', 'Delete task');
      deleteButton.textContent = '✕';
      deleteButton.addEventListener('click', () => deleteTask(index));

      taskItem.appendChild(checkbox);
      taskItem.appendChild(taskText);
      taskItem.appendChild(deleteButton);
      taskList.appendChild(taskItem);
    });
  }

  function handleKeyPress(event) {
    if (event.key === 'Enter') {
      addTask();
    }
  }

  function init() {
    loadTasks();
    renderTasks();

    addTaskButton.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', handleKeyPress);

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        setActiveFilter(button.dataset.filter);
      });
    });

    setActiveFilter('all');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
