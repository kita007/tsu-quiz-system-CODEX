import { Request, Response } from 'express';
import { QuizSessionModel } from '../models/QuizSession';
import { UserAnswerModel } from '../models/UserAnswer';
import { UnitModel } from '../models/Unit';
import { QuestionModel } from '../models/Question';

export const getDashboard = async (req: Request, res: Response): Promise<void> => {
  const userId = req.user?.sub;

  const [sessions, answers, units] = await Promise.all([
    QuizSessionModel.find({ userId }).sort({ startTime: -1 }).limit(5),
    UserAnswerModel.find({ userId }),
    UnitModel.find({ isActive: true })
  ]);

  const questionIds = answers.map((answer) => answer.questionId);
  const questions = await QuestionModel.find({ _id: { $in: questionIds } }, 'unitId');
  const questionUnitMap = new Map(questions.map((question) => [question.id, question.unitId.toString()]));

  const unitStats = new Map<
    string,
    { total: number; correct: number; timeSpent: number; unit: (typeof units)[number] }
  >();

  answers.forEach((answer) => {
    const unitId = questionUnitMap.get(answer.questionId.toString());
    if (!unitId) return;

    const existing = unitStats.get(unitId) ?? {
      total: 0,
      correct: 0,
      timeSpent: 0,
      unit: units.find((unit) => unit.id === unitId)
    };

    existing.total += 1;
    existing.timeSpent += answer.timeSpent;
    if (answer.isCorrect) {
      existing.correct += 1;
    }

    unitStats.set(unitId, existing);
  });

  const totalQuestions = answers.length;
  const correctAnswers = answers.filter((answer) => answer.isCorrect).length;
  const totalTime = answers.reduce((total, answer) => total + answer.timeSpent, 0);
  const averageScore = sessions.length
    ? sessions.reduce((sum, session) => sum + session.scorePercentage, 0) / sessions.length
    : 0;

  const unitInsights = Array.from(unitStats.values()).map((item) => {
    const accuracy = item.total ? item.correct / item.total : 0;
    let priority: 'high' | 'medium' | 'low' = 'low';
    if (accuracy < 0.5) {
      priority = 'high';
    } else if (accuracy < 0.7) {
      priority = 'medium';
    }

    return {
      unitId: item.unit?.id ?? '',
      unitName: item.unit?.unitName ?? '',
      unitNumber: item.unit?.unitNumber ?? 0,
      accuracy: Number(accuracy.toFixed(2)),
      timeSpent: item.timeSpent,
      priority
    };
  });

  const weaknesses = unitInsights
    .filter((unit) => unit.priority !== 'low')
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);

  res.status(200).json({
    stats: {
      totalQuestions,
      correctAnswers,
      averageScore: Number(averageScore.toFixed(2)),
      totalTimeSpent: totalTime
    },
    sessions,
    weaknesses,
    unitInsights
  });
};
