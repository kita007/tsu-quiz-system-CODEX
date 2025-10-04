export interface QuizAnalyticsInput {
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  unitPerformance: Array<{
    unitId: string;
    unitNumber?: number;
    unitName?: string;
    correct: number;
    total: number;
    timeSpent: number;
  }>;
}

export interface QuizAnalyticsSummary {
  accuracy: number;
  averageTimePerQuestion: number;
  unitInsights: Array<{
    unitId: string;
    unitNumber?: number;
    unitName?: string;
    accuracy: number;
    averageTime: number;
    priority: 'high' | 'medium' | 'low';
  }>;
}

export const buildAnalyticsSummary = (input: QuizAnalyticsInput): QuizAnalyticsSummary => {
  const accuracy = input.totalQuestions === 0 ? 0 : input.correctAnswers / input.totalQuestions;
  const averageTimePerQuestion = input.totalQuestions === 0 ? 0 : input.timeSpent / input.totalQuestions;

  const unitInsights = input.unitPerformance.map((unit) => {
    const unitAccuracy = unit.total === 0 ? 0 : unit.correct / unit.total;
    const averageTime = unit.total === 0 ? 0 : unit.timeSpent / unit.total;

    let priority: 'high' | 'medium' | 'low' = 'low';
    if (unitAccuracy < 0.5 || averageTime > averageTimePerQuestion * 1.5) {
      priority = 'high';
    } else if (unitAccuracy < 0.7) {
      priority = 'medium';
    }

    return {
      unitId: unit.unitId,
      unitNumber: unit.unitNumber,
      unitName: unit.unitName,
      accuracy: Number(unitAccuracy.toFixed(2)),
      averageTime: Number(averageTime.toFixed(2)),
      priority
    };
  });

  return {
    accuracy: Number(accuracy.toFixed(2)),
    averageTimePerQuestion: Number(averageTimePerQuestion.toFixed(2)),
    unitInsights
  };
};
