var todoInput = document.querySelector("#todo-input");
var todoList = document.querySelector("#todo-list");
var arr = [];

function rander() {
  todoList.innerHTML = "";
  for (let i = 0; i < arr.length; i++) {
    todoList.innerHTML += `
    
          <li class="text-lg bg-white shadow-md rounded-lg p-4 mb-4 flex justify-between items-center hover:shadow-lg transition-shadow duration-300">
  <span class="font-medium text-gray-800">${arr[i]}</span>
  
  <div class="flex gap-3">
    <button
      class="text-sm bg-red-500 hover:bg-red-600 text-white rounded-md px-4 py-2 transition-colors duration-200 shadow-sm"
      onclick="remove(${i})"
    >
      Delete
    </button>
    <button
      class="text-sm bg-green-600 hover:bg-green-700 text-white rounded-md px-4 py-2 transition-colors duration-200 shadow-sm"
      onclick="edit(${i})"
    >
      Edit
    </button>
  </div>
</li>
    `;
  }
}

function addTodo() {
  arr.push(todoInput.value);
  rander();
  todoInput.value = "";
}

function remove(n) {
  arr.splice(n, 1);

  if (arr.length == 0) {
    todoList.innerHTML = "No Task Added";
  } else {
    rander();
  }
}

function edit(n) {
  let x = prompt("Enter New Task Here");
  arr.splice(n, 1, x);
  rander();
}


function clearAllTodos() {
  arr = [];
  rander();
  todoList.innerHTML = "No Task Added"
}
