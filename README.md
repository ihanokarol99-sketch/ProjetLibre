
# Profil AI

## Présentation du projet

Profil AI est une application Web permettant aux utilisateurs
d'analyser leur CV et d'obtenir des conseils professionnels
personnalisés grâce à l'intelligence artificielle.

Ce projet a été réalisé dans le cadre du cours 8WEB101
— Conception et programmation de sites Web à l'Université
du Québec à Chicoutimi (UQAC).

## Objectifs

- Aider les utilisateurs à améliorer leur CV.
- Identifier les points forts et les points à améliorer.
- Proposer des reformulations adaptées.
- Fournir des conseils d'orientation professionnelle.
- Suggérer des métiers et des formations pertinents.

## Fonctionnalités

- Téléversement d'un CV au format PDF (maximum 5 Mo).
- Extraction automatique du texte du CV.
- Questionnaire sur le profil professionnel.
- Analyse personnalisée par intelligence artificielle.
- Recommandations et conseils de carrière.

## Technologies utilisées

- HTML5 : structure des pages Web.
- CSS3 : mise en forme et présentation.
- JavaScript : interactions et traitement des données.
- PDF.js : extraction du texte des fichiers PDF.
- Make : communication entre le site et l'API.
- OpenRouter : accès au modèle d'intelligence artificielle.
- SessionStorage : stockage temporaire des données.
- Git et GitHub : gestion des versions et collaboration.

## Fonctionnement

1. L'utilisateur téléverse son CV au format PDF.
2. Le texte du CV est extrait dans le navigateur.
3. L'utilisateur remplit un questionnaire professionnel.
4. Les informations sont transmises à l'intelligence
   artificielle par l'intermédiaire de Make et OpenRouter.
5. Les résultats de l'analyse sont affichés sur le site.
6. L'utilisateur peut consulter ses conseils de carrière.

## Confidentialité

Le fichier PDF original n'est pas enregistré sur un serveur
par l'application.

Le texte est extrait localement et certaines données
personnelles, notamment les adresses électroniques et les
numéros de téléphone, sont filtrées avant la transmission.

L'utilisateur doit donner son consentement avant l'analyse.

Les données nécessaires à l'analyse sont transmises à des
services externes (Make et OpenRouter), soumis à leurs
propres politiques de confidentialité.

## Exécution du projet

1. Cloner ou télécharger le dépôt GitHub.
2. Ouvrir le dossier du projet dans Visual Studio Code.
3. Installer l'extension Live Server.
4. Ouvrir la page html/accueil.html avec Live Server.

Les fonctionnalités d'intelligence artificielle nécessitent
une configuration fonctionnelle de Make et d'OpenRouter.

## Limites

Les recommandations générées par l'intelligence artificielle
sont fournies à titre indicatif. Elles ne remplacent pas
l'avis d'un conseiller professionnel.

## Contexte académique

- Université : UQAC
- Cours : 8WEB101
- Session : Automne 2026
- Type de projet : Projet libre réalisé en binôme
