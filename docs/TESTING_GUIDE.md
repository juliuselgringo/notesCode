# Guide des Tests - NotesCode

##📝 Vue d'ensemble

Ce projet inclut des tests unitaires et des tests d'intégration pour garantir la qualité du code.

### Technologies utilisées
- **Jest** : Framework de test (unitaire + intégration)
- **Supertest** : Librairie pour tester les requêtes HTTP
- **Node.js** : Environnement de runtime

## 🚀 Commandes de test

```bash
# Exécuter tous les tests une fois
npm test

# Exécuter les tests en mode "watch" (réexécution automatique)
npm run test:watch

# Générer un rapport de couverture
npm run test:coverage

# Démarrer le serveur en développement
npm run dev

# Démarrer le serveur en production
npm start
```

## 📁 Structure des tests

```
__tests__/
├── server.unit.test.js         # Tests unitaires du serveur
└── server.integration.test.js   # Tests d'intégration des routes
```

## 🧪 Tests unitaires (`server.unit.test.js`)

### Ce qu'ils testent

1. **Initialisation de l'app**
   - Vérification que Express app est créée correctement
   - Vérification des méthodes Express (get, post, use, listen)

2. **Configuration des middlewares**
   - JSON parser pour les requêtes
   - CORS middleware pour les requêtes cross-origin
   - Static files middleware pour les fichiers publics
   - Cookie parser pour les cookies

3. **Routes**
   - Existence de la route GET /api/health
   - Existence de la route GET /

4. **Variables d'environnement**
   - PORT configuration
   - CORS origins configuration

### Exemple d'exécution

```bash
npm test -- server.unit.test.js
```

## 🔗 Tests d'intégration (`server.integration.test.js`)

### Ce qu'ils testent

1. **Routes principales**
   - GET / - Page d'accueil
   - GET /index.html - Page index
   - GET /api/health - Health check

2. **Configuration CORS**
   - Acceptation des origins autorisées
   - Rejet des origins non autorisées
   - Support des credentials

3. **Gestion d'erreurs**
   - Réponses 404 pour routes non trouvées
   - Gestion gracieuse des erreurs

4. **Méthodes HTTP**
   - Support GET
   - Rejet POST non configurés
   - Content-Type JSON

5. **Fichiers statiques**
   - Serving depuis le répertoire public

6. **Headers HTTP**
   - Content-Type correct
   - Headers de sécurité appropriés

### Exemple d'exécution

```bash
npm test -- server.integration.test.js
```

## ✅ Résultats attendus

```
PASS  __tests__/server.unit.test.js
PASS  __tests__/server.integration.test.js

Tests: 30+ passed (selon les détails)
Coverage: >50% pour branches, functions, lines
```

## 🎯 Cas de test couverts

### **Tests unitaires**
- ✅ Création de l'app Express
- ✅ Configuration des middlewares
- ✅ Routes définies
- ✅ Variables d'environnement

### **Tests d'intégration**
- ✅ Requêtes HTTP GET
- ✅ Réponses JSON
- ✅ CORS headers
- ✅ Codes HTTP (200, 404)
- ✅ Content-Type headers
- ✅ Gestion d'erreurs

## 🔧 Configuration Jest

Fichier: `jest.config.js`

Options principales:
```javascript
{
  testEnvironment: 'node',      // Tester dans Node.js, pas dans un navigateur
  testMatch: ['**/__tests__/**/*.test.js'],  // Pattern des fichiers de test
  verbose: true,                // Output détaillé
  testTimeout: 10000            // Timeout par test (10s)
  bail: false                   // Continuer après 1er erreur
}
```

## 📊 Couverture de code

Pour voir un rapport détaillé de la couverture:

```bash
npm run test:coverage
```

Cela génère un dossier `coverage/` avec un rapport HTML navigable.

Seuils minimums actuels:
- Branches: 50%
- Functions: 50%
- Lines: 50%
- Statements: 50%

Ces seuils peuvent être augmentés au fur et à mesure que la couverture s'améliore.

## 🐛 Débogage des tests

### Afficher les logs dans les tests
```javascript
console.log('Debug info:', variable);  // Visible en mode --verbose
```

### Exécuter un seul test
```bash
npm test -- --testNamePattern="should return status ok"
```

### Exécuter un seul fichier
```bash
npm test -- server.unit.test.js
```

## 📝 Modèle pour ajouter de nouveaux tests

```javascript
describe('Feature Name', () => {
    let app;

    beforeEach(() => {
        // Configuration avant chaque test
        app = createApp();
    });

    afterEach(() => {
        // Nettoyage après chaque test
    });

    test('should do something specific', async () => {
        const response = await request(app)
            .get('/api/endpoint')
            .expect(200);
        
        expect(response.body).toHaveProperty('expected');
    });

    test('should handle errors', async () => {
        const response = await request(app)
            .get('/api/invalid')
            .expect(404);
    });
});
```

## 🚨 Erreurs courantes

### "Cannot find module 'jest'"
→ Faire `npm install --save-dev jest supertest`

### "ENOENT: no such file or directory, open 'public/html/index.html'"
→ Normal en test, certains fichiers statiques n'existent pas
→ Les tests adaptent avec expect([200, 404]).toContain(response.status)

### Tests en timeout
→ Augmenter `testTimeout` dans `jest.config.js`

## 🔄 Intégration continue (CI/CD)

Pour intégrer les tests avec GitHub Actions ou autre CI:

```yaml
- name: Run tests
  run: npm test

- name: Generate coverage
  run: npm run test:coverage
```

## 📚 Ressources

- [Jest Documentation](https://jestjs.io/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Express Testing Best Practices](https://expressjs.com/en/resources/middleware/session.html)

## ✨ Prochaines étapes

Une fois que vous aurez des **DAOs, contrôleurs et routes API**, vous devrez ajouter:

1. **Tests unitaires des DAOs** - Mocker la base de données
2. **Tests unitaires des contrôleurs** - Tester la logique métier
3. **Tests d'intégration des routes API** - Tester les endpoints complets
4. **Tests de sécurité** - JWT, CSRF, CORS, validation inputs

Exemple pour tester une route protégée par JWT:
```javascript
test('should reject request without JWT token', async () => {
    const response = await request(app)
        .post('/api/domaines')
        .send({ name: 'test' })
        .expect(401);
});
```

---

**Bonne chance avec vos tests!** 🎉
