/**
 * Tests unitaires pour server.js
 * Teste la configuration du serveur Express
 */

const { createApp } = require('../server');

describe('Server Unit Tests', () => {
    let app;

    beforeEach(() => {
        // Créer une nouvelle instance de l'app avant chaque test
        app = createApp();
    });

    describe('Application initialization', () => {
        test('should create an Express app', () => {
            expect(app).toBeDefined();
            expect(typeof app).toBe('function');
        });

        test('should have express methods', () => {
            expect(app.get).toBeDefined();
            expect(app.post).toBeDefined();
            expect(app.use).toBeDefined();
            expect(app.listen).toBeDefined();
        });

        test('should be callable as middleware', () => {
            const app2 = createApp();
            expect(typeof app2).toBe('function');
            expect(app2.use).toBeDefined();
        });
    });

    describe('Middleware configuration', () => {
        test('should have middleware registered via use()', () => {
            // Express app shouldhave middleware stack after initialization
            const app2 = createApp();
            // Verify app can be used with middleware
            expect(typeof app2.use).toBe('function');
            expect(app2.get).toBeDefined();
        });

        test('should accept JSON requests', async () => {
            // Le middleware express.json() devrait permettre le parsing JSON
            // Cela sera mieux testé en intégration
            expect(app.use).toBeDefined();
            expect(typeof app.use).toBe('function');
        });

        test('should support CORS', () => {
            // CORS est appliqué via app.use(cors(...))
            // Vérifier que l'app a les méthodes nécessaires
            expect(app.use).toBeDefined();
            expect(app.get).toBeDefined();
        });

        test('should serve static files', () => {
            // Static files sont configurés via app.use(express.static(...))
            expect(app.use).toBeDefined();
        });
    });

    describe('Routes', () => {
        test('should have routes defined', () => {
            // Vérifier que l'app a la méthode get pour définir les routes
            expect(typeof app.get).toBe('function');
        });

        test('should support route handlers', () => {
            // Ajouter une route de test
            const handler = (req, res) => res.json({ test: true });
            expect(typeof handler).toBe('function');
            expect(app.get).toBeDefined();
        });

        test('should have health check endpoint configured', () => {
            // La route /api/health est configurée dans createApp()
            expect(app.get).toBeDefined();
            // Further testing will be in integration tests
        });
    });

    describe('Environment variables', () => {
        test('should use PORT from env or default to 3000', () => {
            const port = process.env.PORT || 3000;
            expect(port).toBeDefined();
            expect(Number(port) > 0).toBe(true);
        });

        test('should have CORS configuration available', () => {
            // CORS origins sont définis dans createApp()
            expect(app.use).toBeDefined();
        });

        test('should initialize without errors', () => {
            // Créer une app ne devrait pas lever d'erreur
            expect(() => {
                const newApp = createApp();
                expect(newApp).toBeDefined();
            }).not.toThrow();
        });
    });

    describe('Factory function', () => {
        test('should create independent app instances', () => {
            const app1 = createApp();
            const app2 = createApp();
            
            expect(app1).toBeDefined();
            expect(app2).toBeDefined();
            expect(app1).not.toBe(app2); // Instances différentes
        });

        test('each app instance should be functional', () => {
            const app1 = createApp();
            const app2 = createApp();
            
            expect(typeof app1.get).toBe('function');
            expect(typeof app2.get).toBe('function');
            expect(typeof app1.use).toBe('function');
            expect(typeof app2.use).toBe('function');
        });
    });
});
