import app from './app.js';
import { connectDB } from './config/db.js';
import logger from './utils/logger.js';

try {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set');
  await connectDB(process.env.MONGO_URI);
  const port = process.env.PORT || 5000;
  app.listen(port, () => logger.info({ port }, 'server started'));
} catch (err) {
  logger.fatal({ err }, 'startup failed');
  process.exit(1);
}
