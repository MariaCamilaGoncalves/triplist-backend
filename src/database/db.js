import { DatabaseSync } from 'node:sqlite'

// Em produção (Railway), defina DB_PATH apontando para o disco persistente,
// ex: /data/banco.db — assim os dados não se perdem a cada novo deploy.
const caminhoDoBanco = process.env.DB_PATH || 'banco.db'

export const db = new DatabaseSync(caminhoDoBanco)

db.exec('PRAGMA foreign_keys = ON;')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    password   TEXT NOT NULL,
    avatar     TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS trips (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    destination TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date   TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'Planejamento',
    image      TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS days (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    trip_id    INTEGER REFERENCES trips(id) ON DELETE CASCADE,
    date       TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS places (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    day_id     INTEGER REFERENCES days(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    address    TEXT,
    time       TEXT,
    notes      TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );
`)

// Migração: se o banco já existia antes da coluna "avatar" ser criada, adiciona agora.
try {
  db.exec('ALTER TABLE users ADD COLUMN avatar TEXT;')
} catch {
  // coluna já existe, ignora
}