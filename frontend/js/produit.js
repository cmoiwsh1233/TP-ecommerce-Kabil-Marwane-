/* =====================================================
   produit.js - page produit
   affiche l'ours choisi + menu deroulant des couleurs
   ===================================================== */

const zoneProduit = document.getElementById("produit");

// on recupere l'id qui est dans l'url (produit.html?id=xxxx)
function getIdDansUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}


// remplis le menu deroulant avec les couleurs du produit
// (la personnalisation n'est pas envoyée au serveur, c'est demandé comme ca dans le MVP)
function remplirCouleurs(couleurs) {
    const select = document.getElementById("couleur");
    for (let couleur of couleurs) {
        const option = document.createElement("option");
        option.value = couleur;
        option.textContent = couleur;
        select.appendChild(option);
    }
}


// affiche toutes les infos du produit dans la page
function afficherProduit(produit) {
    document.title = produit.name + " - Orinoco";

    zoneProduit.innerHTML =
        '<h1>' + produit.name + '</h1>' +
        '<div class="produit-detail">' +
            '<img src="' + produit.imageUrl + '" alt="' + produit.name + '">' +
            '<div class="produit-infos">' +
                '<h2>Description</h2>' +
                '<p>' + produit.description + '</p>' +
                '<p>' +
                    '<label for="couleur">Choisir la couleur : </label>' +
                    '<select id="couleur"></select> ' +
                    '<label for="quantite">Quantité : </label>' +
                    '<input type="number" id="quantite" value="1" min="1" max="10">' +
                '</p>' +
                '<p>Prix : <strong>' + formatPrix(produit.price) + '</strong></p>' +
                '<button id="ajouter" class="bouton">Ajouter au panier</button>' +
                '<p id="message-ajout"></p>' +
            '</div>' +
        '</div>';

    remplirCouleurs(produit.colors);

    // clic sur "ajouter au panier"
    document.getElementById("ajouter").addEventListener("click", function () {
        const couleur = document.getElementById("couleur").value;
        const quantite = parseInt(document.getElementById("quantite").value);
        const message = document.getElementById("message-ajout");

        // on verifie que la quantité est correcte
        if (isNaN(quantite) || quantite < 1 || quantite > 10) {
            message.className = "erreur";
            message.textContent = "Veuillez choisir une quantité entre 1 et 10.";
            return;
        }

        ajouterAuPanier(produit, couleur, quantite);
        message.className = "succes";
        message.innerHTML = quantite + " x " + produit.name + " (" + couleur + ") ajouté au panier ! <a href=\"panier.html\">Voir le panier</a>";
    });
}


// au chargement de la page
const idProduit = getIdDansUrl();

if (!idProduit) {
    afficherErreur(zoneProduit, "Aucun produit selectionné. <a href=\"index.html\">Retour à l'accueil</a>");
} else {
    getProduit(idProduit)
        .then(afficherProduit)
        .catch(function (erreur) {
            console.error(erreur);
            afficherErreur(zoneProduit, "Ce produit n'existe pas ou le serveur ne répond pas.");
        });
}
