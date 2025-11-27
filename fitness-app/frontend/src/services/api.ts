import axios from 'axios';
import type {
  Exercise,
  CreateExerciseRequest,
  Meal,
  CreateMealRequest,
  Plan,
  CreatePlanRequest,
  UpdateDayRequest,
  PlanDay,
  UserConfig,
} from '@shared/types';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Exercise API
export const exerciseApi = {
  getAll: async (): Promise<Exercise[]> => {
    const response = await api.get<{ exercises: Exercise[] }>('/exercises');
    return response.data.exercises;
  },

  getByMuscleGroup: async (muscleGroup: string): Promise<Exercise[]> => {
    const response = await api.get<{ exercises: Exercise[] }>(`/exercises/${muscleGroup}`);
    return response.data.exercises;
  },

  create: async (data: CreateExerciseRequest): Promise<Exercise> => {
    const response = await api.post<{ exercise: Exercise }>('/exercises', data);
    return response.data.exercise;
  },
};

// Meal API
export const mealApi = {
  getAll: async (): Promise<Meal[]> => {
    const response = await api.get<{ meals: Meal[] }>('/meals');
    return response.data.meals;
  },

  create: async (data: CreateMealRequest): Promise<Meal> => {
    const response = await api.post<{ meal: Meal }>('/meals', data);
    return response.data.meal;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/meals/${id}`);
  },
};

// Plan API
export const planApi = {
  get: async (): Promise<Plan | null> => {
    const response = await api.get<{ plan: Plan | null }>('/plan');
    return response.data.plan;
  },

  create: async (data: CreatePlanRequest): Promise<Plan> => {
    const response = await api.post<{ plan: Plan }>('/plan', data);
    return response.data.plan;
  },

  updateDay: async (date: string, data: UpdateDayRequest): Promise<PlanDay> => {
    const response = await api.put<{ day: PlanDay }>(`/plan/day/${date}`, data);
    return response.data.day;
  },

  delete: async (): Promise<void> => {
    await api.delete('/plan');
  },
};

// Config API
export const configApi = {
  get: async (): Promise<UserConfig> => {
    const response = await api.get<UserConfig>('/config');
    return response.data;
  },

  update: async (mealsPerDay: 3 | 4 | 5): Promise<UserConfig> => {
    const response = await api.put<UserConfig>('/config', { mealsPerDay });
    return response.data;
  },
};

export default api;
