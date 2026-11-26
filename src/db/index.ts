import * as SQLite from 'expo-sqlite';
export const db = SQLite.openDatabaseSync('inkwell.db');

export function migrate() {
  db.execSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      title TEXT NOT NULL, author TEXT, narrator TEXT, series TEXT, series_no REAL,
      description TEXT, cover_uri TEXT, file_uri TEXT NOT NULL,
      progress REAL NOT NULL DEFAULT 0, position REAL NOT NULL DEFAULT 0,
      favourite INTEGER NOT NULL DEFAULT 0,
      added_at INTEGER NOT NULL, last_opened_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS book_facts (
      id INTEGER PRIMARY KEY AUTOINCREMENT, book_id INTEGER NOT NULL,
      text TEXT NOT NULL, source TEXT NOT NULL, shown INTEGER NOT NULL DEFAULT 0
    );
  `);
}

export type BookRow = {
  id: number; type: 'audio' | 'epub' | 'pdf'; title: string; author: string | null;
  narrator: string | null; series: string | null; series_no: number | null;
  description: string | null; cover_uri: string | null; file_uri: string;
  progress: number; position: number; favourite: number; added_at: number; last_opened_at: number | null;
};
