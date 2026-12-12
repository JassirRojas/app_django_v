from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from planes.views import PlanViewSet
from clientes.views import ClienteViewSet

# Personalización de identidad del panel administrativo NexoWISP
admin.site.site_header = "Administración de NexoWISP"
admin.site.site_title = "Portal Admin NexoWISP"
admin.site.index_title = "Gestión Central de Usuarios, Roles y Servicios WISP"

# Enrutador automático REST que genera las rutas CRUD (/api/planes/ y /api/clientes/)
router = DefaultRouter()
router.register(r'planes', PlanViewSet, basename='plan')
router.register(r'clientes', ClienteViewSet, basename='cliente')

urlpatterns = [
    # Panel administrativo nativo de Django
    path('admin/', admin.site.urls),

    # Rutas principales de autenticación y vistas de cuentas
    path('', include('cuentas.urls')),

    # Endpoints REST generados por DefaultRouter
    path('api/', include(router.urls)),

    # Endpoints de documentación automática OpenAPI 3.0 y Swagger UI
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]