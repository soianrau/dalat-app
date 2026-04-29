import { buildApp } from './app.js';
import { config } from './config/index.js';
import { logger } from './utils/logger.js';

const app = await buildApp();

try {
  await app.listen({ port: config.port, host: config.host });
  logger.info('Server started', { port: config.port, host: config.host });
} catch (error) {
  logger.error('Failed to start server', { error: error.message });
  process.exit(1);
}