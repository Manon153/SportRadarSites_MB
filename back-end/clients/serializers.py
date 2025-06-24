from rest_framework import serializers
from .models import Client, Commande, Adresse


class AdresseSerializer(serializers.ModelSerializer):
    """
    Serializer pour le modèle Adresse.
    """
    class Meta:
        model = Adresse
        fields = '__all__'


class CommandeSerializer(serializers.ModelSerializer):
    """
    Serializer pour le modèle Commande.
    """
    class Meta:
        model = Commande
        fields = '__all__'


class ClientSerializer(serializers.ModelSerializer):
    """
    Serializer pour le modèle Client.
    """
    class Meta:
        model = Client
        fields = '__all__'


class ClientDetailSerializer(serializers.ModelSerializer):
    """
    Serializer détaillé pour le modèle Client incluant les adresses et commandes.
    """
    adresses = AdresseSerializer(many=True, read_only=True)
    commandes = CommandeSerializer(many=True, read_only=True)
    
    class Meta:
        model = Client
        fields = '__all__' 