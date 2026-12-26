import { Router } from 'express';
import * as notes from '../controllers/noteController.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();
router.use(requireAuth);
router.route('/').get(notes.list).post(notes.create);
router.route('/:id').get(notes.get).put(notes.update).delete(notes.remove);
export default router;
