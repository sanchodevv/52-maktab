import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { publicRouter } from './routes/public.js';
import { submissionsRouter } from './routes/submissions.js';
import { adminRouter } from './routes/admin.js';
import { startTelegramBot } from './bot/telegram.js';

const app = express();

app.use(
  cors({
    origin: env.clientOrigin.split(',').map(s => s.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(env.uploadsDir));

app.use('/api', publicRouter);
app.use('/api', submissionsRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  void _next;
  console.error('[API Error]', err);
  res.status(400).json({ error: err.message || 'Server xatosi yuz berdi.' });
});

app.listen(env.port, () => {
  console.log(`[Server] http://localhost:${env.port} manzilida ishga tushdi`);
  startTelegramBot();
});
