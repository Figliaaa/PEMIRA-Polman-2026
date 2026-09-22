import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// 1. Tabel Daftar Pemilih Tetap (DPT)
export const voters = sqliteTable('voters', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nim: text('nim').notNull().unique(),
  name: text('name').notNull(),
  classGroup: text('class_group').notNull(), // Kelas/Prodi
  hasVoted: integer('has_voted', { mode: 'boolean' }).notNull().default(false),
  votedAt: integer('voted_at', { mode: 'timestamp' }),
});

// 2. Tabel Pasangan Calon (Paslon)
export const candidates = sqliteTable('candidates', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  candidateNumber: integer('candidate_number').notNull().unique(), // No. Urut
  presidentialName: text('presidential_name').notNull(),
  vicePresidentialName: text('vice_presidential_name').notNull(),
  vision: text('vision').notNull(),
  mission: text('mission').notNull(), // Disimpan sebagai JSON string/text
  photoUrl: text('photo_url').notNull(),
});

// 3. Tabel Kotak Suara (ANONIM - Tanpa Relasi ke Pemilih)
export const votes = sqliteTable('votes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  candidateId: integer('candidate_id')
    .notNull()
    .references(() => candidates.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});