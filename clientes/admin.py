from django.contrib import admin
from .models import Cliente


@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    """Configuración del modelo Cliente dentro del panel administrativo de Django."""
    list_display = ('nombre_completo', 'documento_identidad', 'ip_asignada', 'plan', 'estado_servicio')
    list_filter = ('estado_servicio', 'plan')
    search_fields = ('nombre_completo', 'documento_identidad', 'ip_asignada')