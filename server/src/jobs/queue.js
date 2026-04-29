import { Queue, Worker } from 'bullmq';
import { redis } from '../config/redis.js';
import { logger } from '../utils/logger.js';

export const autoTagQueue = new Queue('auto-tag', { connection: redis });
export const preferenceQueue = new Queue('preference-calc', { connection: redis });

export function createWorker(name, processor, options = {}) {
  const worker = new Worker(name, processor, {
    connection: redis,
    ...options
  });

  worker.on('failed', (job, error) => {
    logger.error('Job failed', { queue: name, jobId: job?.id, error: error.message });
  });

  return worker;
}