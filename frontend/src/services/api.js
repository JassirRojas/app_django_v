/**
 * Servicio centralizado de comunicación HTTP con la API REST de NexoWISP (Django).
 * Gestiona las peticiones fetch, cabeceras JSON y el envío automático del Token de seguridad.
 */

const API_BASE_URL = 'http://localhost:8000/api';

/**
 * Construye las cabeceras HTTP incluyendo el Token de autorización si existe sesión activa.
 */
function obtenerCabeceras() {
  const token = localStorage.getItem('nexowisp_token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Token ${token}`;
  }
  return headers;
}

/**
 * Autentica al usuario contra POST /api/auth/login/ y almacena su token y rol.
 */
export async function iniciarSesionAPI(username, password) {
  const respuesta = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!respuesta.ok) {
    throw new Error('Credenciales inválidas o usuario sin permisos.');
  }

  const datos = await respuesta.json();
  localStorage.setItem('nexowisp_token', datos.token);
  localStorage.setItem('nexowisp_user', datos.username);
  localStorage.setItem('nexowisp_rol', datos.rol);
  return datos;
}

/**
 * Elimina los datos de sesión del almacenamiento local.
 */
export function cerrarSesionAPI() {
  localStorage.removeItem('nexowisp_token');
  localStorage.removeItem('nexowisp_user');
  localStorage.removeItem('nexowisp_rol');
}

/**
 * Obtiene el listado completo de planes de internet desde GET /api/planes/.
 */
export async function obtenerPlanes() {
  const respuesta = await fetch(`${API_BASE_URL}/planes/`, {
    method: 'GET',
    headers: obtenerCabeceras(),
  });
  if (!respuesta.ok) throw new Error('Error al consultar los planes.');
  return await respuesta.json();
}

/**
 * Registra un nuevo plan de internet mediante POST /api/planes/.
 */
export async function crearPlan(datosPlan) {
  const respuesta = await fetch(`${API_BASE_URL}/planes/`, {
    method: 'POST',
    headers: obtenerCabeceras(),
    body: JSON.stringify(datosPlan),
  });
  if (!respuesta.ok) {
    const errorData = await respuesta.json();
    throw new Error(JSON.stringify(errorData));
  }
  return await respuesta.json();
}

/**
 * Elimina un plan existente mediante DELETE /api/planes/{id}/ (solo Administrador).
 */
export async function eliminarPlan(id) {
  const respuesta = await fetch(`${API_BASE_URL}/planes/${id}/`, {
    method: 'DELETE',
    headers: obtenerCabeceras(),
  });
  if (!respuesta.ok) throw new Error('No tienes permisos para eliminar este plan.');
}

/**
 * Obtiene el listado de abonados registrados desde GET /api/clientes/.
 */
export async function obtenerClientes() {
  const respuesta = await fetch(`${API_BASE_URL}/clientes/`, {
    method: 'GET',
    headers: obtenerCabeceras(),
  });
  if (!respuesta.ok) throw new Error('Error al consultar los clientes.');
  return await respuesta.json();
}

/**
 * Registra un nuevo cliente abonado mediante POST /api/clientes/.
 */
export async function crearCliente(datosCliente) {
  const respuesta = await fetch(`${API_BASE_URL}/clientes/`, {
    method: 'POST',
    headers: obtenerCabeceras(),
    body: JSON.stringify(datosCliente),
  });
  if (!respuesta.ok) {
    const errorData = await respuesta.json();
    throw new Error(JSON.stringify(errorData));
  }
  return await respuesta.json();
}