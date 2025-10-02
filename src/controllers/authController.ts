import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { hashPassword, verifyPassword } from '../utils/hash';
import { signToken } from '../utils/jwt';

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email & password required' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'User already exists' });

    const { salt, hash } = await hashPassword(password);

    const user = await User.create({
      email,
      name: name || null,
      passwordHash: hash,
      salt
    });

    const token = signToken({ id: user.id, email: user.email });

    res.status(201).json({ user: { id: user.id, email: user.email, name: user.name }, token });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email & password required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await verifyPassword(password, user.salt, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken({ id: user.id, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    next(err);
  }
}

export async function me(req: Request, res: Response) {
  const user = (req as any).user;
  res.json({ id: user.id, email: user.email, name: user.name });
}
