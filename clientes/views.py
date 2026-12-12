from rest_framework import viewsets
from .models import Cliente
from .serializers import ClienteSerializer
from planes.permissions import PermisoPorRolWISP


class ClienteViewSet(viewsets.ModelViewSet):
    """
    ViewSet RESTful para administrar el ciclo de vida de los abonados WISP.
    Aplica la política de seguridad RBAC definida en PermisoPorRolWISP.
    """
    queryset = Cliente.objects.select_related('plan').all()
    serializer_class = ClienteSerializer
    permission_classes = [PermisoPorRolWISP]