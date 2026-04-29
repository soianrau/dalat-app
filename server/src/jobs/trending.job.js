import { query } from '../config/database.js';
import { logger } from '../utils/logger.js';

export async function recalculateTrendingScores() {
  logger.info('Starting trending score recalculation');

  try {
    // Calculate trending scores based on events in the last 7 days
    await query(`
      UPDATE places SET trending_score = COALESCE(scores.score, 0)
      FROM (
        SELECT
          e.place_id,
          (
            COUNT(*) FILTER (WHERE e.event = 'view') * 1 +
            COUNT(*) FILTER (WHERE e.event = 'deep_view') * 2 +
            COUNT(*) FILTER (WHERE e.event = 'save') * 5 +
            COUNT(*) FILTER (WHERE e.event = 'share') * 3 +
            COUNT(*) FILTER (WHERE e.event = 'direction') * 4 +
            COUNT(*) FILTER (WHERE e.event = 'call') * 4
          ) AS score
        FROM user_events e
        WHERE e.place_id IS NOT NULL
          AND e.created_at >= NOW() - INTERVAL '7 days'
        GROUP BY e.place_id
      ) AS scores
      WHERE places.id = scores.place_id
    `);

    // Reset scores for places with no recent activity
    await query(`
      UPDATE places SET trending_score = GREATEST(trending_score * 0.5, 0)
      WHERE id NOT IN (
        SELECT DISTINCT place_id FROM user_events
        WHERE place_id IS NOT NULL AND created_at >= NOW() - INTERVAL '7 days'
      ) AND trending_score > 0
    `);

    // Also update based on view_count/save_count for places without events yet
    await query(`
      UPDATE places SET trending_score = GREATEST(
        trending_score,
        (view_count * 0.5 + save_count * 3 + share_count * 2)
      )
      WHERE status = 'published' AND trending_score = 0
    `);

    logger.info('Trending score recalculation completed');
  } catch (error) {
    logger.error('Trending score recalculation failed', { error: error.message });
  }
}

// Start cron-like scheduler (runs every 6 hours)
export function startTrendingScheduler() {
  const SIX_HOURS = 6 * 60 * 60 * 1000;

  // Run once on startup (after 30 seconds delay)
  setTimeout(() => recalculateTrendingScores(), 30000);

  // Then run every 6 hours
  setInterval(() => recalculateTrendingScores(), SIX_HOURS);

  logger.info('Trending score scheduler started (every 6 hours)');
}
