const donnees = sessionStorage.getItem("profilAI");
const resultat = sessionStorage.getItem("resultatIA");

// Afficher le profil professionnel
if (donnees !== null) {
    const profil = JSON.parse(donnees);

    document.getElementById("carriere-poste").textContent =
        profil.poste || "Non renseigné";

    document.getElementById("carriere-experience").textContent =
        profil.experience || "Non renseignée";

    document.getElementById("carriere-secteur").textContent =
        profil.secteur || "Non renseigné";

    document.getElementById("carriere-pays").textContent =
        profil.pays || "Non renseigné";
}

// Afficher les recommandations de l'IA
if (resultat !== null) {
    try {
        const analyse = JSON.parse(resultat);

        afficherMetiers(analyse.metiers);

        afficherListe("carriere-competences", analyse.competences);

        afficherListe("carriere-formations", analyse.formations);

        afficherListe("carriere-plan", analyse.planAction);

        document.getElementById("statut-carriere").textContent =
            "Recommandations personnalisées générées par IA." +
            "Ces conseils sont indicatifs et doivent être vérifiés.";

    } catch (erreur) {
        console.error(erreur);

        document.getElementById("statut-carriere").textContent =
            "Impossible d'afficher les recommandations.";
    }
} else {
    document.getElementById("statut-carriere").textContent =
        "Veuillez d'abord réaliser une analyse de votre CV.";
}

// Fonction pour afficher les métiers
function afficherMetiers(metiers) {
    const conteneur = document.getElementById("carriere-metiers");

    conteneur.textContent = "";

    if (!Array.isArray(metiers) || metiers.length === 0) {
        conteneur.textContent = "Aucun métier proposé.";
        return;
    }

    metiers.forEach(metier => {

        if (!metier) {
            return;
        }
        const carte = document.createElement("article");
        carte.className = "carriere-card";

        const titre = document.createElement("h3");
        const description = document.createElement("p");

        if (typeof metier === "string") {
            titre.textContent = metier;
        } else {
            titre.textContent = metier.titre || metier.nom || metier.metier || "Métier suggéré";
            description.textContent = metier.description || "";
        }

        carte.appendChild(titre);
        carte.appendChild(description);
        conteneur.appendChild(carte);
    });
}

// Fonction pour afficher les listes
function afficherListe(id, elements) {
    const liste = document.getElementById(id);

    liste.textContent= "";

    if (!Array.isArray(elements) || elements.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Aucune recommandation disponible.";
        liste.appendChild(li);
        return;
    }

    elements.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        liste.appendChild(li);
    });
}