/* =====================================================
   validation.js
   Fonctions pour verifier les données AVANT l'envoi a l'api
   (presence + type des champs)
   ===================================================== */

// regex utilisées pour les champs du formulaire
const REGEX_NOM = /^[a-zA-ZÀ-ÿ\s'-]{2,40}$/;          // lettres, accents, espace, tiret, apostrophe
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const REGEX_ADRESSE = /^[a-zA-Z0-9À-ÿ\s,'.-]{5,100}$/;
const REGEX_ID = /^[a-f0-9]{24}$/;                    // un ObjectID mongo fait 24 caracteres hexa


// verifie qu'une valeur est une string non vide
function estUneStringRemplie(valeur) {
    return typeof valeur === "string" && valeur.trim() !== "";
}


// verifie un champ du contact, renvoie un message d'erreur ou "" si c'est bon
function verifierChamp(nomChamp, valeur) {
    if (!estUneStringRemplie(valeur)) {
        return "Ce champ est obligatoire.";
    }
    switch (nomChamp) {
        case "firstName":
        case "lastName":
        case "city":
            if (!REGEX_NOM.test(valeur)) {
                return "Uniquement des lettres (2 caractères minimum).";
            }
            break;
        case "email":
            if (!REGEX_EMAIL.test(valeur)) {
                return "Adresse mail invalide (exemple : nom@mail.fr).";
            }
            break;
        case "address":
            if (!REGEX_ADRESSE.test(valeur)) {
                return "Adresse invalide.";
            }
            break;
    }
    return "";
}


// verifie tout l'objet contact
// renvoie un objet { nomDuChamp: "message d'erreur" } (vide si tout est ok)
function verifierContact(contact) {
    let erreurs = {};
    const champs = ["firstName", "lastName", "address", "city", "email"];

    if (typeof contact !== "object" || contact === null) {
        erreurs.contact = "Le contact est manquant.";
        return erreurs;
    }

    for (let champ of champs) {
        const message = verifierChamp(champ, contact[champ]);
        if (message !== "") {
            erreurs[champ] = message;
        }
    }
    return erreurs;
}


// verifie que products est bien un tableau de string product_id
function verifierProduits(products) {
    if (!Array.isArray(products) || products.length === 0) {
        return false;
    }
    return products.every(function (id) {
        return typeof id === "string" && REGEX_ID.test(id);
    });
}
