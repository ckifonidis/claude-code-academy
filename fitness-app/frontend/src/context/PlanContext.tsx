import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Plan, PlanDay, DayMeals, MealType, CreatePlanRequest } from '@shared/types';
import { planApi } from '../services/api';

export interface WizardData {
  startDate: string;
  mealsPerDay: 3 | 4 | 5;
  restDays: string[];
  dayExercises: Record<string, string[]>;
  dayMeals: Record<string, DayMeals>;
}

interface PlanContextType {
  plan: Plan | null;
  loading: boolean;
  error: string | null;
  currentStep: number;
  wizardData: WizardData;
  fetchPlan: () => Promise<void>;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStartDate: (date: string) => void;
  setMealsPerDay: (count: 3 | 4 | 5) => void;
  toggleRestDay: (date: string) => void;
  setDayExercises: (date: string, exercises: string[]) => void;
  setDayMeal: (date: string, slot: MealType, mealId: string | undefined) => void;
  savePlan: () => Promise<void>;
  deletePlan: () => Promise<void>;
  resetWizard: () => void;
}

const getDefaultWizardData = (): WizardData => ({
  startDate: new Date().toISOString().split('T')[0],
  mealsPerDay: 3,
  restDays: [],
  dayExercises: {},
  dayMeals: {},
});

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export const PlanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [wizardData, setWizardData] = useState<WizardData>(getDefaultWizardData());

  const fetchPlan = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await planApi.get();
      setPlan(data);
    } catch (err) {
      setError('Failed to load plan');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => prev + 1);
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  }, []);

  const setStartDate = useCallback((date: string) => {
    setWizardData((prev) => ({ ...prev, startDate: date }));
  }, []);

  const setMealsPerDay = useCallback((count: 3 | 4 | 5) => {
    setWizardData((prev) => ({ ...prev, mealsPerDay: count }));
  }, []);

  const toggleRestDay = useCallback((date: string) => {
    setWizardData((prev) => {
      const restDays = prev.restDays.includes(date)
        ? prev.restDays.filter((d) => d !== date)
        : [...prev.restDays, date];

      // Clear exercises for rest days
      const dayExercises = { ...prev.dayExercises };
      if (restDays.includes(date)) {
        delete dayExercises[date];
      }

      return { ...prev, restDays, dayExercises };
    });
  }, []);

  const setDayExercises = useCallback((date: string, exercises: string[]) => {
    setWizardData((prev) => ({
      ...prev,
      dayExercises: { ...prev.dayExercises, [date]: exercises },
    }));
  }, []);

  const setDayMeal = useCallback((date: string, slot: MealType, mealId: string | undefined) => {
    setWizardData((prev) => {
      const dayMeals = { ...prev.dayMeals };
      if (!dayMeals[date]) {
        dayMeals[date] = {};
      }
      if (mealId) {
        dayMeals[date] = { ...dayMeals[date], [slot]: mealId };
      } else {
        const { [slot]: _, ...rest } = dayMeals[date];
        dayMeals[date] = rest;
      }
      return { ...prev, dayMeals };
    });
  }, []);

  const savePlan = useCallback(async () => {
    const startDate = new Date(wizardData.startDate);
    const days: Omit<PlanDay, 'date'>[] = [];

    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      days.push({
        isRestDay: wizardData.restDays.includes(dateStr),
        exercises: wizardData.dayExercises[dateStr] || [],
        meals: wizardData.dayMeals[dateStr] || {},
      });
    }

    const request: CreatePlanRequest = {
      startDate: wizardData.startDate,
      mealsPerDay: wizardData.mealsPerDay,
      days,
    };

    try {
      setLoading(true);
      const created = await planApi.create(request);
      setPlan(created);
    } catch (err) {
      setError('Failed to save plan');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [wizardData]);

  const deletePlan = useCallback(async () => {
    try {
      setLoading(true);
      await planApi.delete();
      setPlan(null);
    } catch (err) {
      setError('Failed to delete plan');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const resetWizard = useCallback(() => {
    setCurrentStep(0);
    setWizardData(getDefaultWizardData());
  }, []);

  useEffect(() => {
    fetchPlan();
  }, [fetchPlan]);

  return (
    <PlanContext.Provider
      value={{
        plan,
        loading,
        error,
        currentStep,
        wizardData,
        fetchPlan,
        setCurrentStep,
        nextStep,
        prevStep,
        setStartDate,
        setMealsPerDay,
        toggleRestDay,
        setDayExercises,
        setDayMeal,
        savePlan,
        deletePlan,
        resetWizard,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
};

export const usePlan = (): PlanContextType => {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan must be used within a PlanProvider');
  }
  return context;
};
