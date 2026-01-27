import { reportController } from "../controllers/reportController";
import express from "express";
import { authMiddleware, roleMiddleware } from "../middelware/authMiddelware";

const router = express.Router();

router.post('/', authMiddleware, reportController.createReport);
router.patch('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.updateReportStatus);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.deleteReport);

export default router;
