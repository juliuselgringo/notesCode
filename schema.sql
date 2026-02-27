-- Base de données pour notes d'apprentissage développement
-- Date de création : 1 février 2026
-- SGBD : MySQL 5.7+ / MariaDB 10.2+
-- Encodage : UTF-8 (utf8mb4)

-- Suppression et création de la base de données (pour le développement)
DROP DATABASE IF EXISTS notes_dev;
CREATE DATABASE notes_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE notes_dev;

-- Table des domaines (langages, frameworks, etc.)
CREATE TABLE domaines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des sous-domaines (concepts spécifiques)
CREATE TABLE sous_domaines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    domaine_id INT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_sous_domaine (nom, domaine_id),
    FOREIGN KEY (domaine_id) REFERENCES domaines(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des cadres (formations, youtubeurs, projets)
CREATE TABLE cadres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    type VARCHAR(50), -- 'formation', 'youtubeur', 'projet', 'livre', etc.
    url VARCHAR(500), -- lien vers la ressource si applicable
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table principale des notes
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    contenu_texte TEXT, -- contenu textuel de la note
    domaine_id INT NOT NULL,
    sous_domaine_id INT,
    cadre_id INT,
    date_apprentissage DATE, -- quand tu as appris ce concept
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (domaine_id) REFERENCES domaines(id) ON DELETE CASCADE,
    FOREIGN KEY (sous_domaine_id) REFERENCES sous_domaines(id) ON DELETE SET NULL,
    FOREIGN KEY (cadre_id) REFERENCES cadres(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des snippets de code
CREATE TABLE snippets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    note_id INT NOT NULL,
    titre VARCHAR(150),
    langage VARCHAR(50), -- 'php', 'javascript', 'sql', etc.
    code TEXT NOT NULL,
    commentaire TEXT,
    ordre INT DEFAULT 0, -- pour trier les snippets d'une même note
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des ressources externes (liens GitHub, sites, etc.)
CREATE TABLE ressources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    note_id INT NOT NULL,
    titre VARCHAR(200),
    url VARCHAR(500) NOT NULL,
    type VARCHAR(50), -- 'github', 'documentation', 'article', 'video', etc.
    description TEXT,
    ordre INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des photos (stockage en base de données)
CREATE TABLE photos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    note_id INT NOT NULL,
    titre VARCHAR(150),
    nom_fichier_original VARCHAR(255) NOT NULL, -- nom d'origine du fichier uploadé
    mime_type VARCHAR(50) NOT NULL, -- 'image/png', 'image/jpeg'
    image_data MEDIUMBLOB NOT NULL, -- stockage de l'image (max ~16MB)
    taille_octets INT, -- taille du fichier en octets
    legende TEXT,
    ordre INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index pour améliorer les performances
CREATE INDEX idx_notes_domaine ON notes(domaine_id);
CREATE INDEX idx_notes_sous_domaine ON notes(sous_domaine_id);
CREATE INDEX idx_notes_cadre ON notes(cadre_id);
CREATE INDEX idx_notes_date ON notes(date_apprentissage);
CREATE INDEX idx_sous_domaines_domaine ON sous_domaines(domaine_id);
CREATE INDEX idx_snippets_note ON snippets(note_id);
CREATE INDEX idx_ressources_note ON ressources(note_id);
CREATE INDEX idx_photos_note ON photos(note_id);
