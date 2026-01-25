// // import { categoryController } from "../controllers/categoryController.js";
// import express from "express";
// import { authMiddleware, roleMiddleware } from "../middelware/authMiddelware.js";

// const router = express.Router();

// /**
//  * @swagger
//  * /api/categories:
//  *   get:
//  *     summary: Get all categories
//  *     tags: [Categories]
//  *     responses:
//  *       200:
//  *         description: List of categories
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: array
//  *               items:
//  *                 type: object
//  *                 properties:
//  *                   id:
//  *                     type: integer
//  *                   name:
//  *                     type: string
//  */
// // router.get('/', categoryController.getCategories);

// /**
//  * @swagger
//  * /api/categories:
//  *   post:
//  *     summary: Create a new category
//  *     tags: [Categories]
//  *     security:
//  *       - bearerAuth: []
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - name
//  *             properties:
//  *               name:
//  *                 type: string
//  *     responses:
//  *       201:
//  *         description: Category created successfully
//  *       401:
//  *         description: Unauthorized
//  */
// router.post('/', authMiddleware, roleMiddleware(['ADMIN']), categoryController.createCategory);

// export default router;