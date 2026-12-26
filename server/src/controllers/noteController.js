import * as noteService from '../services/noteService.js';
import logger from '../utils/logger.js';

export const list = async (req, res, next) => {
  try {
    res.json(await noteService.list(req.userId));
  } catch (err) {
    next(err);
  }
};

export const get = async (req, res, next) => {
  try {
    res.json(await noteService.get(req.userId, req.params.id));
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const note = await noteService.create(req.userId, req.body);
    logger.info({ noteId: note.id }, 'note created');
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const note = await noteService.update(req.userId, req.params.id, req.body);
    logger.info({ noteId: note.id }, 'note updated');
    res.json(note);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await noteService.remove(req.userId, req.params.id);
    logger.info({ noteId: req.params.id }, 'note deleted');
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
