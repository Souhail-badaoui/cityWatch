import { reportController } from "../controllers/reportController";
import express from "express";
import { authMiddleware, roleMiddleware } from "../middelware/authMiddelware";
import {upload} from "../middelware/uploadMiddelware";

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['USER','ADMIN']), upload.single('image'), reportController.createReport);
router.patch('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.updateReportStatus);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.deleteReport);

export default router;
