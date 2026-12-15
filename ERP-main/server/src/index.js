import { env } from './config/env.js';
import { prisma } from './config/prisma.js';
import { closeDatabase, pool } from './config/database.js';
import { createApp } from './app.js';

const app = createApp();

try {
  await pool.query('SELECT 1');
  console.log('Connected to MySQL database.');
} catch (error) {
  console.error('Could not connect to MySQL database:', error.message);
  process.exit(1);
}

const server = app.listen(env.PORT, () => {
  console.log(`ARROW ERP server listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

async function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    await Promise.all([prisma.$disconnect(), closeDatabase()]);
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
