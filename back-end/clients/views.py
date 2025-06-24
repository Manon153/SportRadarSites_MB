from django.shortcuts import render
from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Client, Commande, Adresse
from .serializers import ClientSerializer, ClientDetailSerializer, CommandeSerializer, AdresseSerializer


class ClientViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les clients.
    
    Permet de lister, créer, récupérer, mettre à jour et supprimer des clients.
    """
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['nom', 'prenom', 'email', 'telephone']
    ordering_fields = ['nom', 'prenom', 'date_creation']
    
    def get_serializer_class(self):
        """
        Utilise un serializer différent pour les détails d'un client.
        """
        if self.action == 'retrieve':
            return ClientDetailSerializer
        return ClientSerializer
    
    @action(detail=True, methods=['get'])
    def commandes(self, request, pk=None):
        """
        Récupère toutes les commandes d'un client spécifique.
        """
        client = self.get_object()
        commandes = client.commandes.all()
        serializer = CommandeSerializer(commandes, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['get'])
    def adresses(self, request, pk=None):
        """
        Récupère toutes les adresses d'un client spécifique.
        """
        client = self.get_object()
        adresses = client.adresses.all()
        serializer = AdresseSerializer(adresses, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def desactiver(self, request, pk=None):
        """
        Désactive un compte client.
        """
        client = self.get_object()
        client.actif = False
        client.save()
        return Response({'status': 'client désactivé'})
    
    @action(detail=True, methods=['post'])
    def activer(self, request, pk=None):
        """
        Active un compte client.
        """
        client = self.get_object()
        client.actif = True
        client.save()
        return Response({'status': 'client activé'})


class CommandeViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les commandes.
    
    Permet de lister, créer, récupérer, mettre à jour et supprimer des commandes.
    """
    queryset = Commande.objects.all()
    serializer_class = CommandeSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['numero_commande', 'client__nom', 'client__prenom']
    ordering_fields = ['date_commande', 'montant_total', 'statut']
    
    @action(detail=True, methods=['post'])
    def changer_statut(self, request, pk=None):
        """
        Change le statut d'une commande.
        """
        commande = self.get_object()
        statut = request.data.get('statut')
        
        if statut not in [choice[0] for choice in Commande.STATUT_CHOICES]:
            return Response(
                {'error': 'Statut invalide'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
            
        commande.statut = statut
        commande.save()
        return Response({'status': f'Statut changé à {statut}'})


class AdresseViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les adresses.
    
    Permet de lister, créer, récupérer, mettre à jour et supprimer des adresses.
    """
    queryset = Adresse.objects.all()
    serializer_class = AdresseSerializer
    
    @action(detail=True, methods=['post'])
    def definir_par_defaut(self, request, pk=None):
        """
        Définit une adresse comme adresse par défaut pour un type donné.
        """
        adresse = self.get_object()
        client = adresse.client
        type_adresse = adresse.type_adresse
        
        # Réinitialiser toutes les adresses du même type pour ce client
        Adresse.objects.filter(
            client=client, 
            type_adresse=type_adresse
        ).update(adresse_par_defaut=False)
        
        # Définir cette adresse comme par défaut
        adresse.adresse_par_defaut = True
        adresse.save()
        
        return Response({'status': 'adresse définie comme par défaut'})
