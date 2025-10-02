import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth';
import postRoutes from './routes/posts';
import fileRoutes from './routes/files';
import { errorHandler } from './src/middleware/errorHandler';
import path from 'path';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// статика загруженных файлов
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

// маршруты API
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/files', fileRoutes);

app.get('/', (_req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.use(errorHandler);

export default app;
