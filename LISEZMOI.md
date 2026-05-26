# 🎓 Projet EduPlatform
**Plateforme E-Learning Sécurisée de Nouvelle Génération**

Bienvenue dans le code source d'EduPlatform. Ce fichier contient les instructions nécessaires pour lancer l'application sur votre machine.

## 📦 1. Prérequis
Assurez-vous d'avoir **Node.js** installé sur votre machine (téléchargeable sur [nodejs.org](https://nodejs.org/)).

## 🚀 2. Comment Lancer l'Application

1. Ouvrez un terminal (Invite de commandes ou PowerShell).
2. Naviguez dans le dossier `server` du projet :
   ```bash
   cd server
   ```
3. Installez les dépendances nécessaires (Express, SQLite3, jsonwebtoken, bcrypt) :
   ```bash
   npm install
   ```
4. Lancez le serveur :
   ```bash
   npm start
   ```
5. Une fois le serveur démarré, ouvrez votre navigateur web et accédez à l'adresse suivante :
   👉 **http://localhost:3000**

---

## 🔑 3. Comptes de Démonstration (Comptes de test)

La base de données (`database.sqlite`) est déjà pré-remplie avec des données d'exemple. Vous pouvez utiliser les comptes suivants pour tester les différents rôles. 

**Le mot de passe est identique pour tous les comptes : `password123`**

* **👨‍🎓 Étudiant** : `hajar.r@student.ma`
* **👨‍🏫 Formateur** : `tkatek@ibntofail.ac.ma`
* **⚙️ Administrateur** : `admin@ibntofail.ac.ma`

---

## 📄 4. Rapport de Projet

Le dossier contient un fichier nommé `Rapport_EduPlatform.md`. Il s'agit du rapport complet détaillant les choix d'architecture, la sécurité mise en place (JWT, SQLite WAL), et le fonctionnement de l'interface asynchrone (SPA). N'hésitez pas à l'ouvrir avec un éditeur Markdown ou un outil en ligne pour le lire de façon optimale.

*Bonne évaluation !*
