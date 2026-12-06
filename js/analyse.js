/* =====================================
   PROFIL AI - ANALYSE DU CV
   ===================================== */

// 1. Récupérer les réponses enregistrées
const donnees = sessionStorage.getItem("profilAI");
const texteCV = sessionStorage.getItem("texteCV");

const statutIA = document.getElementById("statut-ia");
const resultatIA = document.getElementById("resultat-ia");

const URL_WEBHOOK = "https://hook.us2.make.com/qea59a0e4utpnsb3meshhmsftdhk682h";

// 2. Vérifier si les réponses existent
if (donnees !== null) {

    // Convertir le texte JSON en objet JavaScript
    const profil = JSON.parse(donnees);

    // 3. Afficher les informations du candidat

    document.getElementById("resultat-poste").textContent =
        profil.poste || "Non renseigné";

    document.getElementById("resultat-experience").textContent =
        profil.experience || "Non renseignée";

    document.getElementById("resultat-secteur").textContent =
        profil.secteur || "Non renseigné";

    document.getElementById("resultat-pays").textContent =
        profil.pays || "Non renseigné";

        lancerAnalyse(profil, texteCV);    

}

// 4. Envoyer les informations à Make

async function lancerAnalyse(profil, texteCV) {

    if (!texteCV) {
        statutIA.textContent = "Aucun CV trouvé.";
        return;
    }

    statutIA.textContent = "Analyse de votre CV en cours...";

    try {

        const reponse = await fetch(URL_WEBHOOK, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                texteCV: texteCV,
                poste: profil.poste,
                experience: profil.experience,
                secteur: profil.secteur,
                objectif: profil.objectif,
                formation: profil.formation,
                pays: profil.pays
            })
        });

        if (!reponse.ok) {
            throw new Error("Erreur de communication");
        }

        const resultat = await reponse.text();

        statutIA.textContent = "Analyse terminée !";

        resultatIA.textContent = resultat;

        sessionStorage.setItem("resultatIA", resultat);

    } catch (erreur) {

        statutIA.textContent =
            "Impossible de réaliser l'analyse.";

        console.error(erreur);
    }
}