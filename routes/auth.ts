import { Router } from 'express';
import { register, login, me } from '../src/controllers/authController';
import { authMiddleware } from '../src/middleware/auth'

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, me);

export default router;
