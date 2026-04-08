# 🏛️ Maison de la Culture Mohamed Boudiaf — BBA
## Site Web d'Inscription en Ligne

---

## 📁 Structure du projet

```
maison-culture/
├── public/
│   └── bg.jpg              ← 📸 Mets ta photo ici !
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.css
│   │   └── Footer.jsx / Footer.css
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx / Home.css
│   │   ├── Activites.jsx / Activites.css
│   │   ├── Inscription.jsx
│   │   ├── Connexion.jsx
│   │   └── Auth.css
│   │   └── admin/
│   │       ├── Dashboard.jsx
│   │       └── Admin.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Installation et démarrage

### 1. Installer les dépendances
```bash
npm install
```

### 2. Ajouter la photo de fond
Copie ton fichier image dans :
```
public/bg.jpg
```

### 3. Lancer le projet
```bash
npm run dev
```

Le site sera disponible sur : **http://localhost:5173**

---

## 📄 Pages disponibles

| Page | URL | Accès |
|------|-----|-------|
| Accueil | `/` | Public |
| Activités | `/activites` | Public |
| Inscription | `/inscription` | Public |
| Connexion | `/connexion` | Public |
| Dashboard Admin | `/admin` | Admin uniquement |

---

## 🔗 API Backend (Node.js)

Le frontend communique avec le backend via ces endpoints :

### Authentification
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/auth/register` | Créer un compte |
| POST | `/api/auth/login` | Se connecter |

### Inscriptions
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/inscriptions` | Liste des inscriptions (admin) |
| POST | `/api/inscriptions` | S'inscrire à une activité |
| PUT | `/api/inscriptions/:id` | Valider/refuser (admin) |

### Activités
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/activites` | Liste des activités |
| POST | `/api/activites` | Ajouter une activité (admin) |
| PUT | `/api/activites/:id` | Modifier (admin) |
| DELETE | `/api/activites/:id` | Supprimer (admin) |

### Utilisateurs
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/users` | Liste des utilisateurs (admin) |
| PUT | `/api/users/:id` | Modifier un utilisateur |
| DELETE | `/api/users/:id` | Supprimer (admin) |

---

## 🛠️ Technologies utilisées

- **React 18** — Interface utilisateur
- **React Router v6** — Navigation
- **Axios** — Requêtes HTTP
- **Vite** — Bundler rapide
- **CSS Custom Properties** — Thème cohérent

---

## 👤 Compte Admin par défaut

```
Email    : admin@culture.dz
Password : admin123
```

> ⚠️ Change ce mot de passe après la première connexion !
