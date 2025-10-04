import { Router } from 'express';
import { getUnitsBySubject } from '../controllers/units.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/:subjectId', authMiddleware, getUnitsBySubject);

export default router;
