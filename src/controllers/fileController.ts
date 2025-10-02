import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { FileModel } from '../models/FileModel';
import { v4 as uuidv4 } from 'uuid';

// Настройка хранилища
const uploadDir = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${uuidv4()}${ext}`);
  }
});

export const uploadMiddleware = multer({ storage });

export async function uploadFile(req: Request, res: Response, next: NextFunction) {
  try {
    const uploaded = (req as any).file;
    if (!uploaded) return res.status(400).json({ message: 'No file' });
    const user = (req as any).user;

    const record = await FileModel.create({
      filename: uploaded.filename,
      originalName: uploaded.originalname,
      path: `/uploads/${uploaded.filename}`,
      mimeType: uploaded.mimetype,
      size: uploaded.size,
      userId: user.id
    });

    const io = req.app.get('io');
    if (io) io.emit('fileUploaded', record);

    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function deleteFile(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user;
    const file = await FileModel.findByPk(req.params.id);
    if (!file) return res.status(404).json({ message: 'Not found' });
    if (file.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });

    const diskPath = path.resolve(process.cwd(), 'uploads', file.filename);
    if (fs.existsSync(diskPath)) fs.unlinkSync(diskPath);

    await file.destroy();

    const io = req.app.get('io');
    if (io) io.emit('fileDeleted', { id: file.id });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
