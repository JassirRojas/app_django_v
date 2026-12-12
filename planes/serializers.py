from rest_framework import serializers
from .models import Plan


class PlanSerializer(serializers.ModelSerializer):
    """
    Serializador REST para transformar instancias del modelo Plan a formato JSON
    y validar los datos recibidos desde el cliente Vite.js.
    """
    class Meta:
        model = Plan
        fields = ['id', 'nombre', 'velocidad_mbps', 'precio_mensual', 'activo', 'fecha_creacion']
        read_only_fields = ['id', 'fecha_creacion']

    def validate_precio_mensual(self, value):
        # Asegura que ningún plan tenga tarifa negativa o igual a cero
        if value <= 0:
            raise serializers.ValidationError("El precio mensual debe ser mayor a cero.")
        return value