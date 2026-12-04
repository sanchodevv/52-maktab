import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { z } from 'zod';
import { prisma } from '../db.js';
import { env } from '../config/env.js';
import { requireAuth, type AuthedRequest } from '../middleware/auth.js';

export const adminRouter = Router();
adminRouter.use(requireAuth);

fs.mkdirSync(env.uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, env.uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, safeName);
  },
});

const allowedExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.pdf']);

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExt.has(ext)) {
      cb(new Error('Faqat JPG, PNG, WEBP yoki PDF fayllarga ruxsat beriladi.'));
      return;
    }
    cb(null, true);
  },
});

adminRouter.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Fayl tanlanmadi.' });
    return;
  }
  res.status(201).json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
});

/* ── Overview stats ── */
adminRouter.get('/stats', async (_req, res) => {
  const [admissions, newAdmissions, inquiries, newInquiries, newsCount, teachersCount, galleryCount] =
    await Promise.all([
      prisma.admission.count(),
      prisma.admission.count({ where: { status: 'new' } }),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: 'new' } }),
      prisma.news.count(),
      prisma.teacher.count(),
      prisma.galleryItem.count(),
    ]);

  res.json({
    admissions,
    newAdmissions,
    inquiries,
    newInquiries,
    newsCount,
    teachersCount,
    galleryCount,
  });
});

/* ── Admissions ── */
adminRouter.get('/admissions', async (_req, res) => {
  const rows = await prisma.admission.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(rows);
});

adminRouter.patch('/admissions/:id', async (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  const status = z.enum(['new', 'contacted', 'accepted', 'rejected']).safeParse(req.body?.status);
  if (!Number.isInteger(id) || !status.success) {
    res.status(400).json({ error: 'Noto‘g‘ri maʼlumot' });
    return;
  }
  const updated = await prisma.admission.update({
    where: { id },
    data: { status: status.data, handledBy: req.admin?.name || 'Admin' },
  });
  res.json(updated);
});

adminRouter.delete('/admissions/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.admission.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── Inquiries ── */
adminRouter.get('/inquiries', async (_req, res) => {
  const rows = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(rows);
});

adminRouter.patch('/inquiries/:id', async (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  const status = z.enum(['new', 'replied', 'closed']).safeParse(req.body?.status);
  if (!Number.isInteger(id) || !status.success) {
    res.status(400).json({ error: 'Noto‘g‘ri maʼlumot' });
    return;
  }
  const updated = await prisma.inquiry.update({
    where: { id },
    data: { status: status.data, handledBy: req.admin?.name || 'Admin' },
  });
  res.json(updated);
});

adminRouter.delete('/inquiries/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.inquiry.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── News CRUD ── */
const newsSchema = z.object({
  cat: z.string().trim().min(1),
  iconKey: z.string().trim().default('trophy'),
  featured: z.boolean().optional().default(false),
  title: z.string().trim().min(3),
  desc: z.string().trim().min(5),
  content: z.array(z.string().trim().min(1)).min(1),
  imageUrl: z.string().trim().optional().default(''),
  date: z.string().trim().min(2),
  readTime: z.string().trim().optional().default('2 daqiqa'),
});

adminRouter.post('/news', async (req, res) => {
  const parsed = newsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Yangilik maydonlarini to‘liq to‘ldiring.' });
    return;
  }
  const d = parsed.data;
  const created = await prisma.news.create({
    data: {
      cat: d.cat,
      iconKey: d.iconKey,
      featured: d.featured,
      title: d.title,
      desc: d.desc,
      contentJson: JSON.stringify(d.content),
      imageUrl: d.imageUrl,
      dateLabel: d.date,
      readTime: d.readTime,
    },
  });
  res.status(201).json(created);
});

adminRouter.delete('/news/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.news.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── Teachers & Certificates ── */
const teacherSchema = z.object({
  name: z.string().trim().min(2),
  initials: z.string().trim().min(1).max(3),
  photo: z.string().trim().optional().default(''),
  department: z.string().trim().min(2),
  subjectSlugs: z.array(z.string()).default([]),
  role: z.string().trim().min(2),
  quote: z.string().trim().min(2),
  awards: z.array(z.string()).default([]),
  exp: z.string().trim().min(1),
  category: z.string().trim().min(2),
  bio: z.string().trim().min(5),
});

adminRouter.post('/teachers', async (req, res) => {
  const parsed = teacherSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Pedagog maʼlumotlarini to‘liq kiriting.' });
    return;
  }
  const d = parsed.data;
  const created = await prisma.teacher.create({
    data: {
      name: d.name,
      initials: d.initials.toUpperCase(),
      photo: d.photo,
      department: d.department,
      subjectSlugsJson: JSON.stringify(d.subjectSlugs),
      role: d.role,
      quote: d.quote,
      awardsJson: JSON.stringify(d.awards),
      exp: d.exp,
      category: d.category,
      bio: d.bio,
    },
    include: { certificates: true },
  });
  res.status(201).json(created);
});

adminRouter.patch('/teachers/:id', async (req, res) => {
  const id = Number(req.params.id);
  const photo = typeof req.body?.photo === 'string' ? req.body.photo : undefined;
  const updated = await prisma.teacher.update({
    where: { id },
    data: { ...(photo !== undefined ? { photo } : {}) },
    include: { certificates: true },
  });
  res.json(updated);
});

adminRouter.delete('/teachers/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.teacher.delete({ where: { id } });
  res.json({ ok: true });
});

