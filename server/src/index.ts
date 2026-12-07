import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { publicRouter } from './routes/public.js';
import { submissionsRouter } from './routes/submissions.js';
import { adminRouter } from './routes/admin.js';
import { startTelegramBot } from './bot/telegram.js';

const app = express();

const allowedOrigins = env.clientOrigin
  .split(',')
  .map(s => s.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      if (/^https:\/\/.*\.vercel\.app$/.test(origin)) {
        return cb(null, true);
      }
      return cb(new Error(`CORS blokladi: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(env.uploadsDir));

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: '52-maktab-api',
    health: '/api/health',
  });
});

app.use('/api', publicRouter);
app.use('/api', submissionsRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  void _next;
  console.error('[API Error]', err);
  res.status(400).json({ error: err.message || 'Server xatosi yuz berdi.' });
});

app.listen(env.port, '0.0.0.0', () => {
  console.log(`[Server] http://0.0.0.0:${env.port} manzilida ishga tushdi`);
  startTelegramBot();
});
