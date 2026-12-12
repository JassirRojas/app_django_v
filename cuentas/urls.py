from django.urls import path
from django.contrib.auth import views as auth_views
from . import views
from .api_views import CustomLoginAPIView, PerfilUsuarioAPIView

# Definición de rutas web (Módulo I) y endpoints REST (Módulo II) para cuentas
urlpatterns = [
    # --- Rutas Web Tradicionales (Módulo I) ---
    path('', auth_views.LoginView.as_view(template_name='login.html'), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('dashboard/', views.dashboard, name='dashboard'),

    # --- Endpoints API REST (Módulo II) ---
    path('api/auth/login/', CustomLoginAPIView.as_view(), name='api_login'),
    path('api/auth/perfil/', PerfilUsuarioAPIView.as_view(), name='api_perfil'),
]