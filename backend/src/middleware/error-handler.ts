import { NextFunction, Request, Response } from 'express';
import { logError } from '../utils/logger';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
  logError(err.message, err);
  res.status(500).json({ message: 'Unexpected server error' });
};
