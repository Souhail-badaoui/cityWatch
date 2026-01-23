import { reportController } from "../controllers/reportController.js";
import express from "express";
import { authMiddleware, roleMiddleware  } from "../middelware/authMiddelware.js";
import {upload} from "../middelware/uploadMiddelware.js";

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['USER','ADMIN']), upload.single('image'), reportController.createReport);
router.patch('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.updateReport);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), reportController.deleteReport);

export default router;
