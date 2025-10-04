import { Router } from 'express';
import { getSubjects } from '../controllers/subjects.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', authMiddleware, getSubjects);

export default router;
