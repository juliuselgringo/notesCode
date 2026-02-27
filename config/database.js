const mysql = require('mysql2/promise');
require('dotenv').config();

const required = ['MYSQL_USER', 'MYSQL_HOST', 'MYSQL_DATABASE', 'MYSQL_PASSWORD'];
const missing = required.filter(v => !process.env[v]);

if(missing.length){
    console.warn('[DB][WARN] Variables manquantes (mode dégradé, db inactive):', missing);
}

let pool = null;
if(!missing.length){
    try{
        pool = mysql.createPool({
            host: process.env.MYSQL_HOST,
            user: process.env.MYSQL_USER,
            password: process.env.MYSQL_PASSWORD,
            database: process.env.MYSQL_DATABASE,
            port: process.env.MYSQL_PORT || 3306,
            
            // Options de connexion
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            
            // Timeouts
            connectTimeout: 10000,
            
            // SSL pour production (O2switch)
            ssl: process.env.NODE_ENV === 'production' ? {
                rejectUnauthorized: false
            } : false,
            
            // Encodage pour gérer les accents
            charset: 'utf8mb4'
        });
        
        console.log('[DB] Pool MySQL initialisé avec succès');
    }catch(e){
        console.error('[DB][INIT][ERROR]', e.message);
    }
}else{
    console.log('[DB] Pool non initialisé (configuration incomplète)');
}

module.exports = pool;