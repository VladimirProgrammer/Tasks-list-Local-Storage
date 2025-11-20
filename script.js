'use strict';
// Selecting elements
const taskAdder = document.querySelector('.taskAdder');
const myTasks = document.querySelector('.myTasks');
const clear = document.querySelector('.clear');

class Task {
  constructor(textTask, done) {
    this.textTask = textTask;
    this.done = done;
  }
}

class App {
  tasks = [];
  constructor() {
    taskAdder.addEventListener('submit', this.addTask.bind(this));
    myTasks.addEventListener('click', this.toggleDone.bind(this));
    clear.addEventListener('click', this.clearLS.bind(this));
    this.outputTasks();
    this.getLocalStorage();
  }

  toggleDone(e) {
    const myEl = e.target;
    const mySel = myEl.dataset.index;
    //myEl.classList.toggle('done');
    this.tasks[mySel].done = !this.tasks[mySel].done;
    this.outputTasks();
    this.saveStorage();
  }

  addTask(e) {
    e.preventDefault();
    const textTask = document.querySelector(`[name=task]`).value;
    const task = new Task(textTask, '');
    this.tasks.push(task);
    this.outputTasks();
    this.saveStorage();
    // reset the form
    taskAdder.reset();
  }

  outputTasks() {
    this.tasks.length > 0 ? (clear.disabled = false) : (clear.disabled = true);
    let html = this.tasks.map((data, i) => {
      let myClass = data.done ? 'done' : '';
      //prettier-ignore
      return `<li><div data-index= ${i} class="${myClass}">${data.textTask}</div></li>`;
    });
    myTasks.innerHTML = html.join('');
  }
  clearLS() {
    if (confirm('Are you sure to clear your list?')) {
      localStorage.removeItem('taskList');
      window.location.reload();
    }
  }
  saveStorage() {
    localStorage.setItem('taskList', JSON.stringify(this.tasks));
  }
  getLocalStorage() {
    const data = JSON.parse(localStorage.getItem('taskList'));
    // We need to add || [] otherwise this.task will be null and the push method will not work
    this.tasks = data || [];
    if (!data) return;
    this.tasks.forEach(el => this.outputTasks());
  }
}
const app = new App();

/* The same task list but implemented with the functional code

const taskAdder = document.querySelector('.taskAdder');
const myTasks = document.querySelector('.myTasks');
const tasks = JSON.parse(localStorage.getItem('taskList')) || [];
const clear = document.querySelector('.clear');
taskAdder.addEventListener('submit', addTask);
myTasks.addEventListener('click', toggleDone);
clear.addEventListener('click', clearLS);
outputTasks();

function toggleDone(e) {
  const myEl = e.target;
  const mySel = myEl.dataset.index;
  //myEl.classList.toggle('done');
  tasks[mySel].done = !tasks[mySel].done;

  console.log(tasks[mySel].done);
  outputTasks();
  saveStorage();
}

function addTask(e) {
  e.preventDefault();
  const textTask = this.querySelector(`[name=task]`).value;
  const task = {
    textTask,
    done: false,
  };

  tasks.push(task);
  outputTasks();
  saveStorage();
  // reset the form
  console.log(this);
  this.reset();
}

function saveStorage() {
  localStorage.setItem('taskList', JSON.stringify(tasks));
}
function outputTasks() {
  tasks.length > 0 ? (clear.disabled = false) : (clear.disabled = true);
  let html = tasks.map((data, i) => {
    let myClass = data.done ? 'done' : '';

    //prettier-ignore
    return `<li><div data-index= ${i} class="${myClass}">${data.textTask}</div></li>`;
  });

  console.log(html);
  myTasks.innerHTML = html.join('');
}
function clearLS() {
  if (confirm('Are you sure to clear your list')) {
    localStorage.removeItem('taskList');
    window.location.reload();
  }
}*/
