export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  description: string;
  sets: number;
  reps: number;
  duration: number | null; // minutes, for timed exercises
  difficulty: Difficulty;
  isCustom: boolean;
}

export interface CreateExerciseRequest {
  name: string;
  muscleGroup: MuscleGroup;
  description: string;
  sets: number;
  reps: number;
  duration?: number | null;
  difficulty: Difficulty;
}
