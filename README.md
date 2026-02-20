# InspireMe - Application de Citations Inspirantes

**Auteur :** Eunice Abla HAGBEGNON  
**Projet :** Année 3 Génie Logiciel - Semestre 5 - Angular

---

## 📖 Description du Projet

**InspireMe** est une application web moderne développée avec **Angular** qui vise à inspirer ses utilisateurs au quotidien. Elle permet de découvrir, partager et gérer une collection de citations motivantes sur des thèmes variés comme le leadership, l'espoir et la résilience.

L'application a été conçue en mettant l'accent sur une **expérience utilisateur fluide (UX)** et une **interface utilisateur élégante (UI)**.

## ✨ Fonctionnalités Principales

*   **🌟 Citation du Jour** : Une dose quotidienne d'inspiration affichée dès l'accueil.
*   **📚 Catalogue de Citations** : Plus de 30 citations soigneusement sélectionnées (Leadership, Espoir, Personnalités historiques).
*   **❤️ Gestion des Favoris** : Possibilité de marquer ses citations préférées pour les retrouver facilement.
*   **➕ Création de Citations** : Un formulaire intuitif pour ajouter vos propres pensées ou citations personnelles.
*   **🗑️ Suppression** : Gestion complète des citations ajoutées par l'utilisateur.
*   **🌙 Mode Sombre (Dark Mode)** : Une interface qui s'adapte à vos préférences visuelles, confortable pour la lecture nocturne.
*   **📱 Responsive Design** : Une application parfaitement adaptée aux ordinateurs, tablettes et mobiles.
*   **📢 Partage Social** : Partagez facilement vos citations préférées sur Twitter, Facebook et WhatsApp.
*   **📜 Notre Aventure** : Une section timeline racontant l'histoire et l'évolution de la plateforme.
*   **💬 Témoignages** : Découvrez comment InspireMe impacte la vie de sa communauté.

## 🛠️ Stack Technique

*   **Framework** : Angular 18+ (Utilisation des composants, services, routing).
*   **Langage** : TypeScript.
*   **Styles** : SCSS (Sass) pour une gestion avancée et modulaire du design.
*   **Architecture** : Modulaire (AppModule) avec une séparation claire des responsabilités (Services pour la logique, Composants pour la vue).
*   **Données** : `LocalStorage` pour la persistance des données (les citations ajoutées et les favoris restent sauvegardés même après rechargement).
*   **Design System** : Utilisation de variables CSS pour le thème (couleurs, mode sombre) et d'animations CSS fluides.

## 🚀 Installation et Lancement

Pour lancer le projet sur votre machine locale, suivez ces étapes :

### 1. Prérequis

Assurez-vous d'avoir **Node.js** et **npm** installés sur votre machine.

### 2. Installation des dépendances

Ouvrez un terminal dans le dossier du projet et lancez :

```bash
npm install
```

### 3. Lancement du serveur de développement

Pour démarrer l'application, exécutez la commande :

```bash
ng serve
```

### 4. Accès à l'application

Ouvrez votre navigateur et accédez à l'adresse suivante :

`http://localhost:4200/`

---

## 📂 Structure du Projet

*   `src/app/components` : Contient les composants réutilisables (Navbar, Footer, CitationCard).
*   `src/app/pages` : Contient les vues principales (Accueil, Profil, NouvellesCitations, Contact, Donate).
*   `src/app/services` : Contient la logique métier (CitationService).
*   `src/app/models` : Définition des interfaces (Citation).
*   `src/assets` : Gestion des images et ressources statiques.

**par Eunice Abla HAGBEGNON**
