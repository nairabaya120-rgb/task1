// تطبيق قائمة المهام - الاسبوع 9 (DOM + Events)

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-state");
const counter = document.getElementById("remaining-count");
const clearBtn = document.getElementById("clear-completed");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let filter = "all";

function showTasks() {
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];

    if (filter == "active" && task.done == true) continue;
    if (filter == "completed" && task.done == false) continue;

    let li = document.createElement("li");
    li.className = "todo-item";
    if (task.done) {
      li.classList.add("completed");
    }

    let check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", function () {
      tasks[i].done = !tasks[i].done;
      showTasks();
    });

    let span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = task.text;

    let delBtn = document.createElement("button");
    delBtn.className = "btn-delete";
    delBtn.textContent = "X";
    delBtn.addEventListener("click", function () {
      tasks.splice(i, 1);
      showTasks();
    });

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  }

  // رسالة لما القائمة فاضية
  if (list.children.length == 0) {
    emptyMsg.classList.remove("hidden");
  } else {
    emptyMsg.classList.add("hidden");
  }

  // عدد المهام الباقية
  let count = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done == false) count++;
  }
  counter.textContent = count;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let text = input.value.trim();

  if (text == "") {
    alert("اكتب المهمة اولا");
    return;
  }

  tasks.push({ text: text, done: false });
  input.value = "";
  showTasks();
});

clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (t) {
    return t.done == false;
  });
  showTasks();
});

for (let i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function () {
    for (let j = 0; j < filterBtns.length; j++) {
      filterBtns[j].classList.remove("active");
    }
    this.classList.add("active");
    filter = this.dataset.filter;
    showTasks();
  });
}

showTasks();
