import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../store/store';
import { getSessionId } from '../middleware/session';
import { ValidationError, NotFoundError } from '../utils/errors';
import { Plan, PlanDay, CreatePlanRequest, UpdateDayRequest } from '../../../shared/types';

const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getPlan = (req: Request, res: Response) => {
  const sessionId = getSessionId(req);
  const plan = store.getPlan(sessionId);
  res.json({ plan });
};

export const createPlan = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const body: CreatePlanRequest = req.body;

  // Validation
  const errors: Record<string, string> = {};

  if (!body.startDate) {
    errors.startDate = 'Start date is required';
  }

  if (![3, 4, 5].includes(body.mealsPerDay)) {
    errors.mealsPerDay = 'Meals per day must be 3, 4, or 5';
  }

  if (!Array.isArray(body.days) || body.days.length !== 14) {
    errors.days = 'Plan must contain exactly 14 days';
  }

  if (Object.keys(errors).length > 0) {
    return next(new ValidationError('Invalid plan data', errors));
  }

  const startDate = new Date(body.startDate);
  const endDate = addDays(startDate, 13);

  const days: PlanDay[] = body.days.map((day, index) => ({
    date: formatDate(addDays(startDate, index)),
    isRestDay: day.isRestDay,
    exercises: day.exercises,
    meals: day.meals,
  }));

  const plan: Plan = {
    id: `plan-${uuidv4()}`,
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
    mealsPerDay: body.mealsPerDay,
    days,
  };

  // Update config to match plan
  store.updateConfig(sessionId, body.mealsPerDay);

  const created = store.savePlan(sessionId, plan);
  res.status(201).json({ plan: created });
};

export const updateDay = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const { date } = req.params;
  const body: UpdateDayRequest = req.body;

  const plan = store.getPlan(sessionId);

  if (!plan) {
    return next(new NotFoundError('No plan exists'));
  }

  const dayIndex = plan.days.findIndex((d) => d.date === date);

  if (dayIndex === -1) {
    return next(new NotFoundError(`Day ${date} not found in plan`));
  }

  // Validate: rest days cannot have exercises
  if (body.isRestDay && body.exercises && body.exercises.length > 0) {
    return next(new ValidationError('Rest days cannot have exercises'));
  }

  // Update the day
  const day = plan.days[dayIndex];
  if (body.isRestDay !== undefined) {
    day.isRestDay = body.isRestDay;
    if (body.isRestDay) {
      day.exercises = []; // Clear exercises on rest day
    }
  }
  if (body.exercises !== undefined && !day.isRestDay) {
    day.exercises = body.exercises;
  }
  if (body.meals !== undefined) {
    day.meals = { ...day.meals, ...body.meals };
  }

  store.savePlan(sessionId, plan);
  res.json({ day });
};

export const deletePlan = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const deleted = store.deletePlan(sessionId);

  if (!deleted) {
    return next(new NotFoundError('No plan exists'));
  }

  res.status(204).send();
};
