// Configures middleware and mounts the ERP API routers.
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { createAuthRouter } from './routes/auth.js';
import branchesRouter from './routes/branches.js';
import settingsRouter from './routes/settings.js';
import auditLogsRouter from './routes/auditLogs.js';
import usersRouter from './routes/users.js';
import ownerRouter from './routes/owner.js';
import { errorHandler } from './middleware/errorHandler.js';
import { AppError } from './utils/AppError.js';
import { pool } from './config/database.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: false, limit: '100kb' }));

  app.get('/health', async (_req, res) => {
    try {
      await pool.query('SELECT 1');
      res.json({ status: 'ok', database: 'connected' });
    } catch {
      res.status(503).json({ status: 'error', database: 'disconnected' });
    }
  });

  app.use('/api/auth', createAuthRouter());
  app.use('/api/branches', branchesRouter);
  app.use('/api/settings', settingsRouter);
  app.use('/api/audit-logs', auditLogsRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/owner', ownerRouter);

  app.use((_req, _res, next) => {
    next(new AppError(404, 'Route not found', 'NOT_FOUND'));
  });

  app.use(errorHandler);

  return app;
}

export default createApp();
