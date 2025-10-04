import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 4000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/tsu-quiz',
  jwtSecret: process.env.JWT_SECRET || 'supersecretjwt',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  gaTrackingId: process.env.GA_TRACKING_ID ?? ''
};
