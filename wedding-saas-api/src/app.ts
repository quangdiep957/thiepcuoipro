import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { LOCAL_UPLOADS_DIR } from './config/storage';
import { errorHandler } from './middlewares/errorHandler';
import { generalLimiter } from './middlewares/rateLimit';

import authRoutes from './modules/auth/routes';
import templateRoutes from './modules/templates/routes';
import weddingRoutes from './modules/weddings/routes';
import publicWeddingRoutes from './modules/weddings/publicRoutes';
import guestRoutes from './modules/guests/routes';
import rsvpRoutes from './modules/rsvps/routes';
import orderRoutes from './modules/orders/routes';
import mediaRoutes from './modules/media/routes';
import adminRoutes from './modules/admin/routes';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  const allowedOrigins = new Set([
    env.frontendUrl,
    `https://${env.appDomain}`,
    `https://www.${env.appDomain}`,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    ...env.corsOrigins,
  ]);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.has(origin)) return callback(null, true);
        if (
          env.allowVercelPreviews &&
          /^https:\/\/[a-z0-9-]+\.(vercel\.app|onrender\.com)$/i.test(origin)
        ) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true,
    })
  );
  app.use(morgan('dev'));
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use('/api', generalLimiter);

  // Serve local WebP uploads when Cloudflare R2 is not configured
  app.use('/uploads', express.static(LOCAL_UPLOADS_DIR));

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: env.appName,
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/templates', templateRoutes);
  app.use('/api/weddings', weddingRoutes);
  app.use('/api/weddings', guestRoutes);
  app.use('/api/public', publicWeddingRoutes);
  app.use('/api', rsvpRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/media', mediaRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(errorHandler);

  return app;
}
