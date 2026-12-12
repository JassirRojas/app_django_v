from rest_framework import serializers
from .models import Cliente


class ClienteSerializer(serializers.ModelSerializer):
    """
    Serializador REST para el modelo Cliente.
    Incluye el campo de solo lectura 'plan_nombre' para facilitar su lectura en el frontend.
    """
    plan_nombre = serializers.ReadOnlyField(source='plan.nombre')

    class Meta:
        model = Cliente
        fields = [
            'id', 'nombre_completo', 'documento_identidad',
            'direccion_sector', 'ip_asignada', 'plan',
            'plan_nombre', 'estado_servicio', 'fecha_registro'
        ]
        read_only_fields = ['id', 'fecha_registro']