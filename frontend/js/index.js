/* =====================================================
   index.js - page d'accueil
   affiche la liste de tous les ours
   ===================================================== */

const listeProduits = document.getElementById("liste-produits");


// cree la "carte" html d'un produit
function creerCarteProduit(produit) {
    const lien = document.createElement("a");
    lien.className = "carte";
    // on passe l'id du produit dans l'url pour la page produit
    lien.href = "produit.html?id=" + produit._id;

    lien.innerHTML =
        '<img src="' + produit.imageUrl + '" alt="' + produit.name + '">' +
        '<h2>' + produit.name + '</h2>' +
        '<p class="prix">' + formatPrix(produit.price) + '</p>';

    return lien;
}


// fonction qui permet d'afficher tout les produits
function afficherProduits() {
    getProduits()
        .then(function (produits) {
            listeProduits.innerHTML = "";

            if (produits.length === 0) {
                listeProduits.innerHTML = "<p>Aucun produit pour le moment.</p>";
                return;
            }

            for (let produit of produits) {
                listeProduits.appendChild(creerCarteProduit(produit));
            }
        })
        .catch(function (erreur) {
            console.error(erreur);
            afficherErreur(listeProduits, "Impossible de charger les produits, verifiez que le serveur est bien lancé.");
        });
}

afficherProduits();
