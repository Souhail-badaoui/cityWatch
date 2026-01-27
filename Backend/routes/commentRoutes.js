import express from 'express';
import { authMiddleware, roleMiddleware } from '../middelware/authMiddelware.js';
import { createComment , getCommentsByReport } from '../controllers/commentController.js';

const router = express.Router();

router.post('/:reportId', authMiddleware, roleMiddleware(['USER', 'ADMIN']), createComment);
router.get('/report/:reportId', authMiddleware, roleMiddleware(['USER', 'ADMIN']), getCommentsByReport);
router.delete('/:commentId', authMiddleware, roleMiddleware(['ADMIN']), createComment);

export default router;
