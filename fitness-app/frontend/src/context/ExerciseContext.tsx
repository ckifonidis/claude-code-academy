import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Exercise, MuscleGroup, CreateExerciseRequest } from '@shared/types';
import { exerciseApi } from '../services/api';

interface ExerciseContextType {
  exercises: Exercise[];
  loading: boolean;
  error: string | null;
  fetchExercises: () => Promise<void>;
  addExercise: (data: CreateExerciseRequest) => Promise<Exercise>;
  filterByMuscleGroup: (group: MuscleGroup) => Exercise[];
  getExerciseById: (id: string) => Exercise | undefined;
}

const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

export const ExerciseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExercises = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await exerciseApi.getAll();
      setExercises(data);
    } catch (err) {
      setError('Failed to load exercises');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addExercise = useCallback(async (data: CreateExerciseRequest): Promise<Exercise> => {
    const exercise = await exerciseApi.create(data);
    setExercises((prev) => [...prev, exercise]);
    return exercise;
  }, []);

  const filterByMuscleGroup = useCallback(
    (group: MuscleGroup): Exercise[] => {
      return exercises.filter((ex) => ex.muscleGroup === group);
    },
    [exercises]
  );

  const getExerciseById = useCallback(
    (id: string): Exercise | undefined => {
      return exercises.find((ex) => ex.id === id);
    },
    [exercises]
  );

  useEffect(() => {
    fetchExercises();
  }, [fetchExercises]);

  return (
    <ExerciseContext.Provider
      value={{
        exercises,
        loading,
        error,
        fetchExercises,
        addExercise,
        filterByMuscleGroup,
        getExerciseById,
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
};

export const useExercises = (): ExerciseContextType => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercises must be used within an ExerciseProvider');
  }
  return context;
};
