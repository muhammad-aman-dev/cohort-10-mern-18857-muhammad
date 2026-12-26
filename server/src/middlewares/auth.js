import jwt from 'jsonwebtoken';
import { httpError } from '../utils/httpError.js';

export const requireAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    next(httpError(401, 'Please log in again'));
  }
};
