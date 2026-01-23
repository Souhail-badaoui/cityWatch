import express from 'express';
import { authMiddleware, roleMiddleware } from '../middelware/authMiddelware.js';
import { commentController } from '../controllers/commentController.js';

const router = express.Router();

/**
 * @swagger
 * /api/comments/{reportId}:
 *   post:
 *     summary: Add a comment to a report
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reportId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *               - userId
 *             properties:
 *               content:
 *                 type: string
 *               userId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Comment added successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post('/:reportId', authMiddleware, roleMiddleware(['USER', 'ADMIN']), commentController.addComment);

/**
 * @swagger
 * /api/comments/report/{reportId}:
 *   get:
 *     summary: Get comments for a report
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reportId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of comments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   content:
 *                     type: string
 *                   userId:
 *                     type: integer
 *                   reportId:
 *                     type: integer
 *       401:
 *         description: Unauthorized
 */
router.get('/report/:reportId', authMiddleware, roleMiddleware(['USER', 'ADMIN']), commentController.getCommentsByReport);

// Note: Delete route needs proper implementation
// router.delete('/:commentId', authMiddleware, roleMiddleware(['ADMIN']), commentController.deleteComment);

export default router;
