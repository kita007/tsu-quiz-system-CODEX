import { Schema, model, Document, Types } from 'mongoose';

export interface UserAnswerDocument extends Document {
  userId: Types.ObjectId;
  questionId: Types.ObjectId;
  selectedAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
  answeredAt: Date;
  sessionId: string;
}

const userAnswerSchema = new Schema<UserAnswerDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    questionId: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
    selectedAnswer: { type: String, required: true },
    isCorrect: { type: Boolean, required: true },
    timeSpent: { type: Number, required: true },
    answeredAt: { type: Date, default: () => new Date() },
    sessionId: { type: String, required: true }
  },
  { versionKey: false }
);

userAnswerSchema.index({ userId: 1, sessionId: 1 });

export const UserAnswerModel = model<UserAnswerDocument>('UserAnswer', userAnswerSchema);
