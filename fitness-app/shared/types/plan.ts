import { DayMeals, MealType } from './meal';

export interface PlanDay {
  date: string; // ISO date string (YYYY-MM-DD)
  isRestDay: boolean;
  exercises: string[]; // exercise IDs
  meals: DayMeals;
}

export interface Plan {
  id: string;
  startDate: string;
  endDate: string;
  mealsPerDay: number;
  days: PlanDay[];
}

export interface CreatePlanRequest {
  startDate: string;
  mealsPerDay: 3 | 4 | 5;
  days: Omit<PlanDay, 'date'>[];
}

export interface UpdateDayRequest {
  isRestDay?: boolean;
  exercises?: string[];
  meals?: DayMeals;
}

export interface UserConfig {
  mealsPerDay: 3 | 4 | 5;
  mealSlots: MealType[];
}
