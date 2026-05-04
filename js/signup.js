// جلب عناصر الإدخال من الصفحة
let fullName = document.getElementById("Full");
let email = document.getElementById("email");
let passwordOne = document.getElementById("Password");
let passwordTwo = document.getElementById("Password2");

// دالة إنشاء حساب جديد
function signup(e) {
  // منع إعادة تحميل الصفحة عند إرسال الفورم
  e.preventDefault();

  // التحقق من أن جميع الحقول فيا بيانات
  if (
    fullName.value == "" ||
    email.value == "" ||
    passwordOne.value == "" ||
    passwordTwo.value == ""
  ) {
    alert("please full all the fildes");
    return;
  } else {
    if (isNaN(fullName.value)) {
      if (passwordOne.value == passwordTwo.value) {
        // تخزين اسم المستخدم في localStorage
        localStorage.setItem("user", JSON.stringify(fullName.value));

        window.location = "Dashboard.html";
      } else {
        alert("Paswword two is not match password one");
      }
    } else {
      alert("please full the Name correctly");
    }
  }
}
