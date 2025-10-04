import { Request, Response } from 'express';
import Joi from 'joi';
import { QuestionModel } from '../models/Question';
import { QuizSessionModel } from '../models/QuizSession';
import { UserAnswerModel } from '../models/UserAnswer';
import { UnitModel } from '../models/Unit';
import { buildAnalyticsSummary } from '../utils/analytics';
import { logError } from '../utils/logger';

const startQuizSchema = Joi.object({
  unitId: Joi.string().required(),
  limit: Joi.number().min(1).max(50).default(20)
});

const answerSchema = Joi.object({
  sessionId: Joi.string().required(),
  questionId: Joi.string().required(),
  selectedAnswer: Joi.string().valid('A', 'B', 'C', 'D', 'E').required(),
  timeSpent: Joi.number().min(0).required()
});

const completeSchema = Joi.object({
  sessionId: Joi.string().required()
});

export const startQuiz = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = startQuizSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: 'Validation failed', details: error.details });
    return;
  }

  try {
    const questions = await QuestionModel.find({ unitId: value.unitId })
      .sort({ createdAt: -1 })
      .limit(value.limit);

    const session = await QuizSessionModel.create({
      userId: req.user?.sub,
      unitId: value.unitId,
      startTime: new Date(),
      totalQuestions: questions.length,
      correctAnswers: 0,
      scorePercentage: 0,
      timeSpent: 0,
      isCompleted: false
    });

    res.status(201).json({ sessionId: session.id, questions });
  } catch (err) {
    logError('Failed to start quiz session', err);
    res.status(500).json({ message: 'Failed to start quiz session' });
  }
};

export const submitAnswer = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = answerSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: 'Validation failed', details: error.details });
    return;
  }

  try {
    const question = await QuestionModel.findById(value.questionId);
    if (!question) {
      res.status(404).json({ message: 'Question not found' });
      return;
    }

    const isCorrect = question.correctAnswer === value.selectedAnswer;

    const userAnswer = await UserAnswerModel.create({
      userId: req.user?.sub,
      questionId: question.id,
      selectedAnswer: value.selectedAnswer,
      isCorrect,
      timeSpent: value.timeSpent,
      sessionId: value.sessionId
    });

    res.status(201).json({
      answer: userAnswer,
      feedback: {
        isCorrect,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        reference: question.reference
      }
    });
  } catch (err) {
    logError('Failed to submit answer', err);
    res.status(500).json({ message: 'Failed to submit answer' });
  }
};

export const completeQuiz = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = completeSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: 'Validation failed', details: error.details });
    return;
  }

  try {
    const answers = await UserAnswerModel.find({ sessionId: value.sessionId });
    const session = await QuizSessionModel.findById(value.sessionId);

    if (!session) {
      res.status(404).json({ message: 'Session not found' });
      return;
    }

    const correctAnswers = answers.filter((answer) => answer.isCorrect).length;
    const timeSpent = answers.reduce((total, answer) => total + answer.timeSpent, 0);
    const scorePercentage = session.totalQuestions
      ? Math.round((correctAnswers / session.totalQuestions) * 100)
      : 0;

    session.correctAnswers = correctAnswers;
    session.endTime = new Date();
    session.timeSpent = timeSpent;
    session.scorePercentage = scorePercentage;
    session.isCompleted = true;
    await session.save();

    const unit = await UnitModel.findById(session.unitId);

    const analytics = buildAnalyticsSummary({
      totalQuestions: session.totalQuestions,
      correctAnswers,
      timeSpent,
      unitPerformance: [
        {
          unitId: session.unitId.toString(),
          unitNumber: unit?.unitNumber,
          unitName: unit?.unitName,
          correct: correctAnswers,
          total: session.totalQuestions,
          timeSpent
        }
      ]
    });

    res.status(200).json({ session, analytics, answers });
  } catch (err) {
    logError('Failed to complete quiz session', err);
    res.status(500).json({ message: 'Failed to complete quiz session' });
  }
};

export const getRecentSessions = async (req: Request, res: Response): Promise<void> => {
  try {
    const sessions = await QuizSessionModel.find({ userId: req.user?.sub })
      .sort({ startTime: -1 })
      .limit(10);

    res.status(200).json({ sessions });
  } catch (err) {
    logError('Failed to load quiz sessions', err);
    res.status(500).json({ message: 'Failed to load quiz sessions' });
  }
};

export const getSessionResults = async (req: Request, res: Response): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const session = await QuizSessionModel.findOne({ _id: sessionId, userId: req.user?.sub });
    if (!session) {
      res.status(404).json({ message: 'Session not found' });
      return;
    }

    const answers = await UserAnswerModel.find({ sessionId }).sort({ answeredAt: 1 });
    const unit = await UnitModel.findById(session.unitId);
    const analytics = buildAnalyticsSummary({
      totalQuestions: session.totalQuestions,
      correctAnswers: session.correctAnswers,
      timeSpent: session.timeSpent,
      unitPerformance: [
        {
          unitId: session.unitId.toString(),
          unitNumber: unit?.unitNumber,
          unitName: unit?.unitName,
          correct: session.correctAnswers,
          total: session.totalQuestions,
          timeSpent: session.timeSpent
        }
      ]
    });

    res.status(200).json({ session, analytics, answers });
  } catch (err) {
    logError('Failed to load session results', err);
    res.status(500).json({ message: 'Failed to load session results' });
  }
};
