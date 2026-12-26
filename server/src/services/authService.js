import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import logger from '../utils/logger.js';
import User from '../models/User.js';
import { httpError } from '../utils/httpError.js';

const session = (user) => ({
  token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { name: user.name, email: user.email },
});
const findByEmail = (email) => User.findOne({ email: email.trim().toLowerCase() });

const isText = (v) => typeof v === 'string' && v.trim() !== '';

export async function signup({ name, email, password } = {}) {
  try {
    if (!isText(name) || !isText(email) || !isText(password) || password.length < 8)
      throw httpError(400, 'Name, email and a password of 8+ characters are required');
    if (await findByEmail(email)) throw httpError(409, 'Email already registered');
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    return { id: user.id, ...session(user) };
  } catch (err) {
    logger.debug({ err }, 'signup failed');
    throw err;
  }
}

export async function login({ email, password } = {}) {
  try {
    if (!isText(email) || !isText(password)) throw httpError(400, 'Email and password are required');
    const user = await findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password)))
      throw httpError(401, 'Wrong email or password');
    return { id: user.id, ...session(user) };
  } catch (err) {
    logger.debug({ err }, 'login failed');
    throw err;
  }
}
