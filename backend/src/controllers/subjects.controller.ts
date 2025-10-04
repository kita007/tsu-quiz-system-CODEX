import { Request, Response } from 'express';
import { SubjectModel } from '../models/Subject';

export const getSubjects = async (_req: Request, res: Response): Promise<void> => {
  const subjects = await SubjectModel.find({ isActive: true }).populate('units');
  res.status(200).json({ subjects });
};
