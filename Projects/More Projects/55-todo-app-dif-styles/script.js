let todoInput = document.getElementById("todo-input");
let addBtn = document.getElementById("add-btn");
let todoList = document.getElementById("todo-list");
let todoCount = document.getElementById("todo-count");
let deleteBtn = document.getElementById("delete-btn");

// This array holds all your tasks as strings!
let todos = [];

function render() {
  todos.forEach((item) => {
    todoList.innerHTML += `<li class="bg-black border border-emerald-700 px-4 py-2 rounded-xl text-sm flex justify-between items-center">${item}</li>`;
  });
}

addBtn.addEventListener("click", () => {
  let task = todoInput.value;

  if (task.trim() === "") return;

  todos.push(task);

  todoList.innerHTML = "";

  render();

  todoCount.textContent = todos.length;

  todoInput.value = "";
});

deleteBtn.addEventListener("click", () => {
  if (todos.length === 0) return;

  todoInput.value = "";

  todos.pop();

  todoList.innerHTML = "";

  render();

  todoCount.textContent = todos.length;
});
