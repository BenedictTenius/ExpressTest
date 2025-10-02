import { Router } from 'express';
import { uploadFile, uploadMiddleware, deleteFile } from '../src/controllers/fileController';
import { authMiddleware } from '../src/middleware/auth';

const router = Router();

router.post('/upload', authMiddleware, uploadMiddleware.single('file'), uploadFile);
router.delete('/:id', authMiddleware, deleteFile);

export default router;
