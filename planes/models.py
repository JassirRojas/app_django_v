from django.db import models


class Plan(models.Model):
    """
    Modelo que representa un plan de servicio de internet ofrecido por NexoWISP.
    Almacena velocidad de descarga/subida, tarifa mensual y disponibilidad.
    """
    nombre = models.CharField(max_length=100, unique=True, help_text="Nombre comercial del plan (Ej: Fibra Hogar 100M)")
    velocidad_mbps = models.PositiveIntegerField(help_text="Velocidad simétrica en Megabits por segundo")
    precio_mensual = models.DecimalField(max_digits=8, decimal_places=2, help_text="Tarifa mensual en USD")
    activo = models.BooleanField(default=True, help_text="Indica si el plan está disponible para contratación")
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Plan de Internet"
        verbose_name_plural = "Planes de Internet"
        ordering = ['precio_mensual']

    def __str__(self):
        return f"{self.nombre} ({self.velocidad_mbps} Mbps - ${self.precio_mensual})"