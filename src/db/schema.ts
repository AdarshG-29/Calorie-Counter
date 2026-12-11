import * as SQLite from 'expo-sqlite';

export interface FoodEntry {
  id: number;
  date: string;        // 'YYYY-MM-DD' — the key everything maps to
  name: string;
  calories: number | null;
  protein: number | null;     // grams
  fibre: number | null;       // grams
  created_at: number;  // epoch ms
}

export type NewFoodEntry = Omit<FoodEntry, 'id' | 'created_at'>;

const DATABASE_VERSION = 1;

export async function migrateDbIfNeeded(db: SQLite.SQLiteDatabase) {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = row?.user_version ?? 0;
  if (current >= DATABASE_VERSION) return;

  await db.execAsync(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS food_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    name TEXT NOT NULL,
    calories REAL CHECK (calories >= 0),
    protein REAL CHECK (protein >= 0),
    fibre REAL CHECK (fibre >= 0),
    created_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_food_entries_date ON food_entries(date);
`);
}