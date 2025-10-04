export interface Subject {
  _id: string;
  subjectCode: string;
  subjectName: string;
  description?: string;
  units: Unit[];
}

export interface Unit {
  _id: string;
  subjectId: string;
  unitNumber: number;
  unitName: string;
  description?: string;
}

export interface Question {
  _id: string;
  unitId: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctAnswer: string;
  explanation: string;
  reference: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizSession {
  _id: string;
  unitId: string;
  startTime: string;
  endTime?: string;
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  timeSpent: number;
  isCompleted: boolean;
}

export interface DashboardStats {
  stats: {
    totalQuestions: number;
    correctAnswers: number;
    averageScore: number;
    totalTimeSpent: number;
  };
  sessions: QuizSession[];
  weaknesses: WeaknessInsight[];
  unitInsights: WeaknessInsight[];
}

export interface WeaknessInsight {
  unitId: string;
  unitName?: string;
  unitNumber?: number;
  accuracy: number;
  timeSpent: number;
  priority: 'high' | 'medium' | 'low';
}

export interface QuizAnalytics {
  session: QuizSession;
  analytics: {
    accuracy: number;
    averageTimePerQuestion: number;
    unitInsights: WeaknessInsight[];
  };
  answers: Array<{
    _id: string;
    questionId: string;
    selectedAnswer: string;
    isCorrect: boolean;
    timeSpent: number;
  }>;
}
