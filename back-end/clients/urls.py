from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ClientViewSet, CommandeViewSet, AdresseViewSet

# Création du routeur
router = DefaultRouter()
router.register(r'clients', ClientViewSet)
router.register(r'commandes', CommandeViewSet)
router.register(r'adresses', AdresseViewSet)

urlpatterns = [
    path('', include(router.urls)),
] 