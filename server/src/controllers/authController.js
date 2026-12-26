import * as authService from '../services/authService.js';
import { COOKIE_NAME, cookieOptions } from '../utils/cookie.js';
import logger from '../utils/logger.js';

export const signup = async (req, res, next) => {
  try {
    const { id, token, user } = await authService.signup(req.body);
    logger.info({ userId: id }, 'user signed up');
    res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: 24 * 60 * 60 * 1000 });
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { id, token, user } = await authService.login(req.body);
    logger.info({ userId: id }, 'user logged in');
    res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: 24 * 60 * 60 * 1000 });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  logger.info('user logged out');
  res.clearCookie(COOKIE_NAME, cookieOptions()).status(204).end();
};
