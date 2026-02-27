/**
 * Configuration Jest
 */

module.exports = {
  // Environnement de test
  testEnvironment: 'node',

  // Répertoires de tests
  testMatch: ['**/__tests__/**/*.test.js'],

  // Collecte de couverture
  collectCoverageFrom: [
    'server.js',
    'src/**/*.js',
    '!node_modules/**',
    '!__tests__/**'
  ],

  // Couverture minimale requise
  coverageThreshold: {
    global: {
      branches: 40,
      functions: 40,
      lines: 40,
      statements: 40
    }
  },

  // Timeout des tests
  testTimeout: 10000,

  // Afficher les logs
  verbose: true,

  // Bail après N erreurs
  bail: false,

  // Detecter les fuite de fichiers ouvert dans les tests
  detectOpenHandles: false
};
