from django.contrib import admin
from django.urls import path, include

admin.site.site_header = "NexoWISP - Panel de Administración"
admin.site.site_title = "Admin NexoWISP"
admin.site.index_title = "Gestión de Red, Roles y Permisos"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('cuentas.urls')),
]
