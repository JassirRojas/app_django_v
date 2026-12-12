import './style.css';
import { renderizarLogin } from './components/login.js';
import { renderizarDashboard } from './components/dashboard.js';

/**
 * Punto de entrada principal de la aplicación Frontend en Vite.js.
 * Verifica si existe un Token almacenado para enrutar entre Login y Dashboard.
 */
const app = document.querySelector('#app');

function iniciarAplicacion() {
  const tokenActivo = localStorage.getItem('nexowisp_token');
  if (tokenActivo) {
    renderizarDashboard(app, iniciarAplicacion);
  } else {
    renderizarLogin(app, iniciarAplicacion);
  }
}

iniciarAplicacion();