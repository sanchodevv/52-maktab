import { Router, type Request, type Response, type NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { notifyAdmission, notifyInquiry } from '../bot/telegram.js';

export const submissionsRouter = Router();

const ipHits = new Map<string, { count: number; resetAt: number }>();

function formLimiter(req: Request, res: Response, next: NextFunction) {
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0];
  const key = (rawIp || req.ip || 'unknown').trim();
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 8;

  const entry = ipHits.get(key);
  if (!entry || now > entry.resetAt) {
    ipHits.set(key, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (entry.count >= maxRequests) {
    res.status(429).json({
      error: "Juda ko'p so'rov yuborildi. Iltimos, 1 daqiqadan keyin qayta urinib ko'ring.",
    });
    return;
  }

  entry.count += 1;
  next();
}

const admissionSchema = z.object({
  studentName: z.string().trim().min(2, "O'quvchi ismini to'liq kiriting"),
  grade: z.string().trim().min(1, 'Sinfni tanlang'),
  parentName: z.string().trim().min(2, 'Ota-ona ismini kiriting'),
  phone: z
    .string()
    .trim()
    .refine(val => val.replace(/\D/g, '').length >= 9, "To'g'ri telefon raqamini kiriting"),
  note: z.string().trim().optional().default(''),
});

const inquirySchema = z.object({
  name: z.string().trim().min(2, "To'liq ismingizni kiriting"),
  phone: z
    .string()
    .trim()
    .refine(val => val.replace(/\D/g, '').length >= 9, "To'g'ri telefon raqamini kiriting"),
  subject: z.string().trim().min(1, 'Mavzuni tanlang'),
  message: z.string().trim().min(5, 'Xabar matnini batafsilroq yozing'),
});

submissionsRouter.post('/admissions', formLimiter, async (req, res) => {
  const parsed = admissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Maʼlumotlar notoʻgʻri' });
    return;
  }

  const created = await prisma.admission.create({
    data: {
      studentName: parsed.data.studentName,
      grade: parsed.data.grade,
      parentName: parsed.data.parentName,
      phone: parsed.data.phone,
      note: parsed.data.note,
      status: 'new',
    },
  });

  void notifyAdmission(created);
  res.status(201).json({ ok: true, id: created.id, admission: created });
});

submissionsRouter.post('/contact', formLimiter, async (req, res) => {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Maʼlumotlar notoʻgʻri' });
    return;
  }

  const created = await prisma.inquiry.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      subject: parsed.data.subject,
      message: parsed.data.message,
      status: 'new',
    },
  });

  void notifyInquiry(created);
  res.status(201).json({ ok: true, id: created.id, inquiry: created });
});
