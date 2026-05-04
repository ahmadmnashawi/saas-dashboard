// ====== بيانات وهمية للمشاريع ======
let Projects = [
  {
    id: 1,
    title: "Review code changes",
    detalies: "Review pull requests from team",
    status: "in-progress",
  },
  {
    id: 2,
    title: "Update documentation",
    detalies: "Update API documentation",
    status: "pending",
  },
];

// ====== عرض المشاريع ======
function getTasks() {
  let content = "";

  for (let i = 0; i < Projects.length; i++) {
    content += `
        <div class="card">
          <div class="header-card">
            <h4>${Projects[i].title}</h4>
            <p>${Projects[i].status}</p>
          </div>
          <p class="review">${Projects[i].detalies}</p>
          <div class="button-flex">
            <button onclick="Detalies(${i})" class="btn-edit">Detalies</button>
          </div>
        </div>
    `;
  }

  document.getElementById("project-content").innerHTML = content;
}

getTasks();

// ====== البحث ======
function searchb() {
  let valueUser = document.getElementById("search").value.toLowerCase();
  let content = "";

  for (let i = 0; i < Projects.length; i++) {
    if (Projects[i].title.toLowerCase().includes(valueUser)) {
      content += `
        <div class="card">
          <div class="header-card">
            <h4>${Projects[i].title}</h4>
            <p>${Projects[i].status}</p>
          </div>
          <p class="review">${Projects[i].detalies}</p>
          <div class="button-flex">
            <button onclick="Detalies(${i})" class="btn-edit">Detalies</button>
          </div>
        </div>
      `;
    }
  }

  document.getElementById("project-content").innerHTML = content;
}

// ====== إغلاق المودال ======
function closeModal() {
  document.getElementById("modal-detalies").style.display = "none";
}

// ====== فتح المودال ======
function Detalies(id) {
  document.getElementById("modal-detalies").style.display = "flex";

  let content = `
    <div class="modal-container">
      <h2>Detalies Projects</h2>
      <p>${Projects[id].title}</p>
      <p>${Projects[id].detalies}</p>
      <button onclick="closeModal()">close</button>
    </div>
  `;

  document.getElementById("modal-detalies").innerHTML = content;
}

// ====== USER NAME ======
let currentUser = JSON.parse(localStorage.getItem("user"));

if (currentUser) {
  document.getElementById("user-name").innerHTML = currentUser.split("@")[0];
}