import { chat } from '../services/chat.service.js';
import { requireUser } from './_authHelpers.js';
import { trackUserEvent } from '../services/preference.service.js';

export default async function chatRoutes(fastify) {
  fastify.post('/', { preHandler: requireUser }, async (request) => {
    const body = request.body || {};
    const message = body.message || '';

    const result = await chat(message);

    try {
      await trackUserEvent({
        userId: request.user.id,
        event: 'chat_ask',
        chatMessage: message,
        metadata: { conversation_id: body.conversation_id || null }
      });
    } catch (_) { /* skip if tracking fails */ }

    return result;
  });
}