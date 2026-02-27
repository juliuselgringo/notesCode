# NotesCode — Documentation (v0)

## 📚 Documentation

La documentation complète du projet est disponible dans le dossier [`docs/`](docs/) :
- **[PLAN_DEVELOPPEMENT.md](docs/PLAN_DEVELOPPEMENT.md)** - Plan architecturale, stack technique, routes API
- **[TESTING_GUIDE.md](docs/TESTING_GUIDE.md)** - Guide complet des tests unitaires et d'intégration
- **[TEST_SUMMARY.md](docs/TEST_SUMMARY.md)** - Résumé des tests actuels et prochaines étapes

## 🎯 Objectif
Application de prise de notes pour l’apprentissage du développement informatique, organisée par :
- Domaines (langages, frameworks, etc.)
- Sous-domaines (concepts précis)
- Cadres (formation, youtubeur, projet, etc.)

Le contenu des notes est **structuré** (texte, snippets, ressources, photos).

## 🚀 Installation

### Prérequis
- Node.js (v14+)
- MySQL (v5.7+) ou MariaDB (v10.2+)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone <url-du-repo>
cd notesCode
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer la base de données**

Créer une base MySQL et importer le schéma :
```bash
mysql -u root -p < schema.sql
```

4. **Configurer les variables d'environnement**

Copier le fichier d'exemple et le modifier :
```bash
cp .env.example .env
```

Éditer `.env` avec vos paramètres MySQL :
```
MYSQL_USER=votre_utilisateur
MYSQL_HOST=localhost
MYSQL_DATABASE=notes_dev
MYSQL_PASSWORD=votre_mot_de_passe
MYSQL_PORT=3306
NODE_ENV=development
```

5. **Lancer le serveur**
```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

### Lancer les tests
```bash
# Tests unitaires et d'intégration
npm test

# Mode watch
npm run test:watch

# Couverture de code
npm run test:coverage
```

## 📋 Use cases principaux
- Créer une note liée à un domaine, un sous-domaine et un cadre.
- Associer des snippets de code à une note.
- Ajouter des ressources externes (GitHub, documentation, articles…).
- Stocker des captures d’écran directement en base (BLOB).
- Filtrer les notes par domaine, sous-domaine, cadre ou date d’apprentissage.

## 🛠️ Stack technique

**Backend**
- Node.js + Express 5
- MySQL 2 (connexion pool)
- dotenv (configuration)

**Tests**
- Jest (framework de test)
- Supertest (tests HTTP)

**Sécurité**
- CORS configuré
- Variables d'environnement pour les credentials
- Préparation pour prepared statements SQL

## 🗄️ Modèle de données (résumé)
### Tables
- `domaines` : domaines généraux (PHP, JavaScript, React…).
- `sous_domaines` : concepts liés à un domaine (prepared statements, input sanitize…).
- `cadres` : source d’apprentissage (formation, youtubeur, projet…), avec URL optionnelle.
- `notes` : titre, description, contenu texte, références vers domaine/sous-domaine/cadre, date d’apprentissage.
- `snippets` : code associé à une note (langage, commentaire, ordre).
- `ressources` : liens externes associés à une note (type, description, ordre).
- `photos` : captures d’écran stockées en base (BLOB + mime type + nom fichier).

### Caractéristiques clés
- **MySQL / InnoDB**
- **Encodage utf8mb4** pour gérer les accents
- Photos en **MEDIUMBLOB** (~16MB)
- Index sur les colonnes clés pour accélérer les recherches

## Script SQL
Le script est disponible ici :
- [schema.sql](schema.sql)

### Ce que fait le script
- Crée la base `notes_dev`
- Crée toutes les tables principales
- Ajoute les index nécessaires

## Prochaine étape
- Discuter la structure du projet Node.js (backend/API + upload des images)
- Implémenter les endpoints CRUD
- Lier l’upload des fichiers à l’insertion BLOB en base
