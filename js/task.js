
// جلب المهام من اللوكال واذا مافي قيمة المتغير بتكون اراي فاضية
let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

// عناصر الإدخال
let userTitleAdd = document.getElementById("user-task");
let userDetaliesAdd = document.getElementById("user-description");
let userStatusAdd = document.getElementById("user-select");

// عناصر الإدخال للتعديل
let userTitleEdit = document.getElementById("edit-task");
let userDetaliesEdit = document.getElementById("edit-description");
let userStatusEdit = document.getElementById("edit-select");

// متغير لتحديد المهمة الحالية
let currentTask = null;

// ===== عرض المهام =====
function getTasks() {
  let content = "";

  for (let i = 0; i < Tasks.length; i++) {
    content += `
      <div class="card">
        <div class="header-card">
          <h4>${Tasks[i].title}</h4>
          <p>${Tasks[i].status}</p>
        </div>
        <p class="review">${Tasks[i].details}</p>
        <div class="button-flex">
          <button onclick="openModalEdit(${i})" class="btn-edit">Edit</button>
          <button onclick="deleteTask(${i})" class="btn-delete">Delete</button>
        </div>
      </div>
    `;
  }

  document.getElementById("tasks-content").innerHTML = content;
}

getTasks();

// ===== حذف مهمة =====
function deleteTask(id) {
  let userAnswer = confirm(`هل تريد حذف هذه المهمة ${Tasks[id].title}`);

  if (userAnswer) {
    Tasks.splice(id, 1);
    saveLocal();
    getTasks();
  }
}

// ===== فتح وإغلاق المودال =====
function openModalAdd() {
  document.getElementById("modal-add").style.display = "flex";
}

function closeModalAdd() {
  document.getElementById("modal-add").style.display = "none";
}

function openModalEdit(id) {
  document.getElementById("modal-edit").style.display = "flex";
  currentTask = id;
  userTitleEdit.value = Tasks[id].title;
  userDetaliesEdit.value = Tasks[id].details;
  userStatusEdit.value = Tasks[id].status;
}

function closeModalEdit() {
  document.getElementById("modal-edit").style.display = "none";
}

// ===== حفظ في localStorage =====
function saveLocal() {
  localStorage.setItem("Tasks", JSON.stringify(Tasks));
}

// ===== إنشاء مهمة =====
function createNewTask() {
  let newTask = {
    id: Date.now(),
    title: userTitleAdd.value,
    details : userDetaliesAdd.value,
    status: userStatusAdd.value,
  };

  Tasks.push(newTask);

  saveLocal();
  closeModalAdd();
  clearData();
  getTasks();
}

// ===== تحديث مهمة =====
function updateTask() {
  Tasks[currentTask].title = userTitleEdit.value;
  Tasks[currentTask].details  = userDetaliesEdit.value;
  Tasks[currentTask].status = userStatusEdit.value;

  saveLocal();
  closeModalEdit();
  getTasks();
}

// ===== تنظيف الإدخال =====
function clearData() {
  userTitleAdd.value = "";
  userDetaliesAdd.value = "";
}