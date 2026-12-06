/* =====================================
   PROFIL AI - QUESTIONNAIRE
   ===================================== */

// 1. Récupérer le formulaire

const formulaire = document.getElementById(
    "questionnaire-form"
);

const message = document.getElementById(
    "questionnaire-message"
);


// 2. Récupérer les champs personnalisés

const choixSecteur = document.getElementById("secteur");
const autreSecteur = document.getElementById("autre-secteur");

const choixObjectif = document.getElementById("objectif");
const autreObjectif = document.getElementById("autre-objectif");


// 3. Gérer l'option "Autre"

function gererAutre(choix, champ) {

    champ.hidden = choix.value !== "Autre";

    if (choix.value !== "Autre") {
        champ.value = "";
    }
}

choixSecteur.addEventListener("change", function () {
    gererAutre(choixSecteur, autreSecteur);
});

choixObjectif.addEventListener("change", function () {
    gererAutre(choixObjectif, autreObjectif);
});

// Initialiser l'affichage des champs

gererAutre(choixSecteur, autreSecteur);
gererAutre(choixObjectif, autreObjectif);


// 4. Détecter l'envoi du formulaire

formulaire.addEventListener("submit", function (event) {

    event.preventDefault();


    // 5. Récupérer les réponses

    const poste = document.getElementById("poste").value.trim();

    const experience = document.getElementById("experience").value;

    let secteur = choixSecteur.value;

    let objectif = choixObjectif.value;

    const formation = document.querySelector(
        'input[name="formation"]:checked'
    );

    const pays = document.getElementById("pays").value.trim();


    // Récupérer les réponses personnalisées

    if (secteur === "Autre") {
        secteur = autreSecteur.value.trim();
    }

    if (objectif === "Autre") {
        objectif = autreObjectif.value.trim();
    }


    // 6. Vérifier les réponses

    if (
        poste === "" ||
        experience === "" ||
        secteur === "" ||
        objectif === "" ||
        formation === null ||
        pays === ""
    ) {
        message.textContent =
            "Veuillez répondre à toutes les questions.";
        return;
    }


    // 7. Regrouper les informations

    const profil = {
        poste: poste,
        experience: experience,
        secteur: secteur,
        objectif: objectif,
        formation: formation.value,
        pays: pays
    };


    // 8. Enregistrer les réponses temporairement

    sessionStorage.setItem("profilAI", JSON.stringify(profil));

    sessionStorage.removeItem("resultatIA");


    // 9. Afficher un message de confirmation

    message.textContent =
        "Vos réponses ont été enregistrées avec succès !";


    // 10. Rediriger vers la page d'analyse

    window.location.href = "analyse.html";

});