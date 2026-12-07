import { execSync } from 'node:child_process';

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

console.log('[Boot] Syncing database schema...');
execSync('npx prisma db push --skip-generate', { stdio: 'inherit', env: process.env });

console.log('[Boot] Seeding initial data...');
execSync('npx tsx prisma/seed.ts', { stdio: 'inherit', env: process.env });

console.log('[Boot] Starting API server...');
await import('../dist/index.js');
