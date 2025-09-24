// ---------------------------
// Utils
// ---------------------------
function isLoggedIn() {
  return localStorage.getItem("loggedUser") !== null;
}

function updateLoginLinks() {
  // Futuro: actualizar navbar si queremos mostrar "Salir"
}

// ---------------------------
// Registro
// ---------------------------
function initRegister() {
  const form = document.getElementById('registerForm');
  const message = document.getElementById('registerMessage');
  if (!form) return;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const newUser = document.getElementById('newUser').value.trim();
    const newPass = document.getElementById('newPass').value.trim();

    if (!newUser || !newPass) {
      message.textContent = "⚠️ Debes completar todos los campos.";
      message.className = "text-danger";
      return;
    }

    localStorage.setItem("user:" + newUser, newPass);

    message.textContent = `✅ Usuario "${newUser}" creado con éxito. Ahora puedes iniciar sesión.`;
    message.className = "text-success";
    form.reset();
  });
}

// ---------------------------
// Login
// ---------------------------
function initLogin() {
  const form = document.getElementById('loginForm');
  const message = document.getElementById('loginMessage');
  if (!form) return;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const storedPass = localStorage.getItem("user:" + user);

    if (storedPass && storedPass === pass) {
      localStorage.setItem("loggedUser", user);
      window.location.href = "index.html";
    } else {
      message.textContent = "❌ Usuario o contraseña incorrectos.";
      message.className = "text-danger";
    }
  });
}

// ---------------------------
// Turnos
// ---------------------------
function loadTurnos() {
  return JSON.parse(localStorage.getItem("turnos") || "[]");
}

function saveTurnos(turnos) {
  localStorage.setItem("turnos", JSON.stringify(turnos));
}

function renderTurnos() {
  const listElm = document.getElementById('turnosList');
  if (!listElm) return;
  listElm.innerHTML = "";
  const turnos = loadTurnos();

  turnos.forEach((t, idx) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = `
      <div>
        <strong>${t.especialidad}</strong> — ${t.medico}<br>
        <small>${new Date(t.fecha).toLocaleString()}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-danger btn-cancel" data-idx="${idx}">Cancelar</button>
      </div>
    `;
    listElm.appendChild(li);
  });

  // Cancelar turno
  document.querySelectorAll('.btn-cancel').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Number(e.currentTarget.getAttribute("data-idx"));
      const turnos = loadTurnos();
      turnos.splice(idx, 1);
      saveTurnos(turnos);
      renderTurnos();
    });
  });
}

function initTurnos() {
  const form = document.getElementById('turnoForm');
  if (!form) return;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const especialidad = document.getElementById('especialidad').value.trim();
    const medico = document.getElementById('medico').value.trim();
    const fecha = document.getElementById('fecha').value;

    if (!especialidad || !medico || !fecha) return;

    const turnos = loadTurnos();
    turnos.push({ especialidad, medico, fecha });
    saveTurnos(turnos);
    renderTurnos();
    form.reset();
  });
}

// ---------------------------
// Inicialización
// ---------------------------
document.addEventListener('DOMContentLoaded', () => {
  updateLoginLinks();
  initLogin();
  initRegister();
  initTurnos();
  renderTurnos();

  // Mostrar/ocultar turnos según login
  const app = document.getElementById('turnosApp');
  const alert = document.getElementById('notLoggedAlert');
  if (app && alert) {
    if (isLoggedIn()) {
      app.classList.remove('d-none');
      alert.classList.add('d-none');
    } else {
      app.classList.add('d-none');
      alert.classList.remove('d-none');
    }
  }
});
