import {
  cerrarSesionAPI,
  obtenerPlanes,
  crearPlan,
  eliminarPlan,
  obtenerClientes,
  crearCliente,
} from '../services/api.js';

/**
 * Renderiza el panel administrativo de NexoWISP consumiendo los endpoints
 * /api/planes/ y /api/clientes/ según los permisos del rol autenticado.
 */
export async function renderizarDashboard(contenedor, alCerrarSesion) {
  const username = localStorage.getItem('nexowisp_user') || 'Operador';
  const rol = localStorage.getItem('nexowisp_rol') || 'Visitante';

  // Determina capacidades visuales según la matriz RBAC del proyecto
  const puedeCrear = rol === 'Administrador' || rol === 'Gestor';
  const puedeEliminar = rol === 'Administrador';

  contenedor.innerHTML = `
    <header class="topbar">
      <div>
        <h2>NexoWISP <span class="tag-api">Vite.js + DRF</span></h2>
      </div>
      <div class="user-info">
        <span>Operador: <strong>${username}</strong> | Rol: <strong class="rol-badge">${rol}</strong></span>
        <button id="btn-logout" class="btn-danger">Cerrar Sesión</button>
      </div>
    </header>

    <main class="dashboard-grid">
      <!-- Módulo de Planes de Internet -->
      <section class="card">
        <h3>Catálogo de Planes de Internet (/api/planes/)</h3>
        ${
          puedeCrear
            ? `
          <form id="form-plan" class="inline-form">
            <input type="text" id="plan-nombre" placeholder="Nombre (Ej: Fibra 200M)" required />
            <input type="number" id="plan-velocidad" placeholder="Mbps" min="1" required />
            <input type="number" id="plan-precio" placeholder="Precio USD" step="0.01" min="1" required />
            <button type="submit" class="btn-primary">Agregar Plan</button>
          </form>
        `
            : '<p class="info-readonly">Modo solo lectura según tu rol asignado.</p>'
        }
        <table class="data-table">
          <thead>
            <tr>
              <th>Plan</th>
              <th>Velocidad</th>
              <th>Tarifa</th>
              ${puedeEliminar ? '<th>Acción</th>' : ''}
            </tr>
          </thead>
          <tbody id="tabla-planes">
            <tr><td colspan="4">Cargando planes desde la API...</td></tr>
          </tbody>
        </table>
      </section>

      <!-- Módulo de Clientes Abonados -->
      <section class="card">
        <h3>Clientes Abonados en Red (/api/clientes/)</h3>
        ${
          puedeCrear
            ? `
          <form id="form-cliente" class="inline-form">
            <input type="text" id="cli-nombre" placeholder="Nombre completo" required />
            <input type="text" id="cli-doc" placeholder="Cédula/RIF" required />
            <input type="text" id="cli-sector" placeholder="Sector" required />
            <input type="text" id="cli-ip" placeholder="IPv4 (Ej: 192.168.100.20)" required />
            <select id="cli-plan" required>
              <option value="">Selecciona un plan...</option>
            </select>
            <button type="submit" class="btn-primary">Registrar Cliente</button>
          </form>
        `
            : ''
        }
        <table class="data-table">
          <thead>
            <tr>
              <th>Abonado</th>
              <th>Documento</th>
              <th>IP Asignada</th>
              <th>Plan</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody id="tabla-clientes">
            <tr><td colspan="5">Cargando abonados desde la API...</td></tr>
          </tbody>
        </table>
      </section>
    </main>
  `;

  document.getElementById('btn-logout').addEventListener('click', () => {
    cerrarSesionAPI();
    alCerrarSesion();
  });

  // Función interna para refrescar las tablas desde el backend Django
  async function cargarDatos() {
    try {
      const planes = await obtenerPlanes();
      const tbodyPlanes = document.getElementById('tabla-planes');
      const selectPlan = document.getElementById('cli-plan');

      tbodyPlanes.innerHTML = planes
        .map(
          (p) => `
          <tr>
            <td>${p.nombre}</td>
            <td>${p.velocidad_mbps} Mbps</td>
            <td>$${p.precio_mensual}</td>
            ${
              puedeEliminar
                ? `<td><button class="btn-del-plan btn-danger-sm" data-id="${p.id}">Eliminar</button></td>`
                : ''
            }
          </tr>
        `
        )
        .join('');

      if (selectPlan) {
        selectPlan.innerHTML =
          '<option value="">Selecciona un plan...</option>' +
          planes.map((p) => `<option value="${p.id}">${p.nombre} ($${p.precio_mensual})</option>`).join('');
      }

      if (puedeEliminar) {
        document.querySelectorAll('.btn-del-plan').forEach((btn) => {
          btn.addEventListener('click', async () => {
            await eliminarPlan(btn.dataset.id);
            cargarDatos();
          });
        });
      }

      const clientes = await obtenerClientes();
      const tbodyClientes = document.getElementById('tabla-clientes');
      tbodyClientes.innerHTML = clientes
        .map(
          (c) => `
          <tr>
            <td>${c.nombre_completo}</td>
            <td>${c.documento_identidad}</td>
            <td><code>${c.ip_asignada}</code></td>
            <td>${c.plan_nombre}</td>
            <td><span class="status-ok">${c.estado_servicio}</span></td>
          </tr>
        `
        )
        .join('');
    } catch (error) {
      alert('Error sincronizando con Django API: ' + error.message);
    }
  }

  // Registro de nuevo Plan
  const formPlan = document.getElementById('form-plan');
  if (formPlan) {
    formPlan.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await crearPlan({
          nombre: document.getElementById('plan-nombre').value,
          velocidad_mbps: parseInt(document.getElementById('plan-velocidad').value, 10),
          precio_mensual: parseFloat(document.getElementById('plan-precio').value),
          activo: true,
        });
        formPlan.reset();
        cargarDatos();
      } catch (err) {
        alert('Error al crear plan: ' + err.message);
      }
    });
  }

  // Registro de nuevo Cliente
  const formCliente = document.getElementById('form-cliente');
  if (formCliente) {
    formCliente.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await crearCliente({
          nombre_completo: document.getElementById('cli-nombre').value,
          documento_identidad: document.getElementById('cli-doc').value,
          direccion_sector: document.getElementById('cli-sector').value,
          ip_asignada: document.getElementById('cli-ip').value,
          plan: parseInt(document.getElementById('cli-plan').value, 10),
          estado_servicio: 'ACTIVO',
        });
        formCliente.reset();
        cargarDatos();
      } catch (err) {
        alert('Error al registrar cliente: ' + err.message);
      }
    });
  }

  await cargarDatos();
}