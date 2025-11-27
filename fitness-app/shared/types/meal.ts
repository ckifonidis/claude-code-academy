export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack1' | 'snack2';

export interface Meal {
  id: string;
  name: string;
  mealType: MealType;
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
}

export interface DayMeals {
  breakfast?: string; // meal ID
  lunch?: string;
  dinner?: string;
  snack1?: string;
  snack2?: string;
}

export interface CreateMealRequest {
  name: string;
  mealType: MealType;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
