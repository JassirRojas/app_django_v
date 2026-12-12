from rest_framework import permissions


class PermisoPorRolWISP(permissions.BasePermission):
    """
    Clase de permisos personalizados basada en los roles de NexoWISP:
    - Administrador (superuser): Acceso total (GET, POST, PUT, PATCH, DELETE).
    - Gestor: Puede consultar, crear y editar registros (GET, POST, PUT, PATCH), pero no eliminar.
    - Usuario: Acceso únicamente de lectura (GET, HEAD, OPTIONS).
    - Visitante o no autenticado: Acceso denegado.
    """
    def has_permission(self, request, view):
        # Exige que el usuario esté autenticado mediante Token o Sesión
        if not request.user or not request.user.is_authenticated:
            return False

        # El Administrador tiene control absoluto sobre cualquier método HTTP
        if request.user.is_superuser:
            return True

        # El grupo Gestor puede leer y modificar registros, pero no borrar (DELETE)
        if request.user.groups.filter(name='Gestor').exists():
            return request.method in ['GET', 'HEAD', 'OPTIONS', 'POST', 'PUT', 'PATCH']

        # El grupo Usuario solo tiene permisos de consulta (métodos seguros)
        if request.user.groups.filter(name='Usuario').exists():
            return request.method in permissions.SAFE_METHODS

        return False