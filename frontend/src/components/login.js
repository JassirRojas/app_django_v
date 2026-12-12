import { iniciarSesionAPI } from '../services/api.js';

/**
 * Renderiza la interfaz de inicio de sesión de NexoWISP en el contenedor principal
 * y enlaza el evento submit hacia la API REST de autenticación.
 */
export function renderizarLogin(contenedor, alAutenticar) {
  contenedor.innerHTML = `
    <div class="login-wrapper">
      <div class="card login-card">
        <span class="badge-wisp">Frontend Vite.js • API REST</span>
        <h1>NexoWISP</h1>
        <p class="subtitle">Control Operativo de Red y Abonados</p>
        <form id="form-login">
          <div class="form-group">
            <label for="username">Usuario Operador</label>
            <input type="text" id="username" placeholder="Ej: admin" required />
          </div>
          <div class="form-group">
            <label for="password">Contraseña</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-primary">Iniciar Sesión con Token</button>
          <p id="login-error" class="error-msg"></p>
        </form>
      </div>
    </div>
  `;

  const form = document.getElementById('form-login');
  const errorBox = document.getElementById('login-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.textContent = '';
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;

    try {
      await iniciarSesionAPI(user, pass);
      alAutenticar();
    } catch (error) {
      errorBox.textContent = error.message;
    }
  });
}