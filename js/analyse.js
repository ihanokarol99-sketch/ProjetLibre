
// 1. Récupérer les réponses enregistrées

const donnees = sessionStorage.getItem("profilAI");
const texteCV = sessionStorage.getItem("texteCV");

const statutIA = document.getElementById("statut-ia");
const resultatIA = document.getElementById("resultat-ia");

const URL_WEBHOOK = "";


// 2. Vérifier si les réponses existent

if (donnees !== null) {

    const profil = JSON.parse(donnees);

    // Afficher les informations du candidat

    document.getElementById("resultat-poste").textContent =
        profil.poste || "Non renseigné";

    document.getElementById("resultat-experience").textContent =
        profil.experience || "Non renseignée";

    document.getElementById("resultat-secteur").textContent =
        profil.secteur || "Non renseigné";

    document.getElementById("resultat-pays").textContent =
        profil.pays || "Non renseigné";

    lancerAnalyse(profil, texteCV);

} else {

    statutIA.textContent =
        "Veuillez remplir le questionnaire.";

}


// 3. Envoyer les informations à Make

async function lancerAnalyse(profil, texteCV) {

    if (!texteCV) {

        statutIA.textContent = "Aucun CV trouvé.";
        return;

    }

    // Vérifier si une analyse existe déjà

    const ancienResultat =
        sessionStorage.getItem("resultatIA");

    if (ancienResultat !== null) {

        try {

            const analyse = JSON.parse(ancienResultat);

            afficherAnalyse(analyse);

            statutIA.textContent = "Analyse terminée !";

            resultatIA.textContent =
                "Vos résultats personnalisés sont disponibles ci-dessous.";

            // Ne pas envoyer une nouvelle requête
            return;

        } catch (erreur) {

            sessionStorage.removeItem("resultatIA");

        }

    }

    // Si aucune analyse n'existe, contacter Make

    statutIA.textContent =
        "Analyse de votre CV en cours...";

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

        const analyse = JSON.parse(resultat);

        // Vérifier les principales données

        if (
            !analyse ||
            !Number.isFinite(analyse.scoreGlobal) ||
            !Number.isFinite(analyse.clarte) ||
            !Number.isFinite(analyse.pertinence) ||
            !Array.isArray(analyse.pointsForts)
        ) {

            throw new Error("Résultat IA invalide");

        }

        // Afficher les résultats

        afficherAnalyse(analyse);

        // Enregistrer les résultats

        sessionStorage.setItem(
            "resultatIA",
            JSON.stringify(analyse)
        );

        statutIA.textContent = "Analyse terminée !";

        resultatIA.textContent =
            "Vos résultats personnalisés sont disponibles ci-dessous.";

    } catch (erreur) {

        statutIA.textContent =
            "Impossible de réaliser l'analyse.";

        resultatIA.textContent =
            "Veuillez réessayer.";

        console.error(erreur);

    }

}

// 4. Afficher les résultats de l'analyse

function afficherAnalyse(analyse) {

    // Score global
    afficherScore(
        "score-global",
        "barre-global",
        analyse.scoreGlobal
    );

    // Clarté du contenu
    afficherScore(
        "score-clarte",
        "barre-clarte",
        analyse.clarte
    );

    // Pertinence professionnelle
    afficherScore(
        "score-pertinence",
        "barre-pertinence",
        analyse.pertinence
    );

    // Points forts
    afficherListe(
        "points-forts",
        analyse.pointsForts
    );

    // Points à améliorer
    afficherListe(
        "points-ameliorer",
        analyse.pointsAmeliorer
    );

    // Reformulation avant
    document.getElementById("reformulation-avant").textContent =
        analyse.reformulation?.avant || "Non disponible";

    // Reformulation après
    document.getElementById("reformulation-apres").textContent =
        analyse.reformulation?.apres || "Non disponible";

}


// 5. Afficher un score et sa barre de progression

function afficherScore(idScore, idBarre, valeur) {

    // Limiter le score entre 0 et 100
    const score = Math.max(0, Math.min(100, valeur));

    document.getElementById(idScore).textContent = score;

    document.getElementById(idBarre).style.width =
        score + "%";

}


// 6. Afficher une liste de résultats

function afficherListe(idListe, elements) {

    const liste = document.getElementById(idListe);

    // Supprimer les anciens éléments
    liste.textContent = "";

    if (!Array.isArray(elements) || elements.length === 0) {

        const li = document.createElement("li");

        li.textContent = "Aucun résultat disponible.";

        liste.appendChild(li);

        return;

    }

    // Parcourir les résultats de l'IA
    for (const element of elements) {

        const li = document.createElement("li");

        li.textContent = element;

        liste.appendChild(li);

    }

}

