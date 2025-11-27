import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/store';
import { getSessionId } from '../middleware/session';
import { ValidationError, NotFoundError } from '../utils/errors';
import { MealType, CreateMealRequest } from '../../../shared/types';

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack1', 'snack2'];

export const getAllMeals = (req: Request, res: Response) => {
  const sessionId = getSessionId(req);
  const meals = store.getAllMeals(sessionId);
  res.json({ meals });
};

export const createMeal = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const body: CreateMealRequest = req.body;

  // Validation
  const errors: Record<string, string> = {};

  if (!body.name || body.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  if (!body.mealType || !MEAL_TYPES.includes(body.mealType)) {
    errors.mealType = `Must be one of: ${MEAL_TYPES.join(', ')}`;
  }

  if (typeof body.calories !== 'number' || body.calories < 0) {
    errors.calories = 'Calories must be a non-negative number';
  }

  if (typeof body.protein !== 'number' || body.protein < 0) {
    errors.protein = 'Protein must be a non-negative number';
  }

  if (typeof body.carbs !== 'number' || body.carbs < 0) {
    errors.carbs = 'Carbs must be a non-negative number';
  }

  if (typeof body.fat !== 'number' || body.fat < 0) {
    errors.fat = 'Fat must be a non-negative number';
  }

  if (Object.keys(errors).length > 0) {
    return next(new ValidationError('Invalid meal data', errors));
  }

  const meal = {
    id: `meal-${uuidv4()}`,
    name: body.name.trim(),
    mealType: body.mealType,
    calories: body.calories,
    protein: body.protein,
    carbs: body.carbs,
    fat: body.fat,
  };

  const created = store.addMeal(sessionId, meal);
  res.status(201).json({ meal: created });
};

export const deleteMeal = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const { id } = req.params;

  const deleted = store.deleteMeal(sessionId, id);

  if (!deleted) {
    return next(new NotFoundError(`Meal with id ${id} not found`));
  }

  res.status(204).send();
};
