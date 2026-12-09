/* =====================================================
   confirmation.js - page de confirmation
   affiche le numero de commande et le prix total
   a partir de la reponse renvoyée par le serveur
   ===================================================== */

const zoneConfirmation = document.getElementById("confirmation");


// regroupe les produits identiques renvoyés par le serveur
// (le serveur renvoie un ours par id envoyé, donc 3 fois le meme si quantité 3)
function regrouperProduits(products) {
    let groupes = [];
    products.forEach(function (produit) {
        let existe = groupes.find(function (g) {
            return g._id === produit._id;
        });
        if (existe) {
            existe.quantite++;
        } else {
            groupes.push({
                _id: produit._id,
                name: produit.name,
                price: produit.price,
                imageUrl: produit.imageUrl,
                quantite: 1
            });
        }
    });
    return groupes;
}


function afficherConfirmation() {
    const commande = JSON.parse(localStorage.getItem("commandeOrinoco"));
    const params = new URLSearchParams(window.location.search);

    // si on arrive sur la page sans avoir commandé
    if (!commande || commande.orderId !== params.get("orderId")) {
        afficherErreur(zoneConfirmation, "Aucune commande trouvée. <a href=\"index.html\">Retour à l'accueil</a>");
        return;
    }

    // le total est calculé avec les prix renvoyés par le serveur
    let total = 0;
    commande.products.forEach(function (produit) {
        total += produit.price;
    });

    let html =
        '<h1>Votre commande à été enregistrée</h1>' +
        '<p>Merci ' + commande.contact.firstName + ' pour votre commande !</p>' +
        '<p>Commande n° <strong>' + commande.orderId + '</strong></p>' +
        '<div class="recap">';

    regrouperProduits(commande.products).forEach(function (produit) {
        html +=
            '<div class="recap-produit">' +
                '<img src="' + produit.imageUrl + '" alt="' + produit.name + '">' +
                '<p>' + produit.name + '<br>' + formatPrix(produit.price) + '<br>Quantité : ' + produit.quantite + '</p>' +
            '</div>';
    });

    html +=
        '</div>' +
        '<p class="total">Total : ' + formatPrix(total) + '</p>' +
        '<a class="bouton" href="index.html">Retour à l\'accueil</a>';

    zoneConfirmation.innerHTML = html;
}

afficherConfirmation();
