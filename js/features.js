// جلب البيانات من اللوكال ستوريج
let features = JSON.parse(localStorage.getItem("content")) || [];

// جلب العناصر
let userIconAdd = document.getElementById("user-icon");
let userTitleAdd = document.getElementById("user-title");
let userDescriptionAdd = document.getElementById("user-description");
let userStatusAdd = document.getElementById("user-select");

// جلب العناصر
let userIconEdit = document.getElementById("user-icon-edit");
let userTitleEdit = document.getElementById("user-title-edit");
let userDescriptionEdit = document.getElementById("user-description-edit");
let userStatusEdit = document.getElementById("user-select-edit");

// متغير لحتى نجفظ فيه ال id تبع العنصر اللي انضغط عليه
let currentTask = null;

// دالة لعرض البيانات داخل الجدول
function getFeatures() {
  let content = "";
  for (let i = 0; i < features.length; i++) {
    content += `
              <tr>
                <td>${features[i].id}</td>
                <td>${features[i].icon}</td>
                <td>${features[i].title}</td>
                <td>
               
                <button onclick=openModalEdit(${i})>Edit</button>
  
                <button onclick=deletefeatures(${i})>Delete</button>
                </td>
              </tr>
    
  `;
  }
  document.getElementById("table-content").innerHTML = content;
}

// استدعاء الدالة عند تحميل الصفحة
getFeatures();

// فتح نافذة الإضافة
function openModalAdd() {
  document.getElementById("modal-add").style.display = "flex";
}

// فتح نافذة التعديل (Modal Edit) وتعبئة البيانات
function openModalEdit(id) {
  document.getElementById("modal-edit").style.display = "flex";
  currentTask = id; // حفظ العنصر الحالي
  userIconEdit.value = features[id].icon;
  userTitleEdit.value = features[id].title;
  userDescriptionEdit.value = features[id].details;
}

// إغلاق نافذة التعديل
function closeModalEdit() {
  document.getElementById("modal-edit").style.display = "none";
}

// إغلاق نافذة الإضافة
function closeModalAdd() {
  document.getElementById("modal-add").style.display = "none";
}

// إنشاء عنصر جديد (Feature)
function createNewTask() {
  let newTask = {
    id: Date.now(),
    icon: userIconAdd.value,
    title: userTitleAdd.value,
    details: userDescriptionAdd.value,
  };

  // إضافة العنصر إلى المصفوفة
  features.push(newTask);

  // حفظ البيانات في localStorage
  saveToLocalStorage();

  // إغلاق نافذة الإضافة
  closeModalAdd();

  // تنظيف الحقول
  clearData();

  // إعادة عرض البيانات
  getFeatures();
}

// تنظيف بيانات الإدخال
function clearData() {
  userTitleAdd.value = "";
  userDescriptionAdd.value = "";
  userIconAdd.value = "";
}

// حذف عنصر
function deletefeatures(id) {
  features.splice(id, 1);
  // حفظ التغييرات
  saveToLocalStorage();
  getFeatures();
}

// حفظ البيانات داخل localStorage
function saveToLocalStorage() {
  localStorage.setItem("content", JSON.stringify(features));
}

// تحديث عنصر موجود
function updateTask() {
  features[currentTask].icon = userIconEdit.value;
  features[currentTask].title = userTitleEdit.value;
  features[currentTask].details = userDescriptionEdit.value;
  getFeatures();
  clearData();
  closeModalEdit();
  saveToLocalStorage();
}
