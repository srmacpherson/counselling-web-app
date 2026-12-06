import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { adminEnquiriesRouter, publicEnquiriesRouter } from './routes/enquiries.js';

const app = express();
const allowedOrigins = env.CORS_ORIGIN.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false,
  }),
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error('CORS policy does not allow this origin'));
    },
    credentials: true,
  }),
);

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', authRouter);
app.use('/api', publicEnquiriesRouter);
app.use('/api/admin', adminEnquiriesRouter);

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'counselling-web-app-api',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'server',
    environment: env.NODE_ENV,
  });
});

// Serve the Vite frontend from the same deployed service in production.
const webDistCandidates = [
  resolve(process.cwd(), 'apps/server/dist/public'),
  resolve(process.cwd(), 'apps/web/dist'),
  fileURLToPath(new URL('../dist/public/', import.meta.url)),
  fileURLToPath(new URL('../../web/dist/', import.meta.url)),
];
const webDist = webDistCandidates.find((candidate) => existsSync(resolve(candidate, 'index.html')));

if (env.NODE_ENV === 'production' && webDist) {
  app.use(express.static(webDist));

  app.get('*', (req, res) => {
    if (req.path.startsWith('/assets/')) {
      res.status(404).send('Frontend asset not found');
      return;
    }

    res.sendFile(resolve(webDist, 'index.html'));
  });
}

export default app;
