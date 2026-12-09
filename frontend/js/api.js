/* =====================================================
   api.js
   Toutes les fonctions qui communiquent avec l'API
   (le back-end doit etre lancé avec "node server")
   ===================================================== */

// url de base de l'api, on a choisi les ours en peluche
const API_URL = "http://localhost:3000/api/teddies";


// fonction globale qui recupere la liste de tous les produits (GET /)
// renvoie une promesse avec le tableau des produits
function getProduits() {
    return fetch(API_URL)
        .then(function (response) {
            // si le serveur repond avec une erreur (404, 500...) on arrete
            if (!response.ok) {
                throw new Error("Erreur HTTP " + response.status);
            }
            return response.json();
        });
}


// fonction globale qui recupere UN produit grace a son id (GET /:_id)
function getProduit(id) {
    return fetch(API_URL + "/" + id)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Produit introuvable (erreur " + response.status + ")");
            }
            return response.json();
        });
}


// envoi de la commande au serveur (POST /order)
// contact = objet avec firstName, lastName, address, city, email
// products = tableau de string (les _id des produits)
async function envoyerCommande(contact, products) {
    const response = await fetch(API_URL + "/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contact: contact,
            products: products
        })
    });

    if (!response.ok) {
        throw new Error("La commande n'a pas pu etre envoyée (erreur " + response.status + ")");
    }

    // le serveur renvoie { contact, products, orderId }
    const data = await response.json();
    return data;
}
