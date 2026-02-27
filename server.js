const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

const allowedOrigins = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'https://notescode.juliuselgringo.fr'
];

// Factory function pour créer l'app Express
function createApp() {
    const app = express();

    app.use(cors({
        origin: (origin, cb) => {
            if (!origin) return cb(null, true); // requêtes internes / same-origin
            if (allowedOrigins.includes(origin)) return cb(null, true);
            return cb(new Error('Origin non autorisée: ' + origin), false);
        },
        credentials: true
    }));

    app.use(express.json());
    app.use(cookieParser());

    app.use(express.static(path.join(__dirname, 'public')));

    app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'))
    })

    app.get('/index.html', (req, res) => {
        res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'))
    })

    // Health check endpoint pour les tests
    app.get('/api/health', (req, res) => {
        res.json({ status: 'ok', message: 'Serveur en bonne santé' });
    })

    return app;
}

const app = createApp();

// Listen only if not running tests
if (typeof PhusionPassenger !== 'undefined') {
    // Mode production avec Passenger (o2switch)
    app.listen('passenger');
} else if (process.env.NODE_ENV !== 'test') {
    // Mode développement local
    app.listen(PORT, () => {
        console.log(`🚀 Serveur démarré sur le port ${PORT}!`);
    });
}

module.exports = { app, createApp };