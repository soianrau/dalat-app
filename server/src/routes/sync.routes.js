import { verifyIngestApiKey } from '../middlewares/apikey.js';
import { exportPublishedData, importPublishedPlaces, getSyncDiff } from '../services/sync.service.js';

export default async function syncRoutes(fastify) {
  fastify.addHook('preHandler', verifyIngestApiKey);

  fastify.get('/export', async () => {
    return exportPublishedData();
  });

  fastify.post('/import', async (request) => {
    const result = await importPublishedPlaces(request.body || {});
    return { status: 'ok', ...result };
  });

  fastify.get('/diff', async () => {
    const diff = await getSyncDiff({ places: [] });
    return diff;
  });

  fastify.post('/diff', async (request) => {
    const diff = await getSyncDiff(request.body || {});
    return diff;
  });
}