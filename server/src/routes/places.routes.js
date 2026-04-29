import { query } from '../config/database.js';
import {
  getPublishedPlaces,
  getPlaceById,
  savePlace,
  unsavePlace,
  getSavedPlaces
} from '../services/places.service.js';
import { requireUser } from './_authHelpers.js';

export default async function placesRoutes(fastify) {
  fastify.get('/', async (request) => {
    return getPublishedPlaces({
      page: Number(request.query.page || 1),
      limit: Number(request.query.limit || 20),
      category: request.query.category,
      search: request.query.search,
      time_slot: request.query.time_slot
    });
  });

  fastify.get('/saved/list', { preHandler: requireUser }, async (request) => {
    return { data: await getSavedPlaces(request.user.id) };
  });

  fastify.post('/:id/save', { preHandler: requireUser }, async (request, reply) => {
    await savePlace(request.user.id, request.params.id);
    return reply.code(204).send();
  });

  fastify.delete('/:id/save', { preHandler: requireUser }, async (request, reply) => {
    await unsavePlace(request.user.id, request.params.id);
    return reply.code(204).send();
  });

  fastify.get('/:id', async (request, reply) => {
    const place = await getPlaceById(request.params.id);
    if (!place || place.status !== 'published') return reply.code(404).send({ error: 'Not found' });

    // Increment view count asynchronously (fire-and-forget)
    query('UPDATE places SET view_count = view_count + 1 WHERE id = $1', [request.params.id]).catch(() => {});

    return place;
  });
}