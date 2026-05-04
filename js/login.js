// جلب العناصر
let username = document.getElementById("email")
let password = document.getElementById("Password")

// دالة تسجيل الدخول
function login(event){
    // منع إعادة تحميل الصفحة عند إرسال الفورم
    event.preventDefault()
    if(username.value){
        // تخزين اسم المستخدم في اللوكال
        localStorage.setItem("user",JSON.stringify(username.value))
    }else {
        alert("please enter the email")
        return
    }

    // التحقق من طول كلمة المرور
    if(password.value.length < 6){
        alert("password error")
        return
    }

    
    window.location="Dashboard.html" // الانتقال الى صفحة الرئيسية بعد تسجيل الدخول
}