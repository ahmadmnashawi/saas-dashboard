// ====== SIDEBAR ======
let sideBar = [
  { title: "Dashboard", icon: "📊", link: "Dashboard" },
  { title: "Tasks", icon: "✅", link: "tasks" },
  { title: "Projects", icon: "📁", link: "project" },
  { title: "Features", icon: "🎁", link: "features" },
];

function renderSidebar() {
  let side = document.getElementById("side");

  if (!side) return;

  let content = "";

  for (let i = 0; i < sideBar.length; i++) {
    content += `
      <a href="./${sideBar[i].link}.html" class="item">
        <span>${sideBar[i].icon}</span>
        <span>${sideBar[i].title}</span>
      </a>
    `;
  }

  side.innerHTML = content;
}

// ====== USER NAME ======
function renderUser() {
  let user = JSON.parse(localStorage.getItem("user"));
  let userSpan = document.getElementById("user-name");

  if (user && userSpan) {
    userSpan.innerHTML = user.split("@")[0];
  }
}

// ====== LOGOUT ======
function handleLogout() {
  let btn = document.querySelector(".btn-logout");

  if (btn) {
    btn.onclick = function () {
      localStorage.removeItem("user");
      window.location = "login.html";
    };
  }
}

// ====== INIT ======
renderSidebar();
renderUser();
handleLogout();