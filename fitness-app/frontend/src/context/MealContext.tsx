import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Meal, CreateMealRequest } from '@shared/types';
import { mealApi } from '../services/api';

interface MealContextType {
  meals: Meal[];
  loading: boolean;
  error: string | null;
  fetchMeals: () => Promise<void>;
  addMeal: (data: CreateMealRequest) => Promise<Meal>;
  deleteMeal: (id: string) => Promise<void>;
  getMealById: (id: string) => Meal | undefined;
}

const MealContext = createContext<MealContextType | undefined>(undefined);

export const MealProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMeals = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await mealApi.getAll();
      setMeals(data);
    } catch (err) {
      setError('Failed to load meals');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addMeal = useCallback(async (data: CreateMealRequest): Promise<Meal> => {
    const meal = await mealApi.create(data);
    setMeals((prev) => [...prev, meal]);
    return meal;
  }, []);

  const deleteMeal = useCallback(async (id: string): Promise<void> => {
    await mealApi.delete(id);
    setMeals((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const getMealById = useCallback(
    (id: string): Meal | undefined => {
      return meals.find((m) => m.id === id);
    },
    [meals]
  );

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  return (
    <MealContext.Provider
      value={{
        meals,
        loading,
        error,
        fetchMeals,
        addMeal,
        deleteMeal,
        getMealById,
      }}
    >
      {children}
    </MealContext.Provider>
  );
};

export const useMeals = (): MealContextType => {
  const context = useContext(MealContext);
  if (!context) {
    throw new Error('useMeals must be used within a MealProvider');
  }
  return context;
};
