import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch {
    return null;
  }
}

export function getUserIdFromRequest(request) {
  // Dev mode: allow x-user-id header for testing
  if (config.nodeEnv === 'development') {
    const direct = request.headers['x-user-id'];
    if (direct) return String(direct);
  }

  const auth = request.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return null;
  const token = auth.slice(7);
  const payload = verifyToken(token);
  if (!payload) return null;

  return payload.sub || payload.user_id || null;
}

export function requireUser(request, reply) {
  const userId = getUserIdFromRequest(request);
  if (!userId) {
    return reply.code(401).send({ error: 'Unauthorized' });
  }
  request.user = { id: userId };
}