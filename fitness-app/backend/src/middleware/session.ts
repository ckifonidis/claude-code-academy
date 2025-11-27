import { Request, Response, NextFunction } from 'express';

declare module 'express-session' {
  interface SessionData {
    initialized: boolean;
  }
}

export const ensureSession = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session.initialized) {
    req.session.initialized = true;
  }
  next();
};

export const getSessionId = (req: Request): string => {
  return req.sessionID;
};
