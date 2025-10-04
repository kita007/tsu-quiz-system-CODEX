import { Request, Response } from 'express';
import Joi from 'joi';
import { UserModel } from '../models/User';
import { comparePassword, hashPassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { logError } from '../utils/logger';

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(64).pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+/).required(),
  firstName: Joi.string().max(100).required(),
  lastName: Joi.string().max(100).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  rememberMe: Joi.boolean().default(false)
});

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      res.status(400).json({ message: 'Validation failed', details: error.details });
      return;
    }

    const existingUser = await UserModel.findOne({ email: value.email });
    if (existingUser) {
      res.status(409).json({ message: 'Email already registered' });
      return;
    }

    const hashedPassword = await hashPassword(value.password);
    const user = await UserModel.create({
      email: value.email,
      password: hashedPassword,
      firstName: value.firstName,
      lastName: value.lastName
    });

    const token = generateToken({ sub: user.id, email: user.email });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    logError('Failed to register user', error);
    res.status(500).json({ message: 'Failed to register user' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      res.status(400).json({ message: 'Validation failed', details: error.details });
      return;
    }

    const user = await UserModel.findOne({ email: value.email, isActive: true });
    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const isPasswordValid = await comparePassword(value.password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken({ sub: user.id, email: user.email });

    res.status(200).json({
      token,
      rememberMe: value.rememberMe,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    logError('Failed to login user', error);
    res.status(500).json({ message: 'Failed to login user' });
  }
};

export const me = async (req: Request, res: Response): Promise<void> => {
  if (!req.user?.sub) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }

  const user = await UserModel.findById(req.user.sub).select('-password');

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.status(200).json({ user });
};
