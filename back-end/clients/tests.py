from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient
from .models import Client, Commande, Adresse


class ClientModelTest(TestCase):
    """
    Tests pour le modèle Client.
    """
    def setUp(self):
        """
        Configuration initiale pour les tests.
        """
        self.client_data = {
            'nom': 'Dupont',
            'prenom': 'Jean',
            'email': 'jean.dupont@example.com',
            'telephone': '0123456789',
            'adresse': '123 rue de la Paix',
            'code_postal': '75000',
            'ville': 'Paris',
            'pays': 'France'
        }
        self.client_obj = Client.objects.create(**self.client_data)
    
    def test_client_creation(self):
        """
        Test la création d'un client.
        """
        self.assertEqual(self.client_obj.nom, self.client_data['nom'])
        self.assertEqual(self.client_obj.prenom, self.client_data['prenom'])
        self.assertEqual(self.client_obj.email, self.client_data['email'])
        self.assertTrue(self.client_obj.actif)
    
    def test_client_str(self):
        """
        Test la représentation en chaîne d'un client.
        """
        self.assertEqual(str(self.client_obj), f"{self.client_data['prenom']} {self.client_data['nom']}")


class CommandeModelTest(TestCase):
    """
    Tests pour le modèle Commande.
    """
    def setUp(self):
        """
        Configuration initiale pour les tests.
        """
        self.client_obj = Client.objects.create(
            nom='Dupont',
            prenom='Jean',
            email='jean.dupont@example.com'
        )
        self.commande_data = {
            'client': self.client_obj,
            'numero_commande': 'CMD-001',
            'montant_total': 99.99,
            'statut': 'en_attente'
        }
        self.commande_obj = Commande.objects.create(**self.commande_data)
    
    def test_commande_creation(self):
        """
        Test la création d'une commande.
        """
        self.assertEqual(self.commande_obj.client, self.client_obj)
        self.assertEqual(self.commande_obj.numero_commande, self.commande_data['numero_commande'])
        self.assertEqual(self.commande_obj.montant_total, self.commande_data['montant_total'])
        self.assertEqual(self.commande_obj.statut, self.commande_data['statut'])
    
    def test_commande_str(self):
        """
        Test la représentation en chaîne d'une commande.
        """
        self.assertEqual(str(self.commande_obj), f"Commande {self.commande_data['numero_commande']} - {self.client_obj}")


class AdresseModelTest(TestCase):
    """
    Tests pour le modèle Adresse.
    """
    def setUp(self):
        """
        Configuration initiale pour les tests.
        """
        self.client_obj = Client.objects.create(
            nom='Dupont',
            prenom='Jean',
            email='jean.dupont@example.com'
        )
        self.adresse_data = {
            'client': self.client_obj,
            'type_adresse': 'facturation',
            'adresse': '123 rue de la Paix',
            'code_postal': '75000',
            'ville': 'Paris',
            'pays': 'France',
            'adresse_par_defaut': True
        }
        self.adresse_obj = Adresse.objects.create(**self.adresse_data)
    
    def test_adresse_creation(self):
        """
        Test la création d'une adresse.
        """
        self.assertEqual(self.adresse_obj.client, self.client_obj)
        self.assertEqual(self.adresse_obj.type_adresse, self.adresse_data['type_adresse'])
        self.assertEqual(self.adresse_obj.adresse, self.adresse_data['adresse'])
        self.assertTrue(self.adresse_obj.adresse_par_defaut)
    
    def test_adresse_str(self):
        """
        Test la représentation en chaîne d'une adresse.
        """
        self.assertEqual(str(self.adresse_obj), f"{self.adresse_data['type_adresse']} - {self.client_obj}")


class ClientAPITest(TestCase):
    """
    Tests pour l'API Client.
    """
    def setUp(self):
        """
        Configuration initiale pour les tests.
        """
        self.client = APIClient()
        self.client_data = {
            'nom': 'Dupont',
            'prenom': 'Jean',
            'email': 'jean.dupont@example.com',
            'telephone': '0123456789'
        }
        self.client_obj = Client.objects.create(**self.client_data)
        self.client_url = reverse('client-list')
    
    def test_get_clients(self):
        """
        Test la récupération de la liste des clients.
        """
        response = self.client.get(self.client_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_create_client(self):
        """
        Test la création d'un client via l'API.
        """
        new_client_data = {
            'nom': 'Martin',
            'prenom': 'Sophie',
            'email': 'sophie.martin@example.com',
            'telephone': '0987654321'
        }
        response = self.client.post(self.client_url, new_client_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Client.objects.count(), 2)
        
    def test_get_client_detail(self):
        """
        Test la récupération des détails d'un client.
        """
        detail_url = reverse('client-detail', kwargs={'pk': self.client_obj.pk})
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], self.client_data['email'])
