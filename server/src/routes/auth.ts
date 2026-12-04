import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../db.js';
import { requireAuth, signAdminToken, type AuthedRequest } from '../middleware/auth.js';

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email("To'g'ri email kiriting"),
  password: z.string().min(4, 'Parolni kiriting'),
});

authRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Noto'g'ri ma'lumot" });
    return;
  }

  const admin = await prisma.admin.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!admin) {
    res.status(401).json({ error: "Email yoki parol noto'g'ri." });
    return;
  }

  const ok = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!ok) {
    res.status(401).json({ error: "Email yoki parol noto'g'ri." });
    return;
  }

  const token = signAdminToken({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  res.json({
    token,
    admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
  });
});

authRouter.get('/me', requireAuth, (req: AuthedRequest, res) => {
  res.json({ admin: req.admin });
});
