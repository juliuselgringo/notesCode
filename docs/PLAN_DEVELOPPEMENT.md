# Plan de développement — NotesCode

## Décisions architecturales

### Stack technique
**Backend:**
- Express (serveur + routing)
- mysql2 (driver MySQL avec prepared statements)
- dotenv (gestion .env)
- bcrypt (hash password)
- jsonwebtoken (JWT)
- express-validator (validation/sanitization inputs)
- csurf (protection CSRF)
- multer (upload fichiers)
- cors (si front séparé)

**Frontend:**
- Option B retenue : SPA simple (HTML/CSS/JS vanilla)
- Fetch API pour consommer le REST
- DOMPurify (sanitize avant insertion DOM)

**Base de données:**
- MySQL 5.7+ / MariaDB 10.2+
- Encodage utf8mb4
- Photos en MEDIUMBLOB (~16MB)

### Contraintes techniques O2switch
- **CommonJS uniquement** (require/module.exports, pas d'import/export)
- Passenger comme serveur d'app
- Vérifier version Node supportée (généralement 14+)

### Sécurité (priorité haute)
- ✅ `.env` pour credentials + `.gitignore` immédiat
- ✅ **Prepared statements** (parameterized queries avec mysql2)
- ✅ **Input sanitization** : express-validator + DOMPurify côté front
- ✅ **Output escaping** : automatique avec templates ou manuellement si API pure
- ✅ **CSRF tokens** : csurf middleware pour les formulaires
- ✅ **JWT** pour l'auth (pas de "remember me")
- Login/password dans `.env`
- Auto-fill Chrome utilisé (pas de "remember me" côté app)

## Architecture des dossiers

```
/notesCode
  /src
    /config
      database.js          # Pool MySQL
      auth.js              # Config JWT
    /models
      Domaine.js
      SousDomaine.js
      Cadre.js
      Note.js
      Snippet.js
      Ressource.js
      Photo.js
    /dao
      DomaineDAO.js
      SousDomaineDAO.js
      CadreDAO.js
      NoteDAO.js
      SnippetDAO.js
      RessourceDAO.js
      PhotoDAO.js
    /controllers
      domaineController.js
      noteController.js
      authController.js
      cadreController.js
      ...
    /routes
      domaines.js
      notes.js
      auth.js
      index.js             # Regroupe toutes les routes
    /middlewares
      authMiddleware.js    # Vérification JWT
      csrfMiddleware.js    # Protection CSRF
      uploadMiddleware.js  # Multer config
      errorHandler.js      # Gestion erreurs globale
    /utils
      validators.js        # Fonctions de validation custom
  /public                  # Fichiers statiques (HTML/CSS/JS)
  /uploads                 # Temporaire avant BLOB (optionnel)
  server.js                # Point d'entrée
  .env                     # Variables sensibles
  .gitignore
  package.json
  schema.sql
  README.md
```

## Routes API (REST)

### Domaines
```
GET    /api/domaines              # Liste tous les domaines
GET    /api/domaines/:id          # Détails domaine + ses sous-domaines
GET    /api/domaines/:id/notes    # Notes d'un domaine
POST   /api/domaines              # Créer domaine (AUTH)
PUT    /api/domaines/:id          # Modifier domaine (AUTH)
DELETE /api/domaines/:id          # Supprimer domaine (AUTH)
```

### Sous-domaines
```
GET    /api/sous-domaines                    # Liste tous
GET    /api/sous-domaines/:id                # Détails
GET    /api/domaines/:domaineId/sous-domaines # Sous-domaines d'un domaine
POST   /api/sous-domaines                    # Créer (AUTH)
PUT    /api/sous-domaines/:id                # Modifier (AUTH)
DELETE /api/sous-domaines/:id                # Supprimer (AUTH)
```

### Notes
```
GET    /api/notes                 # Liste notes (avec filtres query params)
GET    /api/notes/:id             # Détail note complète (snippets, ressources, photos)
POST   /api/notes                 # Créer note (AUTH)
PUT    /api/notes/:id             # Modifier note (AUTH)
DELETE /api/notes/:id             # Supprimer note (AUTH)
```

### Snippets, Ressources, Photos
```
POST   /api/notes/:id/snippets    # Ajouter snippet (AUTH)
PUT    /api/snippets/:id          # Modifier snippet (AUTH)
DELETE /api/snippets/:id          # Supprimer snippet (AUTH)

POST   /api/notes/:id/ressources  # Ajouter ressource (AUTH)
PUT    /api/ressources/:id        # Modifier ressource (AUTH)
DELETE /api/ressources/:id        # Supprimer ressource (AUTH)

POST   /api/notes/:id/photos      # Upload photo (AUTH + multipart)
GET    /api/photos/:id            # Récupérer image (blob → response)
DELETE /api/photos/:id            # Supprimer photo (AUTH)
```

### Cadres
```
GET    /api/cadres                # Liste tous les cadres
GET    /api/cadres/:id            # Détails cadre
POST   /api/cadres                # Créer cadre (AUTH)
PUT    /api/cadres/:id            # Modifier cadre (AUTH)
DELETE /api/cadres/:id            # Supprimer cadre (AUTH)
```

### Authentification
```
POST   /api/auth/login            # Connexion (retourne JWT)
POST   /api/auth/logout           # Déconnexion (invalide token côté client)
GET    /api/auth/verify           # Vérifier validité token
```

### Recherche
```
GET    /api/search/domaines?q=php           # Recherche domaines
GET    /api/search/notes?q=keyword          # Recherche full-text notes
GET    /api/search/global?q=keyword         # Recherche globale
```

## Workflow REST (exemple)

**Exemple : afficher une note**

1. **Client** → `GET /api/notes/5` + header `Authorization: Bearer <JWT>`
2. **server.js** → Route `/api/notes/:id` (routes/notes.js)
3. **authMiddleware** vérifie JWT
4. **noteController.getById(req, res)** :
   - Valide l'ID (express-validator)
   - Appelle `NoteDAO.findById(5)`
5. **NoteDAO** :
   - Execute query SQL préparée : `SELECT * FROM notes WHERE id = ?`
   - Retourne objet Note
6. **Controller** :
   - Retourne JSON `res.json({success: true, data: {...}})`
7. **Client** reçoit la réponse, affiche avec JS

**REST = stateless** : chaque requête est indépendante (JWT dans header)

## CRUD REST standard

| Verbe HTTP | Endpoint | Action | Protection |
|------------|----------|--------|------------|
| GET | /api/ressource | Lister | Public ou AUTH |
| GET | /api/ressource/:id | Détail | Public ou AUTH |
| POST | /api/ressource | Créer | AUTH |
| PUT | /api/ressource/:id | Modifier | AUTH |
| DELETE | /api/ressource/:id | Supprimer | AUTH |

## Ordre de développement proposé

### Phase 1 : Setup (Priorité 1)
1. Initialiser projet Node.js
2. Créer `.gitignore` (node_modules, .env, uploads/)
3. Créer `.env` avec credentials MySQL et JWT secret
4. Installer dépendances
5. Initialiser git

### Phase 2 : Base de données (Priorité 1)
1. Setup MySQL local
2. Exécuter schema.sql
3. Config connexion DB (src/config/database.js)
4. Tester connexion

### Phase 3 : Premier CRUD (Domaines)
1. Model Domaine
2. DAO DomaineDAO (avec prepared statements)
3. Controller domaineController
4. Routes domaines
5. Tests avec Postman/Insomnia

### Phase 4 : Authentification
1. Table users ou credentials en .env
2. authController (login, JWT generation)
3. authMiddleware (vérification token)
4. Protéger routes POST/PUT/DELETE

### Phase 5 : CRUD complet
1. Sous-domaines
2. Cadres
3. Notes (sans photos d'abord)
4. Snippets
5. Ressources

### Phase 6 : Upload photos
1. Middleware multer
2. Conversion buffer → BLOB
3. Endpoint GET /api/photos/:id pour servir images
4. Intégration dans notes

### Phase 7 : Recherche
1. Index FULLTEXT sur notes
2. Endpoints recherche
3. Filtres (domaine, date, cadre)

### Phase 8 : Frontend
1. Structure HTML de base
2. Landing page (liste domaines)
3. Navigation domaines → sous-domaines → notes
4. Formulaires création/édition (avec CSRF)
5. Upload photos
6. Recherche

### Phase 9 : Sécurité finale
1. Validation complète inputs (express-validator)
2. CSRF sur tous les formulaires
3. Rate limiting
4. Tests de sécurité

### Phase 10 : Déploiement O2switch
1. Adapter pour Passenger
2. Config production
3. Migration BDD
4. Tests en prod

## Suggestion : Table relations entre notes

Pour plus tard si besoin de lier les concepts :

```sql
CREATE TABLE notes_relations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    note_source_id INT NOT NULL,
    note_cible_id INT NOT NULL,
    type_relation VARCHAR(50), -- 'prerequis', 'voir_aussi', 'utilise'
    FOREIGN KEY (note_source_id) REFERENCES notes(id) ON DELETE CASCADE,
    FOREIGN KEY (note_cible_id) REFERENCES notes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_relation (note_source_id, note_cible_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## Questions en suspens

1. **MySQL local** : déjà installé ?
2. **Version Node.js** : quelle version en local ?
3. **Éditeur** : VS Code avec extensions (ESLint, Prettier) ?
4. **Tests** : besoin de tests unitaires ou on fait juste des tests manuels ?

## Prochaine session

Démarrer par :
1. Init projet Node.js + .gitignore + .env
2. Installer dépendances
3. Setup connexion MySQL
4. Premier CRUD (domaines)

Bon repos ! 🚀
