import React from 'react';
import { ConfigProvider } from './ConfigContext';
import { ExerciseProvider } from './ExerciseContext';
import { MealProvider } from './MealContext';
import { PlanProvider } from './PlanContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ConfigProvider>
      <ExerciseProvider>
        <MealProvider>
          <PlanProvider>{children}</PlanProvider>
        </MealProvider>
      </ExerciseProvider>
    </ConfigProvider>
  );
};

export { useConfig } from './ConfigContext';
export { useExercises } from './ExerciseContext';
export { useMeals } from './MealContext';
export { usePlan } from './PlanContext';
