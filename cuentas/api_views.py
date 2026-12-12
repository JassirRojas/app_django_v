from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status


class CustomLoginAPIView(ObtainAuthToken):
    """
    Vista API para autenticar usuarios mediante credenciales (username y password).
    Retorna un Token único de acceso junto con el perfil y rol del operador WISP.
    """
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        # Valida las credenciales enviadas en formato JSON usando el serializador nativo
        serializer = self.serializer_class(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']

        # Obtiene o genera el token persistente asociado al usuario autenticado
        token, created = Token.objects.get_or_create(user=user)

        # Determina el rol principal del usuario según su superusuario o grupo asignado
        if user.is_superuser:
            rol = 'Administrador'
        elif user.groups.filter(name='Gestor').exists():
            rol = 'Gestor'
        elif user.groups.filter(name='Usuario').exists():
            rol = 'Usuario'
        else:
            rol = 'Visitante'

        return Response({
            'token': token.key,
            'user_id': user.pk,
            'username': user.username,
            'rol': rol
        }, status=status.HTTP_200_OK)


class PerfilUsuarioAPIView(APIView):
    """
    Vista protegida que devuelve los datos de sesión del usuario autenticado
    validando su Token en la cabecera HTTP.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        grupos = list(user.groups.values_list('name', flat=True))
        return Response({
            'username': user.username,
            'email': user.email,
            'es_admin': user.is_superuser,
            'grupos': grupos
        }, status=status.HTTP_200_OK)