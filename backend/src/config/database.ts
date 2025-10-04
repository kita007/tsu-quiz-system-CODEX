import mongoose from 'mongoose';
import { env } from './env';

mongoose.set('strictQuery', true);

export const connectDatabase = async (): Promise<typeof mongoose> => {
  return mongoose.connect(env.mongoUri, {
    autoIndex: true
  });
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.connection.close();
};
