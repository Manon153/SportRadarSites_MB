from django.contrib import admin
from .models import Client, Commande, Adresse


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour le modèle Client.
    """
    list_display = ('nom', 'prenom', 'email', 'telephone', 'ville', 'pays', 'date_creation', 'actif')
    list_filter = ('actif', 'date_creation', 'pays', 'ville')
    search_fields = ('nom', 'prenom', 'email', 'telephone')
    date_hierarchy = 'date_creation'
    ordering = ('-date_creation',)
    fieldsets = (
        ('Informations personnelles', {
            'fields': ('nom', 'prenom', 'email', 'telephone')
        }),
        ('Adresse principale', {
            'fields': ('adresse', 'code_postal', 'ville', 'pays')
        }),
        ('Statut', {
            'fields': ('actif',)
        }),
    )


@admin.register(Commande)
class CommandeAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour le modèle Commande.
    """
    list_display = ('numero_commande', 'client', 'date_commande', 'montant_total', 'statut')
    list_filter = ('statut', 'date_commande')
    search_fields = ('numero_commande', 'client__nom', 'client__prenom')
    date_hierarchy = 'date_commande'
    ordering = ('-date_commande',)


@admin.register(Adresse)
class AdresseAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour le modèle Adresse.
    """
    list_display = ('client', 'type_adresse', 'ville', 'pays', 'adresse_par_defaut')
    list_filter = ('type_adresse', 'adresse_par_defaut', 'pays')
    search_fields = ('client__nom', 'client__prenom', 'ville', 'pays')
    ordering = ('client', 'type_adresse')
