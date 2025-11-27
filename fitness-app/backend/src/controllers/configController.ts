import { Request, Response, NextFunction } from 'express';
import { store } from '../store/store';
import { getSessionId } from '../middleware/session';
import { ValidationError } from '../utils/errors';

export const getConfig = (req: Request, res: Response) => {
  const sessionId = getSessionId(req);
  const config = store.getConfig(sessionId);
  res.json(config);
};

export const updateConfig = (req: Request, res: Response, next: NextFunction) => {
  const sessionId = getSessionId(req);
  const { mealsPerDay } = req.body;

  if (![3, 4, 5].includes(mealsPerDay)) {
    return next(new ValidationError('Meals per day must be 3, 4, or 5'));
  }

  const config = store.updateConfig(sessionId, mealsPerDay);
  res.json(config);
};
