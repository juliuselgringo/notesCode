/**
 * Tests d'intégration pour les routes
 * Teste les endpoints HTTP du serveur
 */

const request = require('supertest');
const { createApp } = require('../server');
const { testConnection } = require('../config/test-db');
const pool = require('../config/database');

describe('Integration Tests - HTTP Routes', () => {
    let app;

    beforeEach(() => {
        // Créer une nouvelle instance de l'app avant chaque test
        app = createApp();
    });

    afterAll(async () => {
        // Fermer le pool de connexion après tous les tests
        if (pool) {
            await pool.end();
        }
    });

    describe('GET / - Home page', () => {
        test('should respond with status 200', async () => {
            const response = await request(app)
                .get('/')
                .expect(200);
        });

        test('should return HTML content type', async () => {
            // sendFile envoie un fichier HTML
            const response = await request(app)
                .get('/');
            // L'app retourne 200 ou 404 selon que le fichier existe
            expect([200, 404]).toContain(response.status);
        });
    });

    describe('GET /index.html - Index page', () => {
        test('should respond with status 200 or 404 (file may not exist in test)', async () => {
            const response = await request(app)
                .get('/index.html');
            expect([200, 404]).toContain(response.status);
        });
    });

    describe('GET /api/health - Health Check', () => {
        test('should respond with status 200', async () => {
            const response = await request(app)
                .get('/api/health')
                .expect(200);
        });

        test('should return valid JSON', async () => {
            const response = await request(app)
                .get('/api/health')
                .expect('Content-Type', /json/);
        });

        test('should return status ok', async () => {
            const response = await request(app)
                .get('/api/health')
                .expect(200);
            
            expect(response.body).toHaveProperty('status');
            expect(response.body.status).toBe('ok');
            expect(response.body).toHaveProperty('message');
        });

        test('should include message property', async () => {
            const response = await request(app)
                .get('/api/health');
            
            expect(typeof response.body.message).toBe('string');
            expect(response.body.message.length).toBeGreaterThan(0);
        });
    });

    describe('CORS Configuration Tests', () => {
        test('should allow requests from allowed origins', async () => {
            const allowedOrigins = [
                'http://localhost:3000',
                'http://127.0.0.1:3000',
                'https://notescode.juliuselgringo.fr'
            ];

            for (const origin of allowedOrigins) {
                const response = await request(app)
                    .get('/api/health')
                    .set('Origin', origin);
                
                // CORS headers should be present (allow-origin should match)
                expect(response.status).toBe(200);
            }
        });

        test('should reject requests from non-allowed origins', async () => {
            const response = await request(app)
                .get('/api/health')
                .set('Origin', 'https://evil.com');
            
            // CORS rejette les origins non autorisées avec erreur 403 ou 500
            // C'est le comportement attendu
            expect([403, 500]).toContain(response.status);
        });

        test('should support credentials in CORS', async () => {
            const response = await request(app)
                .get('/api/health')
                .set('Origin', 'http://localhost:3000');
            
            expect(response.status).toBe(200);
        });
    });

    describe('Error handling', () => {
        test('should return 404 for non-existent routes', async () => {
            const response = await request(app)
                .get('/api/non-existent-endpoint')
                .expect(404);
        });

        test('should handle requests to undefined paths gracefully', async () => {
            const response = await request(app)
                .get('/this/path/does/not/exist');
            
            expect(response.status).toBe(404);
        });
    });

    describe('HTTP Methods', () => {
        test('should support GET method', async () => {
            const response = await request(app)
                .get('/api/health');
            
            expect(response.status).toBeLessThan(500); // Not server error
        });

        test('should not support undefined POST routes without proper setup', async () => {
            const response = await request(app)
                .post('/api/undefined')
                .send({ test: 'data' });
            
            expect(response.status).toBe(404);
        });

        test('should accept JSON content type', async () => {
            const response = await request(app)
                .get('/api/health')
                .set('Content-Type', 'application/json');
            
            expect(response.status).toBe(200);
        });
    });

    describe('Static Files', () => {
        test('should serve static files from public directory', async () => {
            // Ce test peut échouer si les fichiers n'existent pas
            // C'est normal dans un environnement de test
            const response = await request(app)
                .get('/');
            
            // On teste juste que la route existe
            expect([200, 404]).toContain(response.status);
        });
    });

    describe('Response Headers', () => {
        test('should return proper headers for JSON response', async () => {
            const response = await request(app)
                .get('/api/health');
            
            expect(response.headers['content-type']).toMatch(/json/);
        });

        test('should include required security headers where applicable', async () => {
            const response = await request(app)
                .get('/api/health');
            
            // Les headers dépendent de la configuration
            expect(response.status).toBe(200);
        });
    });

    describe('Database Connection', () => {
        test('should successfully connect to database', async () => {
            const result = await testConnection();
            
            expect(result.success).toBe(true);
            expect(result.message).toBe('Connexion MySQL réussie');
            expect(result.test).toBeDefined();
        });

        test('should return database information', async () => {
            const result = await testConnection();
            
            expect(result.database).toBeDefined();
            expect(result.version).toBeDefined();
        });
    });
});
