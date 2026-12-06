
// 1. Récupérer les réponses enregistrées

const donnees = sessionStorage.getItem("profilAI");
const texteCV = sessionStorage.getItem("texteCV");

const statutIA = document.getElementById("statut-ia");
const resultatIA = document.getElementById("resultat-ia");
const btnReessayer = document.getElementById("btn-reessayer");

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
    btnReessayer.addEventListener("click", function () {

    lancerAnalyse(profil, texteCV);

});

} else {

    statutIA.textContent =
        "Veuillez remplir le questionnaire.";

}


// 3. Envoyer les informations à Make

async function lancerAnalyse(profil, texteCV) {

    btnReessayer.hidden = true;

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

    if (!texteCV) {

        statutIA.textContent = "Aucun CV trouvé.";
        return;

    }

    // Si aucune analyse n'existe, contacter Make

        statutIA.textContent =
    "Analyse de votre CV en cours...";

    // Limiter le temps d'attente à 90 secondes
    const controleur = new AbortController();

    const delai = setTimeout(function () {
    controleur.abort();
    }, 90000);

try {
        const reponse = await fetch(URL_WEBHOOK, {

            method: "POST",
            signal: controleur.signal,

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

        if (reponse.status === 429) {

            throw new Error("LIMITE_REQUETES");

        }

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

        // Supprimer le texte du CV après une analyse réussie
        sessionStorage.removeItem("texteCV");

        statutIA.textContent = "Analyse terminée !";

        resultatIA.textContent =
            "Vos résultats personnalisés sont disponibles ci-dessous.";

   } catch (erreur) {

    statutIA.textContent =
        "Impossible de réaliser l'analyse.";

    if (erreur.name === "AbortError") {

        resultatIA.textContent =
            "L'analyse prend trop de temps. Veuillez réessayer.";

    } else if (erreur.message === "LIMITE_REQUETES") {

        resultatIA.textContent =
            "Notre service IA est temporairement surchargé. Veuillez patienter quelques instants avant de réessayer.";

    } else if (erreur.message === "Résultat IA invalide") {

        resultatIA.textContent =
            "L'intelligence artificielle a retourné un résultat incomplet. Veuillez réessayer.";

    } else {

        resultatIA.textContent =
            "Le service d'analyse est temporairement indisponible. Veuillez réessayer.";

    }

    btnReessayer.hidden = false;

    console.error(erreur);

} finally {

    clearTimeout(delai);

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

