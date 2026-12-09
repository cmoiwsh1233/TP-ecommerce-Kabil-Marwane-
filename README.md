# TP Orinoco - site e-commerce (ours en peluche)

## Lancer le projet

1. Lancer le back-end :
```
cd backend
npm install
node server
```
Le serveur tourne sur http://localhost:3000

2. Ouvrir `frontend/index.html` dans le navigateur (ou avec Live Server sur VS Code).

## Pages
- `index.html` : liste de tout les ours (GET /api/teddies)
- `produit.html?id=...` : detail d'un ours + choix de la couleur (GET /api/teddies/:id)
- `panier.html` : recap du panier, total et formulaire de commande (POST /api/teddies/order)
- `confirmation.html` : numero de commande et prix total

## Organisation du js
- `api.js` : les appels a l'api avec fetch (promesses)
- `fonctions.js` : fonctions globales (panier dans le localStorage, prix...)
- `validation.js` : verification des données avant l'envoi
- un fichier js par page

Le plan de tests unitaires est dans `plan_de_tests.md`.
