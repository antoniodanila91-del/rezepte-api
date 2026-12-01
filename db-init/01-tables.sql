-- Rezepte-API: Teil 1 von 2 – nur die Tabellen (CREATE TABLE).
-- Läuft beim ersten Start des db-Containers als ERSTES (alphabetisch: 01 vor 02).
-- kategorien ist der Bonus zur 1:n-Beziehung. Kann dank IF NOT EXISTS erneut ausgeführt werden.

CREATE TABLE IF NOT EXISTS kategorien (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS rezepte (
    id SERIAL PRIMARY KEY,
    titel VARCHAR(255) NOT NULL,
    minuten INTEGER,
    portionen INTEGER,
    anleitung TEXT,
    bewertung INTEGER CHECK (bewertung BETWEEN 1 AND 5),
    erstellt_am TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    kategorie_id INTEGER REFERENCES kategorien(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS zutaten (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS rezept_zutaten (
    rezept_id INTEGER NOT NULL REFERENCES rezepte(id) ON DELETE CASCADE,
    zutat_id INTEGER NOT NULL REFERENCES zutaten(id),
    menge VARCHAR(100),
    PRIMARY KEY (rezept_id, zutat_id)
);
