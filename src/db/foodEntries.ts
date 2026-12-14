import type { SQLiteDatabase } from 'expo-sqlite';
import type { FoodEntry, NewFoodEntry } from './schema';

export async function addEntry(db: SQLiteDatabase, entry: NewFoodEntry) {
  return db.runAsync(
    'INSERT INTO food_entries (date, name, calories, protein, fibre, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [entry.date, entry.name, entry.calories, entry.protein, entry.fibre, Date.now()]
  );
}

export async function updateEntries(db: SQLiteDatabase, entries: FoodEntry[]) {
  const promises = entries.map(entry =>
    db.runAsync(
      'UPDATE food_entries SET date = ?, name = ?, calories = ?, protein = ?, fibre = ? WHERE id = ?',
      [entry.date, entry.name, entry.calories, entry.protein, entry.fibre, entry.id]
    )
  );
  return Promise.all(promises);
}

export async function deleteEntry(db: SQLiteDatabase, id: number) {
  return db.runAsync('DELETE FROM food_entries WHERE id = ?', [id]);
}

export async function getEntriesByDate(db: SQLiteDatabase, date: string) {
  return db.getAllAsync<FoodEntry>(
    'SELECT * FROM food_entries WHERE date = ? ORDER BY created_at ASC', [date]
  );
}

// Calorie breakdown for one day — computed live in SQL
export async function getDailySummary(db: SQLiteDatabase, date: string) {
  return db.getFirstAsync<{
    total_calories: number; total_protein: number;
    total_fibre: number; entry_count: number;
  }>(
    `SELECT COALESCE(SUM(calories),0) AS total_calories,
            COALESCE(SUM(protein),0)  AS total_protein,
            COALESCE(SUM(fibre),0)    AS total_fibre,
            COUNT(*) AS entry_count
     FROM food_entries WHERE date = ?`, [date]
  );
}

// Weekly view: one row per day in range
export async function getTotalsByDateRange(db: SQLiteDatabase, startDate: string, endDate: string) {
  return db.getAllAsync<{ date: string; total_calories: number }>(
    `SELECT date, SUM(calories) AS total_calories
     FROM food_entries WHERE date BETWEEN ? AND ?
     GROUP BY date ORDER BY date ASC`, [startDate, endDate]
  );
}

// 30-day retention
export async function pruneOlderThan(db: SQLiteDatabase, cutoffDate: string) {
  return db.runAsync('DELETE FROM food_entries WHERE date < ?', [cutoffDate]);
}