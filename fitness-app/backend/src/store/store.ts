import { Exercise, Meal, Plan, UserConfig, MealType } from '../../../shared/types';
import defaultExercises from '../data/exercises.json';

export interface SessionData {
  config: UserConfig;
  customExercises: Exercise[];
  meals: Meal[];
  plan: Plan | null;
}

class Store {
  private sessions: Map<string, SessionData> = new Map();
  private defaultExercises: Exercise[];

  constructor() {
    this.defaultExercises = defaultExercises as Exercise[];
  }

  private getDefaultConfig(): UserConfig {
    return {
      mealsPerDay: 3,
      mealSlots: ['breakfast', 'lunch', 'dinner'],
    };
  }

  private getMealSlots(mealsPerDay: 3 | 4 | 5): MealType[] {
    const slots: MealType[] = ['breakfast', 'lunch', 'dinner'];
    if (mealsPerDay >= 4) slots.push('snack1');
    if (mealsPerDay >= 5) slots.push('snack2');
    return slots;
  }

  getOrCreateSession(sessionId: string): SessionData {
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, {
        config: this.getDefaultConfig(),
        customExercises: [],
        meals: [],
        plan: null,
      });
    }
    return this.sessions.get(sessionId)!;
  }

  getSession(sessionId: string): SessionData | undefined {
    return this.sessions.get(sessionId);
  }

  // Exercise methods
  getAllExercises(sessionId: string): Exercise[] {
    const session = this.getOrCreateSession(sessionId);
    return [...this.defaultExercises, ...session.customExercises];
  }

  getExercisesByMuscleGroup(sessionId: string, muscleGroup: string): Exercise[] {
    return this.getAllExercises(sessionId).filter(
      (ex) => ex.muscleGroup === muscleGroup
    );
  }

  getExerciseById(sessionId: string, exerciseId: string): Exercise | undefined {
    return this.getAllExercises(sessionId).find((ex) => ex.id === exerciseId);
  }

  addCustomExercise(sessionId: string, exercise: Exercise): Exercise {
    const session = this.getOrCreateSession(sessionId);
    session.customExercises.push(exercise);
    return exercise;
  }

  // Meal methods
  getAllMeals(sessionId: string): Meal[] {
    const session = this.getOrCreateSession(sessionId);
    return session.meals;
  }

  getMealById(sessionId: string, mealId: string): Meal | undefined {
    const session = this.getOrCreateSession(sessionId);
    return session.meals.find((m) => m.id === mealId);
  }

  addMeal(sessionId: string, meal: Meal): Meal {
    const session = this.getOrCreateSession(sessionId);
    session.meals.push(meal);
    return meal;
  }

  deleteMeal(sessionId: string, mealId: string): boolean {
    const session = this.getOrCreateSession(sessionId);
    const index = session.meals.findIndex((m) => m.id === mealId);
    if (index !== -1) {
      session.meals.splice(index, 1);
      return true;
    }
    return false;
  }

  // Plan methods
  getPlan(sessionId: string): Plan | null {
    const session = this.getOrCreateSession(sessionId);
    return session.plan;
  }

  savePlan(sessionId: string, plan: Plan): Plan {
    const session = this.getOrCreateSession(sessionId);
    session.plan = plan;
    return plan;
  }

  deletePlan(sessionId: string): boolean {
    const session = this.getOrCreateSession(sessionId);
    if (session.plan) {
      session.plan = null;
      return true;
    }
    return false;
  }

  // Config methods
  getConfig(sessionId: string): UserConfig {
    const session = this.getOrCreateSession(sessionId);
    return session.config;
  }

  updateConfig(sessionId: string, mealsPerDay: 3 | 4 | 5): UserConfig {
    const session = this.getOrCreateSession(sessionId);
    session.config = {
      mealsPerDay,
      mealSlots: this.getMealSlots(mealsPerDay),
    };
    return session.config;
  }
}

export const store = new Store();
