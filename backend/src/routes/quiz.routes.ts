import { Router } from 'express';
import {
  completeQuiz,
  getRecentSessions,
  getSessionResults,
  startQuiz,
  submitAnswer
} from '../controllers/quiz.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/start', authMiddleware, startQuiz);
router.post('/answer', authMiddleware, submitAnswer);
router.post('/complete', authMiddleware, completeQuiz);
router.get('/sessions', authMiddleware, getRecentSessions);
router.get('/results/:sessionId', authMiddleware, getSessionResults);

export default router;
