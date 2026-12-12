from django.contrib import admin
from .models import Plan


@admin.register(Plan)
class PlanAdmin(admin.ModelAdmin):
    """Configuración del modelo Plan dentro del panel administrativo de Django."""
    list_display = ('nombre', 'velocidad_mbps', 'precio_mensual', 'activo')
    list_filter = ('activo',)
    search_fields = ('nombre',)