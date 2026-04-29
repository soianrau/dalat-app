import { createWorker } from './queue.js';
import { recalculateUserPreference } from '../services/preference.service.js';

export function startPreferenceWorker() {
  return createWorker(
    'preference-calc',
    async (job) => {
      await recalculateUserPreference(job.data.userId);
    },
    {
      concurrency: 5
    }
  );
}