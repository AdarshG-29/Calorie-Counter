import { NewFoodEntry } from "@/db/schema";
import { useCalorieStore } from "@/store/useCalorieStore";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect } from "react";

export function useCalories() {
    const db = useSQLiteContext(); // db fetched once, here
    const store = useCalorieStore();

    useEffect(() => { store.refresh(db); }, [db]);

    const addFood = (foodInput: string) => {
        if (!foodInput) return;

        const entry: NewFoodEntry = {
            date: store.selectedDate,
            name: foodInput,
            calories: null,
            protein: null,
            fibre: null,
        }
        store.addFood(db, entry);
    }
    return {
        ...store,
        addFood,
        removeFood: (id: number) => store.removeFood(db, id),
        setDate: (date: string) => store.setDate(db, date),
    };
}