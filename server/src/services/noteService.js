import sanitize from 'sanitize-html';
import logger from '../utils/logger.js';
import Note from '../models/Note.js';
import { httpError } from '../utils/httpError.js';

const clean = ({ title, content = '' } = {}) => {
  if (typeof title !== 'string' || !title.trim() || typeof content !== 'string')
    throw httpError(400, 'A title is required');
  return { title, content: sanitize(content, { allowedAttributes: { a: ['href'], li: ['data-list'] } }) };
};
const found = (note) => {
  if (!note) throw httpError(404, 'Note not found');
  return note;
};

export async function list(user) {
  try {
    return await Note.find({ user }).sort('-updatedAt');
  } catch (err) {
    logger.debug({ err }, 'list note failed');
    throw err;
  }
}

export async function get(user, _id) {
  try {
    return found(await Note.findOne({ _id, user }));
  } catch (err) {
    logger.debug({ err }, 'get note failed');
    throw err;
  }
}

export async function create(user, data) {
  try {
    return await Note.create({ ...clean(data), user });
  } catch (err) {
    logger.debug({ err }, 'create note failed');
    throw err;
  }
}

export async function update(user, _id, data) {
  try {
    return found(
      await Note.findOneAndUpdate({ _id, user }, clean(data), {
        returnDocument: 'after',
        runValidators: true,
      }),
    );
  } catch (err) {
    logger.debug({ err }, 'update note failed');
    throw err;
  }
}

export async function remove(user, _id) {
  try {
    return found(await Note.findOneAndDelete({ _id, user }));
  } catch (err) {
    logger.debug({ err }, 'remove note failed');
    throw err;
  }
}
