import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface AuthPayload {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface AuthedRequest extends Request {
  admin?: AuthPayload;
}

export function signAdminToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: '7d' });
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Avtorizatsiya talab qilinadi.' });
    return;
  }
  const token = header.slice(7);
  try {
    const decoded = jwt.verify(token, env.jwtSecret) as AuthPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Token yaroqsiz yoki muddati tugagan.' });
  }
}
