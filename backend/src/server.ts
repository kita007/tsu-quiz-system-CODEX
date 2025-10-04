import app from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import { logError, logInfo } from './utils/logger';

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      logInfo(`🚀 API running on port ${env.port}`);
    });
  } catch (error) {
    logError('Failed to start server', error);
    process.exit(1);
  }
};

void startServer();
