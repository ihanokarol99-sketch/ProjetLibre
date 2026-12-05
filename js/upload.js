
/* =====================================
   PROFIL AI - TÉLÉVERSEMENT DU CV
   ===================================== */

// 1. Configuration de PDF.js

pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";


// 2. Récupérer les éléments HTML

const cvFile = document.getElementById("cv-file");
const fileName = document.getElementById("file-name");
const fileMessage = document.getElementById("file-message");
const continueBtn = document.getElementById("continue-btn");
const consentement = document.getElementById("consentement");

const maxSize = 5 * 1024 * 1024;


// 3. Détecter la sélection d'un fichier

cvFile.addEventListener("change", function () {

    const file = cvFile.files[0];

    continueBtn.disabled = true;
    fileMessage.textContent = "";
    fileMessage.className = "";

    // Supprimer les anciennes données
    sessionStorage.removeItem("texteCV");
    sessionStorage.removeItem("profilAI");
    sessionStorage.removeItem("resultatIA");

    if (!file) {
        fileName.textContent = "Aucun fichier sélectionné";
        return;
    }

    fileName.textContent = file.name;

    // Vérifier le format PDF

    if (!file.name.toLowerCase().endsWith(".pdf")) {

        fileMessage.textContent =
            "Veuillez sélectionner un fichier PDF.";

        fileMessage.className = "error";
        return;
    }

    // Vérifier la taille du fichier

    if (file.size > maxSize) {

        fileMessage.textContent =
            "Le fichier dépasse la limite de 5 Mo.";

        fileMessage.className = "error";
        return;
    }

    fileMessage.textContent =
        "Votre CV a été sélectionné avec succès !";

    fileMessage.className = "success";

    continueBtn.disabled = false;

});


// 4. Fonction pour extraire le texte du PDF

async function extraireTextePDF(file) {

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
        data: buffer,
        isEvalSupported: false
    }).promise;

    let texte = "";

    try {

        for (let i = 1; i <= pdf.numPages; i++) {

            const page = await pdf.getPage(i);

            const contenu = await page.getTextContent();

            const textePage = contenu.items
                .map(element =>
                    (element.str || "") +
                    (element.hasEOL ? "\n" : " ")
                )
                .join("");

            texte += textePage + "\n";

        }

        return texte.trim();

    } finally {

        await pdf.destroy();

    }

}


// 5. Retirer certaines informations personnelles

function filtrerInformations(texte) {

    // Supprimer les adresses courriel

    texte = texte.replace(
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
        "[Courriel masqué]"
    );

    // Supprimer certains numéros de téléphone

    texte = texte.replace(
        /(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
        "[Téléphone masqué]"
    );

    return texte;

}


// 6. Gérer le bouton Continuer

continueBtn.addEventListener("click", async function () {

    if (!consentement.checked) {

        fileMessage.textContent =
            "Veuillez accepter le traitement de votre CV.";

        fileMessage.className = "error";
        return;
    }

    const file = cvFile.files[0];

    if (!file) {
        return;
    }

    continueBtn.disabled = true;
    cvFile.disabled = true;

    fileMessage.className = "";
    fileMessage.textContent = "Lecture de votre CV en cours...";

    try {

        let texte = await extraireTextePDF(file);

        if (texte.length === 0) {

            throw new Error(
                "Impossible de lire le texte de ce PDF."
            );

        }

        texte = filtrerInformations(texte);

        // Conserver uniquement le texte temporairement

        sessionStorage.setItem("texteCV", texte);

        // Réinitialiser la sélection du fichier

        cvFile.value = "";

        // Aller vers le questionnaire

        window.location.href = "questionnaire.html";

    } catch (erreur) {

        fileMessage.textContent =
            "Erreur : impossible de lire le CV. " +
            "Veuillez choisir un PDF contenant du texte.";

        fileMessage.className = "error";

        continueBtn.disabled = false;
        cvFile.disabled = false;

    }

});
