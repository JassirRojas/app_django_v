# NexoWISP — Sistema de Gestión Operativa y Control de Acceso

Aplicación web desarrollada bajo la **Metodología en V** para el subproyecto **Desarrollo de Aplicaciones I** (Ingeniería en Informática — UNELLEZ).

**Autor:** Jassir Rojas

---

## Arquitectura del Proyecto

El sistema implementa una arquitectura desacoplada Cliente-Servidor contenerizada:

- **Backend (Django 4.1 + Django REST Framework):** API RESTful modular con autenticación por Token (`TokenAuthentication`), control de acceso basado en roles (RBAC) y documentación interactiva OpenAPI 3.0 / Swagger UI (`drf-spectacular`).
- **Frontend (Vite.js):** Interfaz reactiva que consume los endpoints REST de forma asíncrona enviando las cabeceras de autorización y CORS.
- **Infraestructura:** Contenerización mediante Docker y Docker Compose (`Python 3.10-slim`).

### Aplicaciones Modulares (Apps Django)
1. **`cuentas`:** Gestión de autenticación, emisión de tokens (`/api/auth/login/`), consulta de perfil (`/api/auth/perfil/`) y roles (*Administrador, Gestor, Usuario, Visitante*).
2. **`planes`:** Catálogo de planes de internet con operaciones CRUD completas (`/api/planes/`).
3. **`clientes`:** Administración de abonados WISP y asignación de planes (`/api/clientes/`).

---

## Documentación Arquitectónica (Metodología en V)

- **Módulo I (Arquitectura Base y Roles):** [`docs/infografia.pdf`](docs/infografia.pdf)
- **Módulo II (Diseño de Apps como APIs REST, Seguridad y CRUD):** [`docs/infografia_modulo2.pdf`](docs/infografia_modulo2.pdf)

---

## Guía de Despliegue Local

### 1. Levantar el Backend en Docker (Puerto 8000)
```bash
docker-compose up -d --build
docker-compose exec web python manage.py migrate