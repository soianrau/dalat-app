import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../config/index.js';

export default async function authRoutes(fastify) {
  // Admin login (for dashboard)
  fastify.post('/admin/login', async (request, reply) => {
    const { username, password } = request.body || {};
    if (username === config.adminUsername && password === config.adminPassword) {
      return { success: true, token: Buffer.from(`${username}:${password}`).toString('base64') };
    }
    return reply.code(401).send({ success: false, error: 'Invalid credentials' });
  });

  // Anonymous user token (for mobile app)
  fastify.post('/auth/anonymous', async (request) => {
    const deviceId = request.body?.deviceId || crypto.randomUUID();
    const userId = `anon_${deviceId.replace(/-/g, '').slice(0, 16)}`;

    const token = jwt.sign(
      { sub: userId, type: 'anonymous' },
      config.jwtSecret,
      { expiresIn: '90d' }
    );

    return {
      success: true,
      token,
      user: { id: userId, displayName: 'Khách Đà Lạt' }
    };
  });
}