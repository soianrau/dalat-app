import { ingestPlace, ingestPlacesBatch, getIngestStats } from '../services/ingest.service.js';
import { verifyIngestApiKey } from '../middlewares/apikey.js';

export default async function ingestRoutes(fastify) {
  fastify.addHook('preHandler', verifyIngestApiKey);

  fastify.post('/places', async (request, reply) => {
    try {
      const result = await ingestPlace(request.body || {});
      return reply.code(result.status === 'created' ? 201 : 200).send(result);
    } catch (error) {
      const status = error.statusCode || 500;
      return reply.code(status).send({ error: error.message });
    }
  });

  fastify.post('/places/batch', async (request) => {
    const entries = Array.isArray(request.body) ? request.body : request.body?.places || [];
    return {
      data: await ingestPlacesBatch(entries)
    };
  });

  fastify.get('/stats', async () => {
    return getIngestStats();
  });
}