from django.db import models
from planes.models import Plan


class Cliente(models.Model):
    """
    Modelo que representa un abonado registrado en la red NexoWISP.
    Mantiene una relación de clave foránea con el Plan de internet contratado.
    """
    ESTADOS_SERVICIO = [
        ('ACTIVO', 'Activo en Red'),
        ('SUSPENDIDO', 'Suspendido por Mora'),
        ('CORTE', 'En Corte Técnico'),
    ]

    nombre_completo = models.CharField(max_length=150, help_text="Nombre y apellido del titular")
    documento_identidad = models.CharField(max_length=25, unique=True, help_text="Cédula o RIF del abonado")
    direccion_sector = models.CharField(max_length=200, help_text="Sector o nodo de cobertura WISP")
    ip_asignada = models.GenericIPAddressField(protocol='IPv4', unique=True, help_text="Dirección IPv4 estática en la red")
    plan = models.ForeignKey(Plan, on_delete=models.PROTECT, related_name='clientes', help_text="Plan de internet asignado")
    estado_servicio = models.CharField(max_length=15, choices=ESTADOS_SERVICIO, default='ACTIVO')
    fecha_registro = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Cliente Abonado"
        verbose_name_plural = "Clientes Abonados"
        ordering = ['-fecha_registro']

    def __str__(self):
        return f"{self.nombre_completo} - {self.ip_asignada}"