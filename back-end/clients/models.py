from django.db import models
from django.contrib.auth.models import User


class Client(models.Model):
    """
    Modèle représentant un client.
    
    Attributes:
        nom (str): Nom du client
        prenom (str): Prénom du client
        email (str): Email du client
        telephone (str): Numéro de téléphone du client
        adresse (str): Adresse du client
        code_postal (str): Code postal du client
        ville (str): Ville du client
        pays (str): Pays du client
        date_creation (datetime): Date de création du compte client
        actif (bool): État du compte client (actif ou inactif)
    """
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    telephone = models.CharField(max_length=20, blank=True, null=True)
    adresse = models.TextField(blank=True, null=True)
    code_postal = models.CharField(max_length=10, blank=True, null=True)
    ville = models.CharField(max_length=100, blank=True, null=True)
    pays = models.CharField(max_length=100, blank=True, null=True)
    date_creation = models.DateTimeField(auto_now_add=True)
    actif = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.prenom} {self.nom}"
    
    class Meta:
        verbose_name = "Client"
        verbose_name_plural = "Clients"
        ordering = ['-date_creation']


class Commande(models.Model):
    """
    Modèle représentant une commande d'un client.
    
    Attributes:
        client (Client): Client associé à la commande
        numero_commande (str): Numéro unique de la commande
        date_commande (datetime): Date de la commande
        montant_total (float): Montant total de la commande
        statut (str): Statut de la commande (en attente, validée, expédiée, livrée, annulée)
    """
    STATUT_CHOICES = [
        ('en_attente', 'En attente'),
        ('validee', 'Validée'),
        ('expediee', 'Expédiée'),
        ('livree', 'Livrée'),
        ('annulee', 'Annulée'),
    ]
    
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='commandes')
    numero_commande = models.CharField(max_length=50, unique=True)
    date_commande = models.DateTimeField(auto_now_add=True)
    montant_total = models.DecimalField(max_digits=10, decimal_places=2)
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES, default='en_attente')
    
    def __str__(self):
        return f"Commande {self.numero_commande} - {self.client}"
    
    class Meta:
        verbose_name = "Commande"
        verbose_name_plural = "Commandes"
        ordering = ['-date_commande']


class Adresse(models.Model):
    """
    Modèle représentant une adresse associée à un client.
    
    Attributes:
        client (Client): Client associé à l'adresse
        type_adresse (str): Type d'adresse (facturation ou livraison)
        adresse (str): Ligne d'adresse
        complement_adresse (str): Complément d'adresse
        code_postal (str): Code postal
        ville (str): Ville
        pays (str): Pays
        adresse_par_defaut (bool): Indique si c'est l'adresse par défaut
    """
    TYPE_CHOICES = [
        ('facturation', 'Facturation'),
        ('livraison', 'Livraison'),
    ]
    
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='adresses')
    type_adresse = models.CharField(max_length=20, choices=TYPE_CHOICES)
    adresse = models.TextField()
    complement_adresse = models.TextField(blank=True, null=True)
    code_postal = models.CharField(max_length=10)
    ville = models.CharField(max_length=100)
    pays = models.CharField(max_length=100)
    adresse_par_defaut = models.BooleanField(default=False)
    
    def __str__(self):
        return f"{self.type_adresse} - {self.client}"
    
    class Meta:
        verbose_name = "Adresse"
        verbose_name_plural = "Adresses"
