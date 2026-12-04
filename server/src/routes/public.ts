import { Router } from 'express';
import { prisma } from '../db.js';

export const publicRouter = Router();

function safeJsonArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

publicRouter.get('/health', (_req, res) => {
  res.json({ ok: true, service: '52-maktab-api' });
});

publicRouter.get('/news', async (req, res) => {
  const cat = typeof req.query.cat === 'string' ? req.query.cat : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const rows = await prisma.news.findMany({
    where: cat && cat !== 'Barchasi' ? { cat } : undefined,
    orderBy: [{ featured: 'desc' }, { id: 'desc' }],
  });

  const filtered = q
    ? rows.filter(
        r =>
          r.title.toLowerCase().includes(q) ||
          r.desc.toLowerCase().includes(q) ||
          r.cat.toLowerCase().includes(q)
      )
    : rows;

  res.json(
    filtered.map(r => ({
      id: r.id,
      cat: r.cat,
      iconKey: r.iconKey,
      featured: r.featured,
      title: r.title,
      desc: r.desc,
      content: safeJsonArray(r.contentJson),
      imageUrl: r.imageUrl,
      date: r.dateLabel,
      views: r.views,
      readTime: r.readTime,
    }))
  );
});

publicRouter.get('/news/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'ID noto‘g‘ri' });
    return;
  }

  const existing = await prisma.news.findUnique({ where: { id } });
  if (!existing) {
    res.status(404).json({ error: 'Yangilik topilmadi' });
    return;
  }

  const updated = await prisma.news.update({
    where: { id },
    data: { views: { increment: 1 } },
  });

  res.json({
    id: updated.id,
    cat: updated.cat,
    iconKey: updated.iconKey,
    featured: updated.featured,
    title: updated.title,
    desc: updated.desc,
    content: safeJsonArray(updated.contentJson),
    imageUrl: updated.imageUrl,
    date: updated.dateLabel,
    views: updated.views,
    readTime: updated.readTime,
  });
});

publicRouter.get('/teachers', async (_req, res) => {
  const rows = await prisma.teacher.findMany({
    include: { certificates: { orderBy: { id: 'desc' } } },
    orderBy: { id: 'asc' },
  });

  res.json(
    rows.map(t => ({
      id: t.id,
      initials: t.initials,
      photo: t.photo,
      name: t.name,
      department: t.department,
      subjectSlugs: safeJsonArray(t.subjectSlugsJson),
      role: t.role,
      quote: t.quote,
      awards: safeJsonArray(t.awardsJson),
      exp: t.exp,
      category: t.category,
      bio: t.bio,
      certificates: t.certificates,
    }))
  );
});

publicRouter.get('/teachers/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'ID noto‘g‘ri' });
    return;
  }
  const t = await prisma.teacher.findUnique({
    where: { id },
    include: { certificates: { orderBy: { id: 'desc' } } },
  });
  if (!t) {
    res.status(404).json({ error: 'Pedagog topilmadi' });
    return;
  }
  res.json({
    id: t.id,
    initials: t.initials,
    photo: t.photo,
    name: t.name,
    department: t.department,
    subjectSlugs: safeJsonArray(t.subjectSlugsJson),
    role: t.role,
    quote: t.quote,
    awards: safeJsonArray(t.awardsJson),
    exp: t.exp,
    category: t.category,
    bio: t.bio,
    certificates: t.certificates,
  });
});

publicRouter.get('/school', async (_req, res) => {
  const [leaders, facilities, documents] = await Promise.all([
    prisma.leader.findMany({ orderBy: { id: 'asc' } }),
    prisma.facility.findMany({
      include: { photos: { orderBy: { sortOrder: 'asc' } } },
      orderBy: { id: 'asc' },
    }),
    prisma.documentItem.findMany({ orderBy: { id: 'asc' } }),
  ]);

  res.json({
    leadership: leaders.map(l => ({
      id: l.id,
      slug: l.slug,
      initials: l.initials,
      photo: l.photo,
      name: l.name,
      position: l.position,
      reception: l.reception,
      experience: l.experience,
      education: l.education,
      phone: l.phone,
      email: l.email,
      quote: l.quote,
      bio: l.bio,
      responsibilities: safeJsonArray(l.responsibilitiesJson),
    })),
    facilities: facilities.map(f => ({
      id: f.id,
      slug: f.slug,
      iconKey: f.iconKey,
      title: f.title,
      count: f.count,
      desc: f.desc,
      location: f.location,
      capacity: f.capacity,
      hours: f.hours,
      details: f.details,
      features: safeJsonArray(f.featuresJson),
      photos: f.photos,
    })),
    documents: documents.map(d => ({
      id: d.id,
      code: d.code,
      title: d.title,
      meta: d.meta,
      approvedDate: d.approvedDate,
      approvedBy: d.approvedBy,
      summary: d.summary,
      clauses: safeJsonArray(d.clausesJson),
      fileUrl: d.fileUrl,
      actionTo: d.actionTo || undefined,
      actionLabel: d.actionLabel || undefined,
    })),
  });
});

publicRouter.get('/gallery', async (_req, res) => {
  const items = await prisma.galleryItem.findMany({ orderBy: { id: 'desc' } });
  res.json(items);
});