adminRouter.post('/teachers/:id/certificates', async (req, res) => {
  const teacherId = Number(req.params.id);
  const schema = z.object({
    title: z.string().trim().min(2),
    issuer: z.string().trim().min(2),
    year: z.string().trim().min(2),
    image: z.string().trim().optional().default(''),
  });
  const parsed = schema.safeParse(req.body);
  if (!Number.isInteger(teacherId) || !parsed.success) {
    res.status(400).json({ error: 'Sertifikat maʼlumotlari noto‘g‘ri.' });
    return;
  }
  const created = await prisma.certificate.create({
    data: { teacherId, ...parsed.data },
  });
  res.status(201).json(created);
});

adminRouter.delete('/certificates/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.certificate.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── Leadership photos ── */
adminRouter.patch('/leaders/:id', async (req, res) => {
  const id = Number(req.params.id);
  const photo = typeof req.body?.photo === 'string' ? req.body.photo : '';
  const updated = await prisma.leader.update({
    where: { id },
    data: { photo },
  });
  res.json(updated);
});

/* ── Facility photos ── */
adminRouter.post('/facilities/:id/photos', async (req, res) => {
  const facilityId = Number(req.params.id);
  const schema = z.object({
    url: z.string().trim().min(1),
    caption: z.string().trim().min(2),
  });
  const parsed = schema.safeParse(req.body);
  if (!Number.isInteger(facilityId) || !parsed.success) {
    res.status(400).json({ error: 'Rasm va tavsifni kiriting.' });
    return;
  }
  const count = await prisma.facilityPhoto.count({ where: { facilityId } });
  const created = await prisma.facilityPhoto.create({
    data: {
      facilityId,
      url: parsed.data.url,
      caption: parsed.data.caption,
      sortOrder: count,
    },
  });
  res.status(201).json(created);
});

adminRouter.delete('/facility-photos/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.facilityPhoto.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── Gallery ── */
adminRouter.post('/gallery', async (req, res) => {
  const schema = z.object({
    cat: z.string().trim().min(2),
    title: z.string().trim().min(2),
    date: z.string().trim().min(2),
    desc: z.string().trim().min(2),
    imageUrl: z.string().trim().optional().default(''),
    bg: z.string().trim().optional().default('linear-gradient(145deg,#07132b,#16356b)'),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Galereya maʼlumotlarini to‘liq kiriting.' });
    return;
  }
  const created = await prisma.galleryItem.create({
    data: {
      ...parsed.data,
      iconKey: 'sparkles',
    },
  });
  res.status(201).json(created);
});

adminRouter.delete('/gallery/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.galleryItem.delete({ where: { id } });
  res.json({ ok: true });
});

/* ── Documents PDF attachment ── */
adminRouter.patch('/documents/:id', async (req, res) => {
  const id = Number(req.params.id);
  const fileUrl = typeof req.body?.fileUrl === 'string' ? req.body.fileUrl : '';
  const updated = await prisma.documentItem.update({
    where: { id },
    data: { fileUrl },
  });
  res.json(updated);
});
