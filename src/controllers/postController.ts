import { Request, Response, NextFunction } from 'express';
import { Post } from '../models/Post';

export async function listPosts(req: Request, res: Response, next: NextFunction) {
  try {
    const posts = await Post.findAll({ order: [['createdAt', 'DESC']] });
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

export async function getPost(req: Request, res: Response, next: NextFunction) {
  try {
    const p = await Post.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    next(err);
  }
}

export async function createPost(req: Request, res: Response, next: NextFunction) {
  try {
    const { title, content } = req.body;
    const user = (req as any).user;
    const post = await Post.create({ title, content, userId: user.id });
    // Socket: оповещение
    const io = req.app.get('io');
    if (io) io.emit('postCreated', post);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
}

export async function updatePost(req: Request, res: Response, next: NextFunction) {
  try {
    const { title, content } = req.body;
    const user = (req as any).user;
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (post.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });
    post.title = title ?? post.title;
    post.content = content ?? post.content;
    await post.save();
    const io = req.app.get('io');
    if (io) io.emit('postUpdated', post);
    res.json(post);
  } catch (err) {
    next(err);
  }
}

export async function deletePost(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user;
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (post.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });
    await post.destroy();
    const io = req.app.get('io');
    if (io) io.emit('postDeleted', { id: post.id });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
