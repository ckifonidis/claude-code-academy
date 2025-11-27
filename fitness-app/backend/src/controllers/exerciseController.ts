import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/store';
import { getSessionId } from '../middleware/session';
import { ValidationError } from '../utils/errors';
import { MuscleGroup, Difficulty, CreateExerciseRequest } from '../../../shared/types';

const MUSCLE_GROUPS: MuscleGroup[] = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'];
const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export const getAllExercises = (req: Request, res: Response) => {
  const sessionId = getSessionId(req);
  const exercises = store.getAllExercises(sessionId);
  res.json({ exercises });
};

export const getExercisesByMuscleGroup = (req: Request, res: Response, next: NextFunction) => {
  const { muscleGroup } = req.params;

  if (!MUSCLE_GROUPS.includes(muscleGroup as MuscleGroup)) {
    return next(new ValidationError(`Invalid muscle group: ${muscleGroup}`, {
      muscleGroup: `Must be one of: ${MUSCLE_GROUPS.join(', ')}`
    }));
  }

  const sessionId = getSessionId(req);
  const exercises = store.getExercisesByMuscleGroup(sessionId, muscleGroup);
  res.json({ exercises });
};

export const createExercise = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const body: CreateExerciseRequest = req.body;

  // Validation
  const errors: Record<string, string> = {};

  if (!body.name || body.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  if (!body.muscleGroup || !MUSCLE_GROUPS.includes(body.muscleGroup)) {
    errors.muscleGroup = `Must be one of: ${MUSCLE_GROUPS.join(', ')}`;
  }

  if (!body.description || body.description.trim().length === 0) {
    errors.description = 'Description is required';
  }

  if (typeof body.sets !== 'number' || body.sets < 1) {
    errors.sets = 'Sets must be a positive number';
  }

  if (typeof body.reps !== 'number' || body.reps < 1) {
    errors.reps = 'Reps must be a positive number';
  }

  if (!body.difficulty || !DIFFICULTIES.includes(body.difficulty)) {
    errors.difficulty = `Must be one of: ${DIFFICULTIES.join(', ')}`;
  }

  if (Object.keys(errors).length > 0) {
    return next(new ValidationError('Invalid exercise data', errors));
  }

  const exercise = {
    id: `ex-custom-${uuidv4()}`,
    name: body.name.trim(),
    muscleGroup: body.muscleGroup,
    description: body.description.trim(),
    sets: body.sets,
    reps: body.reps,
    duration: body.duration ?? null,
    difficulty: body.difficulty,
    isCustom: true,
  };

  const created = store.addCustomExercise(sessionId, exercise);
  res.status(201).json({ exercise: created });
};
