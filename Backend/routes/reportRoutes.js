import { reportController } from "../controllers/reportController.js";
import express from "express";
import { authMiddleware, roleMiddleware  } from "../middelware/authMiddelware.js";
import {upload} from "../middelware/uploadMiddelware.js";

const router = express.Router();

/**
 * @swagger
 * /api/reports:
 *   post:
 *     summary: Create a new report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *               - categoryId
 *               - address
 *               - latitude
 *               - longitude
 *               - image
 *             properties:
 *               description:
 *                 type: string
 *               categoryId:
 *                 type: string
 *               address:
 *                 type: string
 *               latitude:
 *                 type: number
 *                 format: float
 *               longitude:
 *                 type: number
 *                 format: float
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Report created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.post('/', authMiddleware, roleMiddleware(['USER','ADMIN']), upload.single('image'), reportController.createReport);

/**
 * @swagger
 * /api/reports:
 *   get:
 *     summary: Get all reports
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of reports
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   description:
 *                     type: string
 *                   category:
 *                     type: string
 *                   address:
 *                     type: string
 *                   latitude:
 *                     type: number
 *                   longitude:
 *                     type: number
 *                   status:
 *                     type: string
 *                     enum: [pending, in_progress, resolved, rejected]
 *                   userId:
 *                     type: integer
 *                   User:
 *                     $ref: '#/components/schemas/User'
 *                   Category:
 *                     $ref: '#/components/schemas/Category'
 *                   Images:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Image'
 *                   Comments:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Comment'
 *       401:
 *         description: Unauthorized
 */
router.get('/', authMiddleware, roleMiddleware(['USER','ADMIN']), reportController.getReports);

/**
 * @swagger
 * /api/reports/{id}:
 *   get:
 *     summary: Get report by ID
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Report details
 *       404:
 *         description: Report not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', authMiddleware, roleMiddleware(['USER','ADMIN']), reportController.getReportById);

/**
 * @swagger
 * /api/reports/{id}:
 *   patch:
 *     summary: Update report status
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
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
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, resolved, rejected]
 *     responses:
 *       200:
 *         description: Report updated successfully
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Report not found
 */
router.patch('/:id', authMiddleware, roleMiddleware(['USER','ADMIN']), reportController.updateReport);

/**
 * @swagger
 * /api/reports/{id}:
 *   delete:
 *     summary: Delete a report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Report deleted successfully
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Report not found
 */
router.delete('/:id', authMiddleware, roleMiddleware(['USER','ADMIN']), reportController.deleteReport);

export default router;
