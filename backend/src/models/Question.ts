import { Schema, model, Document, Types } from 'mongoose';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export interface QuestionDocument extends Document {
  unitId: Types.ObjectId;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
  reference: string;
  difficulty: QuestionDifficulty;
  createdAt: Date;
}

const questionSchema = new Schema<QuestionDocument>(
  {
    unitId: { type: Schema.Types.ObjectId, ref: 'Unit', required: true },
    questionText: { type: String, required: true },
    optionA: { type: String, required: true },
    optionB: { type: String, required: true },
    optionC: { type: String, required: true },
    optionD: { type: String, required: true },
    optionE: { type: String, required: true },
    correctAnswer: { type: String, enum: ['A', 'B', 'C', 'D', 'E'], required: true },
    explanation: { type: String, required: true },
    reference: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    createdAt: { type: Date, default: () => new Date() }
  },
  { versionKey: false }
);

questionSchema.index({ unitId: 1 });

export const QuestionModel = model<QuestionDocument>('Question', questionSchema);
