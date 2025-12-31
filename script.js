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

  const actions = document.createElement("div");
  actions.className = "actions";
    actions.innerHTML = `
    <img src="assets/edit.svg" class="edit" alt="edit">
    <img src="assets/delete.svg" class="delete" alt="delete">
    `;

  actions.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    updateEmpty();
  });

  li.append(text, actions);
  todoList.append(li);

  todoInput.value = "";
  updateEmpty();
});
