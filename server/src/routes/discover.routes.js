import { getDiscoverFeed, getTrending } from '../services/discovery.service.js';
import { getUserIdFromRequest } from './_authHelpers.js';

export default async function discoverRoutes(fastify) {
  fastify.get('/', async (request) => {
    const userId = getUserIdFromRequest(request);
    return getDiscoverFeed({
      lat: request.query.lat,
      lng: request.query.lng,
      timeSlotOverride: request.query.time_slot,
      limit: Number(request.query.limit || 10),
      userId
    });
  });

  fastify.get('/next', async (request) => {
    const userId = getUserIdFromRequest(request);
    const current = await getDiscoverFeed({
      lat: request.query.lat,
      lng: request.query.lng,
      limit: 1,
      userId
    });

    const next = await getDiscoverFeed({
      lat: request.query.lat,
      lng: request.query.lng,
      timeSlotOverride: current.next_slot.key,
      limit: Number(request.query.limit || 10),
      userId
    });

    return next;
  });

  fastify.get('/trending', async (request) => {
    return {
      data: await getTrending(Number(request.query.limit || 10))
    };
  });
}