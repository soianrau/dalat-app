import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { rateLimitConfig } from './middlewares/rateLimit.js';
import { logger } from './utils/logger.js';
import ingestRoutes from './routes/ingest.routes.js';
import adminRoutes from './routes/admin.routes.js';
import placesRoutes from './routes/places.routes.js';
import discoverRoutes from './routes/discover.routes.js';
import chatRoutes from './routes/chat.routes.js';
import searchRoutes from './routes/search.routes.js';
import authRoutes from './routes/auth.routes.js';
import preferencesRoutes from './routes/preferences.routes.js';
import syncRoutes from './routes/sync.routes.js';
import { startAutoTagWorker } from './jobs/autotag.job.js';
import { startPreferenceWorker } from './jobs/preference.job.js';
import { startTrendingScheduler } from './jobs/trending.job.js';
import { getTrending } from './services/discovery.service.js';
import { getSavedPlaces } from './services/places.service.js';
import { requireUser } from './routes/_authHelpers.js';

export async function buildApp() {
  const app = Fastify({ logger: false });

  await app.register(cors, { origin: true });
  await app.register(rateLimit, rateLimitConfig);

  app.get('/health', async () => ({ status: 'ok', time: new Date().toISOString() }));

  await app.register(authRoutes);
  await app.register(ingestRoutes, { prefix: '/api/ingest' });
  await app.register(adminRoutes, { prefix: '/admin' });
  await app.register(placesRoutes, { prefix: '/api/places' });
  await app.register(discoverRoutes, { prefix: '/api/discover' });
  await app.register(searchRoutes, { prefix: '/api/search' });
  await app.register(chatRoutes, { prefix: '/api/chat' });
  await app.register(preferencesRoutes, { prefix: '/api' });
  await app.register(syncRoutes, { prefix: '/api/sync' });

  app.get('/api/trending', async (request) => {
    return { data: await getTrending(Number(request.query.limit || 10)) };
  });

  app.get('/api/saved', { preHandler: requireUser }, async (request) => {
    return { data: await getSavedPlaces(request.user.id) };
  });

  app.setErrorHandler((error, request, reply) => {
    logger.error('Request failed', { path: request.url, error: error.message });
    reply.code(error.statusCode || 500).send({ error: error.message || 'Internal server error' });
  });

  startAutoTagWorker();
  startPreferenceWorker();
  startTrendingScheduler();

  return app;
}