React Exercices — Youssef Bennouna

Auteur : Youssef Bennouna
Projet : Travaux pratiques React JS
Technologies : React, JavaScript, Vite, Bootstrap, React Router

Présentation

Ce projet regroupe plusieurs exercices pratiques réalisés dans le cadre de l'apprentissage de React JS.

L'application est organisée autour d'une interface principale intégrant une barre de navigation (Navbar), permettant d'accéder facilement aux différents exercices sans changer de projet.

Exercices réalisés

1. Cards interactives

Création de composants réutilisables avec affichage des informations des utilisateurs, système de Like/Dislike et gestion des commentaires.

Concepts : Props, useState, onClick, onChange et map().

2. API Users

Récupération et affichage de 10 utilisateurs à partir de l'API JSONPlaceholder.

Concepts : useEffect, useState, fetch(), async/await et map().

3. Formulaire avec Checkbox

Création d'un formulaire d'inscription comportant les champs Nom et Email, avec une vérification de l'acceptation des conditions avant validation.

4. Compteur avec useEffect

Réalisation d'un compteur interactif permettant d'incrémenter une valeur et de modifier automatiquement le titre de la page.

5. Routage dynamique

Navigation entre une page d'accueil et plusieurs profils d'utilisateurs grâce à React Router et aux paramètres dynamiques.

Structure du projet

Fichier| Rôle
"App.jsx"| Composant principal, organisation des exercices et gestion des routes
"main.jsx"| Point d'entrée de l'application React
"Home.jsx"| Tableau de bord présentant les exercices
"Navbar.jsx"| Navigation entre les différentes pages
"Card.jsx"| Cartes interactives, réactions et commentaires
"A.jsx"| Récupération et affichage des utilisateurs depuis l'API
"Formulaire.jsx"| Formulaire avec validation du Checkbox
"Compteur.jsx"| Compteur interactif utilisant useEffect
"User.jsx"| Affichage du profil selon l'identifiant dans l'URL
"App.css"| Styles de l'application
"index.css"| Styles globaux
"package.json"| Dépendances et scripts du projet
"vite.config.js"| Configuration de Vite

Fonctionnement de l'application

La page d'accueil présente les exercices sous forme de cartes. Chaque exercice possède une route spécifique accessible depuis la Navbar.

Cette organisation permet de réunir les différents travaux pratiques dans une seule application React.

Installation

1. Cloner le dépôt GitHub.
2. Ouvrir le dossier dans Visual Studio Code.
3. Exécuter "npm install".
4. Démarrer le projet avec "npm run dev".
5. Ouvrir l'adresse locale indiquée dans le terminal.

Objectif pédagogique

Ce projet permet de maîtriser progressivement les composants React, les Props, les Hooks, les événements, la consommation d'API REST et le routage dynamique.

---

Réalisé par Youssef Bennouna — Projet académique React JS.
