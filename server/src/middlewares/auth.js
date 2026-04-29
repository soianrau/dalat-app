import { config } from '../config/index.js';

export async function requireAdminAuth(request, reply) {
  const header = request.headers.authorization;
  if (!header?.startsWith('Basic ')) {
    reply.header('WWW-Authenticate', 'Basic realm="admin"');
    return reply.code(401).send({ error: 'Unauthorized' });
  }

  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf-8');
  const [username, password] = decoded.split(':');
  if (username !== config.adminUsername || password !== config.adminPassword) {
    return reply.code(401).send({ error: 'Invalid credentials' });
  }
}