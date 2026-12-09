/* =====================================================
   panier.js - page panier
   recap des produits, total, et formulaire de commande
   ===================================================== */

const zonePanier = document.getElementById("contenu-panier");
const zoneTotal = document.getElementById("total");
const formulaire = document.getElementById("formulaire");
const messageFormulaire = document.getElementById("message-formulaire");


// affiche tout les articles du panier
function afficherPanier() {
    const panier = getPanier();
    zonePanier.innerHTML = "";

    // panier vide -> on cache le formulaire
    if (panier.length === 0) {
        zonePanier.innerHTML = '<p>Votre panier est vide. <a href="index.html">Voir nos ours</a></p>';
        zoneTotal.textContent = "";
        document.getElementById("bloc-commande").style.display = "none";
        return;
    }

    panier.forEach(function (article, index) {
        const ligne = document.createElement("div");
        ligne.className = "ligne-panier";
        ligne.innerHTML =
            '<img src="' + article.imageUrl + '" alt="' + article.name + '">' +
            '<div>' +
                '<h2>' + article.name + '</h2>' +
                '<p>Couleur : ' + article.couleur + '</p>' +
                '<p class="prix">' + formatPrix(article.price) + '</p>' +
                '<p>Quantité : ' + article.quantite + '</p>' +
                '<p>Sous-total : ' + formatPrix(article.price * article.quantite) + '</p>' +
                '<button class="bouton bouton-petit" data-index="' + index + '">Supprimer</button>' +
            '</div>';
        zonePanier.appendChild(ligne);
    });

    // boutons supprimer
    const boutons = zonePanier.querySelectorAll("button[data-index]");
    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            supprimerDuPanier(parseInt(bouton.dataset.index));
            afficherPanier();
        });
    });

    zoneTotal.textContent = "Total : " + formatPrix(calculerTotal(panier));
}


// fabrique le tableau de product_id a envoyer au serveur
// si on a pris 3 fois le meme ours on met 3 fois son id
function construireTableauProduits(panier) {
    let products = [];
    for (let article of panier) {
        for (let i = 0; i < article.quantite; i++) {
            products.push(article.id);
        }
    }
    return products;
}


// recupere les valeurs du formulaire et construit l'objet contact
function construireContact() {
    return {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        email: document.getElementById("email").value.trim()
    };
}


// affiche les erreurs sous chaque champ du formulaire
function afficherErreursFormulaire(erreurs) {
    const champs = ["firstName", "lastName", "address", "city", "email"];
    champs.forEach(function (champ) {
        const span = document.getElementById("erreur-" + champ);
        span.textContent = erreurs[champ] ? erreurs[champ] : "";
    });
}


// envoi du formulaire
formulaire.addEventListener("submit", function (event) {
    // on empeche le rechargement de la page
    event.preventDefault();
    messageFormulaire.textContent = "";

    const contact = construireContact();
    const products = construireTableauProduits(getPanier());

    // 1) on verifie les données avant de les envoyer
    const erreurs = verifierContact(contact);
    afficherErreursFormulaire(erreurs);

    if (Object.keys(erreurs).length > 0) {
        messageFormulaire.className = "erreur";
        messageFormulaire.textContent = "Merci de corriger les champs en rouge.";
        return;
    }

    if (!verifierProduits(products)) {
        messageFormulaire.className = "erreur";
        messageFormulaire.textContent = "Le panier contient des produits invalides.";
        return;
    }

    // 2) envoi a l'api
    const bouton = document.getElementById("valider");
    bouton.disabled = true;

    envoyerCommande(contact, products)
        .then(function (reponse) {
            // console.log(reponse);
            // on garde la reponse du serveur pour la page de confirmation
            localStorage.setItem("commandeOrinoco", JSON.stringify(reponse));
            viderPanier();
            window.location.href = "confirmation.html?orderId=" + reponse.orderId;
        })
        .catch(function (erreur) {
            console.error(erreur);
            messageFormulaire.className = "erreur";
            messageFormulaire.textContent = "Erreur lors de l'envoi de la commande, veuillez réessayer.";
            bouton.disabled = false;
        });
});


// bouton pour vider le panier
document.getElementById("vider").addEventListener("click", function () {
    if (confirm("Voulez vous vraiment vider le panier ?")) {
        viderPanier();
        afficherPanier();
    }
});

afficherPanier();
