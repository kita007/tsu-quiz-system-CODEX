import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

export const validateBody = (schema: Joi.ObjectSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });

    if (error) {
      res.status(400).json({
        message: 'Validation failed',
        details: error.details.map((detail) => detail.message)
      });
      return;
    }

    req.body = value;
    next();
  };
