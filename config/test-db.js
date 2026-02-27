const pool = require('./database');

async function testConnection() {
    if (!pool) {
        throw new Error('Pool non initialisé');
    }

    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        const [dbInfo] = await pool.query('SELECT DATABASE() as db, VERSION() as version');
        
        return {
            success: true,
            message: 'Connexion MySQL réussie',
            test: rows[0].result,
            database: dbInfo[0].db,
            version: dbInfo[0].version
        };
    } catch (error) {
        throw new Error('Erreur de connexion: ' + error.message);
    }
}

module.exports = { testConnection };

