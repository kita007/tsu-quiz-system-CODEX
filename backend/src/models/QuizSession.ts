import { Schema, model, Document, Types } from 'mongoose';

export interface QuizSessionDocument extends Document {
  userId: Types.ObjectId;
  unitId: Types.ObjectId;
  startTime: Date;
  endTime?: Date;
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  timeSpent: number;
  isCompleted: boolean;
}

const quizSessionSchema = new Schema<QuizSessionDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    unitId: { type: Schema.Types.ObjectId, ref: 'Unit', required: true },
    startTime: { type: Date, default: () => new Date() },
    endTime: { type: Date },
    totalQuestions: { type: Number, required: true },
    correctAnswers: { type: Number, required: true },
    scorePercentage: { type: Number, required: true },
    timeSpent: { type: Number, required: true },
    isCompleted: { type: Boolean, default: false }
  },
  { versionKey: false }
);

quizSessionSchema.index({ userId: 1, unitId: 1, startTime: -1 });

export const QuizSessionModel = model<QuizSessionDocument>('QuizSession', quizSessionSchema);
