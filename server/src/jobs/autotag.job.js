import { createWorker } from './queue.js';
import { autoTagPlace } from '../services/autotag.service.js';

export function startAutoTagWorker() {
  return createWorker(
    'auto-tag',
    async (job) => {
      await autoTagPlace(job.data.placeId);
    },
    {
      concurrency: 3
    }
  );
}