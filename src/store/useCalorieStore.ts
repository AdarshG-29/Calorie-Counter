import * as dbOps from '@/db/foodEntries';
import type { FoodEntry, NewFoodEntry } from '@/db/schema';
import { getLogDate } from '@/utils/dates';
import type { SQLiteDatabase } from 'expo-sqlite';
import { create } from 'zustand';

interface CalorieState {
  selectedDate: string; // 'YYYY-MM-DD'
  entries: FoodEntry[];
  summary: { total_calories: number; total_protein: number; total_fibre: number; entry_count: number } | null;
  addFood: (db: SQLiteDatabase, entry: NewFoodEntry) => Promise<void>;
  updateFoodEntries: (db: SQLiteDatabase, entries: FoodEntry[]) => Promise<void>;
  removeFood: (db: SQLiteDatabase, id: number) => Promise<void>;
  refresh: (db: SQLiteDatabase) => Promise<void>;
  getDailySummary: (db: SQLiteDatabase) => Promise<void>;
}

export const useCalorieStore = create<CalorieState>((set, get) => ({
  selectedDate: getLogDate(),
  entries: [],
  summary: null,

  refresh: async (db) => {
    const date = get().selectedDate;
    const [entries, summary] = await Promise.all([
      dbOps.getEntriesByDate(db, date),
      dbOps.getDailySummary(db, date),
    ]);
    set({ entries, summary });
  },
  addFood: async (db, entry) => {
    await dbOps.addEntry(db, entry);
    await get().refresh(db);
  },
  updateFoodEntries: async (db, entries) => {
    await dbOps.updateEntries(db, entries);
    await get().refresh(db);
  },
  removeFood: async (db, id) => {
    await dbOps.deleteEntry(db, id);
    await get().refresh(db);
  },
  getDailySummary: async (db) => {
    const date = get().selectedDate;
    const summary = await dbOps.getDailySummary(db, date);
    set({ summary });
  }
}));