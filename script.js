'use strict';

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
}

/*
const date = document.querySelector('.date');
const color = document.querySelector('.color');
const btn = document.querySelector('button');
const listI = document.querySelector('.uList');

class Element {
  constructor(date, color) {
    this.date = date;
    this.color = color;
  }
}

class App {
  arr = [];
  constructor() {
    btn.addEventListener('click', this.createEl.bind(this));
  }
  createEl(e) {
    e.preventDefault();
    const el = new Element(date.value, color.value);
    /* this.arr.push(el);
    console.log(...this.arr);

    this.renderEl(el);
    date.value = color.value = '';
  }
  renderEl(el) {
    let html = `<li style="background-color: ${el.color}">${el.date} has ${el.color}</li>`;
    listI.insertAdjacentHTML('afterbegin', html);
  }
}

const app = new App();
*/
