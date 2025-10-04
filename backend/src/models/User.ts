import { Schema, model, Document } from 'mongoose';

export interface UserDocument extends Document {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}

const userSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() },
    lastLogin: { type: Date },
    isActive: { type: Boolean, default: true }
  },
  { versionKey: false }
);

userSchema.index({ email: 1 });

export const UserModel = model<UserDocument>('User', userSchema);
