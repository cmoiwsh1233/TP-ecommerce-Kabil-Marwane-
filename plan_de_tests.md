# Plan de tests unitaires - Orinoco (front-end)

Objectif : couvrir au moins 80% du code front-end.
Outil envisagé : Jest (avec jsdom pour simuler le DOM et le localStorage, et un mock de `fetch`).

## 1. api.js

| Fonction | Cas testés |
|---|---|
| getProduits() | - l'api renvoie un tableau -> la promesse renvoie le tableau<br>- l'api renvoie une erreur 500 -> la promesse est rejetée |
| getProduit(id) | - id valide -> renvoie le bon produit<br>- id inconnu (404) -> promesse rejetée |
| envoyerCommande(contact, products) | - verifie que fetch est appelé en POST sur /order avec le bon JSON<br>- reponse 201 -> renvoie l'objet avec orderId<br>- reponse 400 -> erreur |

## 2. fonctions.js

| Fonction | Cas testés |
|---|---|
| formatPrix() | 2900 -> "29,00 €", 0 -> "0,00 €" |
| getPanier() | localStorage vide -> [] ; json cassé -> [] ; panier existant -> tableau |
| ajouterAuPanier() | ajout d'un nouveau produit ; meme produit + meme couleur -> quantité additionée ; meme produit couleur differente -> 2 lignes |
| supprimerDuPanier() | supprime la bonne ligne |
| viderPanier() | le panier est vide apres |
| calculerTotal() | panier vide -> 0 ; 2 articles avec quantités -> bon total |
| compterArticles() | additionne bien les quantités |

## 3. validation.js

| Fonction | Cas testés |
|---|---|
| estUneStringRemplie() | "abc" -> true ; "" / "   " / 12 / null -> false |
| verifierChamp() | nom avec chiffres -> erreur ; email sans @ -> erreur ; adresse trop courte -> erreur ; valeurs correctes -> "" |
| verifierContact() | contact complet -> {} ; champ manquant -> erreur sur ce champ ; contact null -> erreur |
| verifierProduits() | tableau d'id valides -> true ; tableau vide / pas un tableau / un nombre dedans / id mal formé -> false |

## 4. Pages (index.js, produit.js, panier.js, confirmation.js)

Tests avec jsdom + fetch mocké :
- index : les cartes sont crées (1 par produit), message d'erreur si l'api ne repond pas
- produit : getIdDansUrl() renvoie l'id ; le menu deroulant contient toutes les couleurs ; clic sur "ajouter" ajoute au panier ; quantité invalide -> message d'erreur
- panier : construireTableauProduits() (quantité 3 -> 3 fois l'id) ; construireContact() ; formulaire invalide -> pas d'appel a fetch ; formulaire valide -> fetch appelé puis redirection
- confirmation : regrouperProduits() regroupe les doublons ; le total est bien calculé avec la reponse du serveur ; pas de commande -> message d'erreur

Avec ces tests toutes les fonctions sont appelées au moins une fois et la plupart des if/else sont couvert, ce qui devrait depasser les 80%.
