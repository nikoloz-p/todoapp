// modal
const addBtn = document.getElementById("add-btn");
const modal = document.getElementById('add-note-modal');
const cancelBtn = document.getElementById('cancel-btn');
const overlay = document.getElementById('overlay')


addBtn.addEventListener("click", function (){
    modal.style.display = "block";
    overlay.style.display = "block";
});

cancelBtn.addEventListener('click', function(){
    modal.style.display = "none";
    overlay.style.display = 'none';
});


// notes

const todoInput = document.getElementById('add-input');
const applyBtn = document.getElementById('apply-btn');
const todoList = document.getElementById('todo-list');
const empty = document.getElementById('empty');

function updateEmpty() {
  empty.style.display = todoList.children.length > 0 ? "none" : "block";
}

updateEmpty();

applyBtn.addEventListener('click', function () {
  const value = todoInput.value.trim();
  if (!value) {
    alert("please enter a value before applying");
    return;
  }

  const li = document.createElement("li");
  li.className = "todo-item";

  const text = document.createElement("span");
  text.className = 'task'
  text.textContent = value;

  const checkbox = document.createElement('span');
  checkbox.className = 'check';

  const actions = document.createElement("div");

  actions.className = "actions";
  actions.innerHTML = `
    <img src="assets/edit.svg" class="edit" alt="edit">
    <img src="assets/delete.svg" class="delete" id="delete-note" alt="delete">
    `;

  li.append(checkbox, text, actions);
  todoList.append(li);

  li.addEventListener('click', () => {
    checkbox.style.background = "#6c63ff url('assets/checked.svg') center  no-repeat";
    text.style.textDecoration = 'line-through';
    text.style.color = '#25252580';
  });

  const deleteNoteBtn = actions.querySelector(".delete");

  deleteNoteBtn.addEventListener("click", () => {
    li.remove();
    updateEmpty();
  });

  const items = todoList.children;

  if (items.length === 1) {
    items[0].style.borderBottom = "solid 1px #6b63ff80";
  } 
  else if (items.length > 1) {
    for (let item of items) {
      item.style.borderBottom = "solid 1px #6b63ff80";
    }
    items[items.length - 1].style.borderBottom = "none";
  }

  todoInput.value = "";
  updateEmpty();

  modal.style.display = "none"; overlay.style.display = "none";

});


// dropdown filter

dropdownBtn = document.getElementById('dropdown-btn');
dropdownContent = document.getElementById('dropdown-content');

dropdownBtn.addEventListener('click', () => {
  if (dropdownContent.style.display === 'block') {
    dropdownContent.style.display = 'none';
  }
  else {
    dropdownContent.style.display = 'block';
  }
});


// theme

const THEME_KEY = 'theme';
const themeBtn = document.getElementById('theme-btn'); 

function loadTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme == 'dark') {
    document.body.classList.add('dark');
  }
}

loadTheme();


function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");

  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
}

themeBtn.addEventListener('click', toggleTheme)

