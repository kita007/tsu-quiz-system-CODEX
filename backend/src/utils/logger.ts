import morgan from 'morgan';
import { RequestHandler } from 'express';

export const httpLogger = (): RequestHandler =>
  morgan(':method :url :status :res[content-length] - :response-time ms');

export const logInfo = (message: string): void => {
  console.log(`[INFO] ${message}`);
};

export const logError = (message: string, error?: unknown): void => {
  console.error(`[ERROR] ${message}`, error);
};
