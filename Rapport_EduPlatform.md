# 🎓 Soutenance de Projet : EduPlatform
**Plateforme E-Learning Sécurisée de Nouvelle Génération**

Bienvenue dans la présentation interactive du projet EduPlatform. Utilisez les flèches du carrousel ci-dessous pour naviguer à travers les différentes sections de la soutenance (Vision, Architecture, Sécurité, UI/UX, Base de données).

````carousel
# 1. Vision et Objectifs 🚀

Dans un contexte de numérisation accélérée de l'enseignement hybride, l'objectif d'**EduPlatform** était de dépasser les standards vieillissants des LMS (Learning Management Systems) classiques. 

> [!TIP]
> **Le défi technique**
> Construire une application web "from scratch" sans dépendre de frameworks massifs (React/Angular) afin de prouver une maîtrise absolue de l'algorithmique Javascript, du DOM, et de la création d'API REST sécurisées.

### EduPlatform vs LMS Standard

| Fonctionnalité | LMS Classique (ex: Moodle) | ✨ EduPlatform |
| :--- | :--- | :--- |
| **Temps de chargement** | Lents (Rechargement de page PHP) | **Immédiat** (Single Page Application) |
| **Interface Utilisateur** | Complexe, vieillissante | **Ultra-premium**, inspirée du SaaS moderne |
| **Réactivité (UX)** | Clics multiples nécessaires | Raccourcis clavier (`Ctrl+K`), Toasts animés |
| **Sécurité Base de Données** | Configuration souvent lâche | **Stricte** (Clés étrangères, Cascade, UNIQUE) |

<!-- slide -->
# 2. Architecture Technique Globale 🛠️

L'application repose sur une architecture découplée offrant des performances maximales. Le client et le serveur sont strictement séparés et communiquent de manière asynchrone.

```mermaid
graph TD
    subgraph Frontend [Navigateur Web Client]
        UI[💻 Interface Utilisateur UI/UX]
        Router[🔀 Routeur SPA Asynchrone]
        API_Client[🌐 Client Fetch Custom]
        UI --> Router
        Router --> API_Client
    end

    subgraph Backend [Serveur Node.js]
        Express[⚙️ API REST Express.js]
        Auth[🔐 Middleware JWT & RBAC]
        DB[(🗄️ SQLite Database WAL)]
        API_Client <-->|JSON over HTTP| Express
        Express --> Auth
        Auth --> DB
    end
    
    style Frontend fill:#00CFFF10,stroke:#00CFFF,stroke-width:2px
    style Backend fill:#FFB02010,stroke:#FFB020,stroke-width:2px
    style DB fill:#0F1729,stroke:#00E5A0,stroke-width:2px,color:#FFF
```

> [!NOTE]
> L'utilisation du **mode WAL** (Write-Ahead Logging) sur SQLite permet à l'application de lire et d'écrire en simultané, supprimant ainsi les traditionnels goulots d'étranglement de la base de données.

<!-- slide -->
# 3. Sécurité : "Secure by Design" 🛡️

La sécurité n'a pas été ajoutée "a posteriori" mais pensée dès la conception de la plateforme.

> [!IMPORTANT]
> **Isolation RBAC (Role-Based Access Control)**
> Les routes de création et suppression (ex: `DELETE /api/courses/:id`) sont protégées côté serveur. Un étudiant manipulant le JavaScript ne pourra **jamais** forcer une suppression en base de données.

### Flux d'Authentification JWT
Voici le cycle de vie sécurisé d'une connexion utilisateur :

```mermaid
sequenceDiagram
    participant Utilisateur
    participant Frontend
    participant Backend
    participant BaseDeDonnées

    Utilisateur->>Frontend: Saisit Email & Mot de passe
    Frontend->>Backend: POST /api/auth/login
    Backend->>BaseDeDonnées: SELECT hash FROM users WHERE email=?
    BaseDeDonnées-->>Backend: Hash Bcrypt crypté
    Backend->>Backend: bcrypt.compare(password, hash)
    alt Succès
        Backend->>Backend: Génère Token JWT (Signé avec JWT_SECRET)
        Backend-->>Frontend: { token: "eyJh...", user: {...} }
        Frontend->>Frontend: Stocke le Token en LocalStorage
        Frontend->>Utilisateur: Affiche le Tableau de bord
    else Échec
        Backend-->>Frontend: 401 Unauthorized
        Frontend->>Utilisateur: ❌ Affiche Notification (Toast) "Erreur"
    end
```

