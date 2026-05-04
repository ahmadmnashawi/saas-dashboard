
//جلب العناصر
let btn = document.getElementById("up-btn");
let btnMenu = document.getElementById("menu");
let menu = document.getElementById("nav-bar");
btn.style.display = "none"; //اخفاء زر الذهاب للاعلى بلبداية
//زر السكرول
window.onscroll = function () {
  if (scrollY > 100) {
    btn.style.display = "flex";
  } else {
    btn.style.display = "none";
  }
};
//زر العودة لفوق 
btn.onclick = function () {
  scroll({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};
//زر القائمة في الموبايل
btnMenu.onclick = function () {
  menu.classList.toggle("show");
};
//جلب العناصر من اللوكال ستوريج
let cards = JSON.parse(localStorage.getItem("content")) || [];
//تعبئة العناصر في الhtml
function getCards() {
  let content = "";
  for (let i = 0; i < cards.length; i++) {
    content += `
    <div class="card">
          <div class="icon-features">${cards[i].icon}</div>
          <h3>${cards[i].title}</h3>
          <p>
          ${cards[i].details}
          </p>
          </div>
  `;
  }
  document.getElementById("content").innerHTML = content;
  localStorage.setItem("content", JSON.stringify(cards)); // التخزين في اللوكال ستوريج
}
getCards();
