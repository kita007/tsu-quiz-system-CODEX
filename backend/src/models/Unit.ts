import { Schema, model, Document, Types } from 'mongoose';

export interface UnitDocument extends Document {
  subjectId: Types.ObjectId;
  unitNumber: number;
  unitName: string;
  description?: string;
  isActive: boolean;
}

const unitSchema = new Schema<UnitDocument>(
  {
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    unitNumber: { type: Number, required: true },
    unitName: { type: String, required: true },
    description: { type: String },
    isActive: { type: Boolean, default: true }
  },
  { versionKey: false }
);

unitSchema.index({ subjectId: 1, unitNumber: 1 }, { unique: true });

export const UnitModel = model<UnitDocument>('Unit', unitSchema);
