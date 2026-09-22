import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import path from 'path';

const dbPath = path.join(process.cwd(), 'pemira.db');
const sqlite = new Database(dbPath);

// AKTIFKAN MODE WAL & PRAGMA OPTIMASI
sqlite.pragma('journal_mode = WAL');
sqlite.pragma('synchronous = NORMAL');
sqlite.pragma('busy_timeout = 5000'); // Timeout 5 detik untuk penanganan antrean write

export const db = drizzle(sqlite, { schema });