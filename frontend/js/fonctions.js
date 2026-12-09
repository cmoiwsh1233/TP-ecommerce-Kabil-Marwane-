/* =====================================================
   fonctions.js
   Fonctions globales utilisées sur toutes les pages
   (gestion du panier dans le localStorage, prix, etc)
   ===================================================== */

// nom de la clé dans le localStorage
const CLE_PANIER = "panierOrinoco";


// transforme un prix en centimes (ex: 2900) en texte "29,00 €"
// l'api donne les prix en centimes
function formatPrix(prix) {
    return (prix / 100).toFixed(2).replace(".", ",") + " €";
}


// recupere le panier dans le localStorage
// si il n'y a rien on renvoie un tableau vide
function getPanier() {
    const panier = localStorage.getItem(CLE_PANIER);
    if (panier === null) {
        return [];
    }
    try {
        return JSON.parse(panier);
    } catch (e) {
        // si le json est cassé on repart de zero
        return [];
    }
}


// enregistre le panier dans le localStorage
function sauvegarderPanier(panier) {
    localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
    afficherNombreArticles();
}


// ajoute un produit au panier
// si le meme produit avec la meme couleur est deja dedans on augmente juste la quantité
function ajouterAuPanier(produit, couleur, quantite) {
    let panier = getPanier();

    let dejaDansLePanier = panier.find(function (article) {
        return article.id === produit._id && article.couleur === couleur;
    });

    if (dejaDansLePanier) {
        dejaDansLePanier.quantite = dejaDansLePanier.quantite + quantite;
    } else {
        panier.push({
            id: produit._id,
            name: produit.name,
            price: produit.price,
            imageUrl: produit.imageUrl,
            couleur: couleur,
            quantite: quantite
        });
    }

    sauvegarderPanier(panier);
}


// supprime une ligne du panier (grace a sa position dans le tableau)
function supprimerDuPanier(index) {
    let panier = getPanier();
    panier.splice(index, 1);
    sauvegarderPanier(panier);
}


// vide completement le panier (apres la commande par exemple)
function viderPanier() {
    localStorage.removeItem(CLE_PANIER);
    afficherNombreArticles();
}


// calcule le prix total du panier (prix x quantité pour chaque article)
function calculerTotal(panier) {
    let total = 0;
    for (let article of panier) {
        total += article.price * article.quantite;
    }
    return total;
}


// compte le nombre d'articles (avec les quantités)
function compterArticles(panier) {
    let nb = 0;
    panier.forEach(function (article) {
        nb += article.quantite;
    });
    return nb;
}


// affiche le nombre d'article a coté du lien "Panier" dans le menu
function afficherNombreArticles() {
    const span = document.getElementById("nb-panier");
    if (span) {
        span.textContent = compterArticles(getPanier());
    }
}


// affiche un message d'erreur dans un element de la page
function afficherErreur(element, message) {
    element.innerHTML = '<p class="erreur">' + message + "</p>";
}


// on met a jour le compteur du panier des que la page est chargée
document.addEventListener("DOMContentLoaded", afficherNombreArticles);
