import { getUserPreference, trackUserEvent } from '../services/preference.service.js';
import { requireUser } from './_authHelpers.js';

export default async function preferencesRoutes(fastify) {
  fastify.post('/events', { preHandler: requireUser }, async (request, reply) => {
    const body = request.body || {};

    await trackUserEvent({
      userId: request.user.id,
      event: body.event,
      placeId: body.place_id || null,
      searchQuery: body.search_query || null,
      chatMessage: body.chat_message || null,
      metadata: body.metadata || null
    });

    return reply.code(204).send();
  });

  fastify.get('/preferences', { preHandler: requireUser }, async (request) => {
    const preferences = await getUserPreference(request.user.id);
    return preferences || {};
  });
}