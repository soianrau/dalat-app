import IORedis from 'ioredis';
import { config } from './index.js';

export const redis = new IORedis(config.redisUrl, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false
});