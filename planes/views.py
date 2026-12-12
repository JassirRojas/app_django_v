from rest_framework import viewsets
from .models import Plan
from .serializers import PlanSerializer
from .permissions import PermisoPorRolWISP


class PlanViewSet(viewsets.ModelViewSet):
    """
    ViewSet RESTful que provee operaciones CRUD completas (Listar, Crear,
    Ver Detalle, Actualizar y Eliminar) sobre los planes de NexoWISP.
    """
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
    permission_classes = [PermisoPorRolWISP]