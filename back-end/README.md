# Gestionnaire de Comptes Clients API

API RESTful pour la gestion des comptes clients, commandes et adresses.

## Technologies utilisées

- Django 5.0+
- Django REST Framework
- drf-yasg (Documentation Swagger/OpenAPI)
- SQLite (base de données par défaut)

## Installation

1. Cloner le dépôt
2. Installer les dépendances:

```bash
pip install -r requirements.txt
```

3. Appliquer les migrations:

```bash
python manage.py migrate
```

4. Créer un superutilisateur:

```bash
python manage.py createsuperuser
```

5. Lancer le serveur de développement:

```bash
python manage.py runserver
```

## Structure de l'API

### Clients

- `GET /api/clients/` - Liste tous les clients
- `POST /api/clients/` - Crée un nouveau client
- `GET /api/clients/{id}/` - Récupère les détails d'un client
- `PUT /api/clients/{id}/` - Met à jour un client
- `DELETE /api/clients/{id}/` - Supprime un client
- `GET /api/clients/{id}/commandes/` - Liste toutes les commandes d'un client
- `GET /api/clients/{id}/adresses/` - Liste toutes les adresses d'un client
- `POST /api/clients/{id}/activer/` - Active un compte client
- `POST /api/clients/{id}/desactiver/` - Désactive un compte client

### Commandes

- `GET /api/commandes/` - Liste toutes les commandes
- `POST /api/commandes/` - Crée une nouvelle commande
- `GET /api/commandes/{id}/` - Récupère les détails d'une commande
- `PUT /api/commandes/{id}/` - Met à jour une commande
- `DELETE /api/commandes/{id}/` - Supprime une commande
- `POST /api/commandes/{id}/changer_statut/` - Change le statut d'une commande

### Adresses

- `GET /api/adresses/` - Liste toutes les adresses
- `POST /api/adresses/` - Crée une nouvelle adresse
- `GET /api/adresses/{id}/` - Récupère les détails d'une adresse
- `PUT /api/adresses/{id}/` - Met à jour une adresse
- `DELETE /api/adresses/{id}/` - Supprime une adresse
- `POST /api/adresses/{id}/definir_par_defaut/` - Définit une adresse comme adresse par défaut

## Documentation

La documentation de l'API est disponible aux URLs suivantes:

- Swagger UI: `/swagger/`
- ReDoc: `/redoc/`

## Tests

Pour exécuter les tests:

```bash
python manage.py test
``` 