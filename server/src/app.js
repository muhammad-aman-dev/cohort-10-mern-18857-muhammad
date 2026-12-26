import express from 'express';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';
import logger from './utils/logger.js';
import authRoutes from './routes/authRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.use(pinoHttp({ logger }));
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.use(notFound);
app.use(errorHandler);
export default app;
