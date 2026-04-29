import { config } from '../config/index.js';

export async function verifyIngestApiKey(request, reply) {
  const provided = request.headers['x-api-key'] || request.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!provided || provided !== config.ingestApiKey) {
    return reply.code(401).send({ error: 'Invalid API key' });
  }
}