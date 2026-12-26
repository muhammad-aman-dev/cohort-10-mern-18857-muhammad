import logger from '../utils/logger.js';

export const notFound = (req, res) => void res.status(404).json({ message: 'Route not found' });

export const errorHandler = (err, req, res, next) => {
  const bad = err.name === 'CastError' || err.name === 'ValidationError';
  const status = bad ? 400 : err.status || 500;
  logger[status >= 500 ? 'error' : 'warn']({ err }, 'request failed');
  const message = bad ? 'Invalid input' : status >= 500 ? 'Something went wrong' : err.message;
  res.status(status).json({ message });
};