<!-- slide -->
# 4. Magie Frontend : L'Ingénierie UI/UX ✨

L'application a été conçue pour offrir un effet "Wahou" immédiat, digne des meilleurs produits de la Silicon Valley, le tout en **Vanilla Javascript**.

### 🌟 Innovations d'Interface :
1. **Glassmorphism & Toasts Unifiés** : Utilisation du flou d'arrière-plan (`backdrop-filter`) pour tous les éléments flottants. Les alertes bloquantes (`alert()`) ont été remplacées par des notifications flottantes animées (Toasts) qui glissent élégamment sur l'écran.
2. **Command Palette (`Ctrl + K`)** : Pour les "Power Users", un raccourci clavier global déclenche un moteur de recherche en surimpression pour naviguer instantanément.
3. **Animations Dynamiques** : Rendu des graphiques de progression en dessinant du SVG dynamiquement depuis les calculs JavaScript (sans librairie externe comme Chart.js).

### 🧩 Extrait : Moteur de Routeur SPA
```javascript
  navigate: function (view) {
    this.currentView = view;
    // Si l'utilisateur accède au dashboard, on télécharge toutes 
    // ses données fraîches avant d'afficher la page
    if (view === 'dashboard' && Auth.isLoggedIn()) {
      this.loadAppData(function() { 
        App.render(); 
      });
      return;
    }
    this.render();
    window.scrollTo(0, 0); // Reset de la vue
  }
```

<!-- slide -->
# 5. Ingénierie des Données (Modèle Physique) 🗄️

La robustesse de la plateforme dépend de la rigueur de sa base de données. Le schéma suivant garantit l'absence totale de données corrompues.

```mermaid
erDiagram
    USERS ||--o{ ENROLLMENTS : "s'inscrit (student)"
    USERS ||--o{ GRADES : "reçoit (student)"
    USERS ||--o{ QUIZ_RESULTS : "passe (student)"
    COURSES ||--o{ ENROLLMENTS : "contient"
    COURSES ||--o{ SCHEDULE_EVENTS : "planifie"
    COURSES ||--o{ GRADES : "attribue"
    COURSES ||--o{ QUIZ_RESULTS : "génère"

    USERS {
        INTEGER id PK
        TEXT name
        TEXT email "UNIQUE"
        TEXT password
        TEXT role "student/instructor/admin"
    }
    COURSES {
        INTEGER id PK
        TEXT title
        INTEGER instructor_id FK
        TEXT category
    }
    QUIZ_RESULTS {
        INTEGER id PK
        INTEGER user_id FK
        INTEGER course_id FK
        INTEGER score
        TEXT timestamp
    }
```

> [!WARNING]
> **Nettoyage en Cascade (Cascade Delete)**
> Toutes les relations vers `COURSES` utilisent la contrainte stricte `ON DELETE CASCADE`. Si un formateur supprime son cours, la base de données efface mathématiquement et instantanément les notes, les événements de planning et les inscriptions liées à ce cours, garantissant 0 donnée orpheline.
````

---

### Conclusion 🏆

**EduPlatform** est un projet techniquement accompli qui valide de multiples compétences critiques de l'ingénierie logicielle moderne : 
1. **Maîtrise Back-End** (API REST, middleware, sécurité JWT, SQLite contraint).
2. **Maîtrise Front-End** (SPA asynchrone construite sans framework, algorithmique complexe du DOM).
3. **Sensibilité Produit** (UI/UX premium, micro-interactions, intégration d'outils professionnels type Command Palette).

Le produit est **sécurisé, hautement performant, sans dépendance tierce lourde et 100% opérationnel** en environnement de production réel.
