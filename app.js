const input = document.getElementById("taskInput");
const addButton = document.getElementById("addBtn");
const list = document.getElementById("list");
const all = document.getElementById("allBtn");
const active = document.getElementById("activeBtn");
const completed = document.getElementById("completedBtn");
const clear = document.getElementById("clearBtn");

// 🟢 TASK YARATMA FUNCTION
function createTask(task) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = task.text;

  span.ondblclick = function (){
    const inputEdit = document.createElement("input");
    inputEdit.value = span.textContent;
    li.replaceChild(inputEdit,span);
    inputEdit.focus();

    inputEdit.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    span.textContent = inputEdit.value;

    li.replaceChild(span, inputEdit);
    const newValue = inputEdit.value.trim();
    if (newValue === "") return;

    saveTasks();
  }
});
  }
   if (task.completed){
    span.style.textDecoration = "line-through";
  }

  span.addEventListener("click", function () {
  task.completed = !task.completed;

  span.style.textDecoration =
    task.completed ? "line-through" : "none";

  saveTasks();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";

  deleteBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}

// 🟢 TASK ƏLAVƏ ETMƏ
addButton.addEventListener("click", function () {
  const value = input.value.trim();
  if (value === "") return;

  createTask({
    text: value,
    completed: false
  });
  saveTasks();

  input.value = "";
});

// 🟢 LOCAL STORAGE-A SAXLA
function saveTasks() {
  const tasks = [];

  document.querySelectorAll("li span").forEach(span => {
    tasks.push({
      text: span.textContent,
      completed : span.style.textDecoration === "line-through"
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🟢 LOCAL STORAGE-DAN YÜKLƏ
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => createTask(task));
}

if (!localStorage.getItem("tasks")) {
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
    .then(res => res.json())
    .then(data => {
      data.forEach(item => {
        createTask({
          text: item.title,
          completed: item.completed
        });
      });

      saveTasks();
    });
} else {
  loadTasks();
}

function filterTasks(type) {
  document.querySelectorAll("li").forEach(li => {
    const span = li.querySelector("span");
    const isCompleted =
      span.style.textDecoration === "line-through";

    if (type === "all") {
      li.style.display = "flex";
    } else if (type === "active") {
      li.style.display = isCompleted ? "none" : "flex";
    } else if (type === "completed") {
      li.style.display = isCompleted ? "flex" : "none";
    }
  });
}

clear.onclick = function () {
  document.querySelectorAll("li").forEach(li => {
    const span = li.querySelector("span");

    const isCompleted = 
      span.style.textDecoration === "line-through"; 
    if (isCompleted){
      li.remove();
    }
   });
   saveTasks();
};

all.onclick = () => filterTasks("all");
active.onclick = () => filterTasks("active");
completed.onclick = () => filterTasks("completed");