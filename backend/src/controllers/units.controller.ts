import { Request, Response } from 'express';
import { UnitModel } from '../models/Unit';

export const getUnitsBySubject = async (req: Request, res: Response): Promise<void> => {
  const { subjectId } = req.params;
  const units = await UnitModel.find({ subjectId, isActive: true }).sort('unitNumber');
  res.status(200).json({ units });
};
