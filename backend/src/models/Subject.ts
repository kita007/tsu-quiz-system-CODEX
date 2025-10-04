import { Schema, model, Document, Types } from 'mongoose';

export interface SubjectDocument extends Document {
  subjectCode: string;
  subjectName: string;
  description?: string;
  isActive: boolean;
  units: Types.ObjectId[];
}

const subjectSchema = new Schema<SubjectDocument>(
  {
    subjectCode: { type: String, required: true, unique: true },
    subjectName: { type: String, required: true },
    description: { type: String },
    isActive: { type: Boolean, default: true },
    units: [{ type: Schema.Types.ObjectId, ref: 'Unit' }]
  },
  { versionKey: false }
);

subjectSchema.index({ subjectCode: 1 });

export const SubjectModel = model<SubjectDocument>('Subject', subjectSchema);
