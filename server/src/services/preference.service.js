import { query } from '../config/database.js';
import { preferenceQueue } from '../jobs/queue.js';

const EVENT_WEIGHTS = {
  view: 1,
  deep_view: 2,
  save: 4,
  unsave: -3,
  share: 3,
  search: 2,
  chat_ask: 3,
  direction: 3,
  call: 4,
  skip: -0.5
};

function decayForDate(createdAt) {
  const now = new Date();
  const diffDays = Math.floor((now - new Date(createdAt)) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 1;
  if (diffDays <= 1) return 0.95;
  if (diffDays <= 3) return 0.85;
  if (diffDays <= 7) return 0.7;
  if (diffDays <= 14) return 0.5;
  if (diffDays <= 30) return 0.3;
  return 0.1;
}

function normalizeScoreMap(map) {
  const values = Object.values(map);
  if (!values.length) return map;
  const max = Math.max(...values);
  if (max <= 0) return map;

  const out = {};
  for (const key of Object.keys(map)) {
    out[key] = Number((map[key] / max).toFixed(4));
  }
  return out;
}

function topKeys(map, limit = 3) {
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key]) => key);
}

export async function trackUserEvent({ userId, event, placeId = null, searchQuery = null, chatMessage = null, metadata = null }) {
  await query(
    `INSERT INTO user_events (user_id, event, place_id, search_query, chat_message, metadata)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [userId, event, placeId, searchQuery, chatMessage, metadata]
  );

  const countRes = await query('SELECT COUNT(*)::int AS count FROM user_events WHERE user_id = $1', [userId]);
  const count = countRes.rows[0]?.count || 0;

  if (count % 10 === 0) {
    await preferenceQueue.add('recalculate-preferences', { userId });
  }
}

export async function recalculateUserPreference(userId) {
  const eventsRes = await query(
    `SELECT e.*, p.category, p.vibe_tags, p.audience_tags, p.time_slots
     FROM user_events e
     LEFT JOIN places p ON p.id = e.place_id
     WHERE e.user_id = $1 AND e.created_at >= NOW() - INTERVAL '30 days'
     ORDER BY e.created_at DESC`,
    [userId]
  );

  const categoryScores = {};
  const vibeScores = {};
  const audienceScore = {};
  const timeSlotScores = {};

  for (const event of eventsRes.rows) {
    const weight = (EVENT_WEIGHTS[event.event] ?? 0) * decayForDate(event.created_at);

    if (event.category) {
      categoryScores[event.category] = (categoryScores[event.category] || 0) + weight;
    }

    for (const vibe of event.vibe_tags || []) {
      vibeScores[vibe] = (vibeScores[vibe] || 0) + weight;
    }

    for (const audience of event.audience_tags || []) {
      audienceScore[audience] = (audienceScore[audience] || 0) + weight;
    }

    for (const slot of event.time_slots || []) {
      timeSlotScores[slot] = (timeSlotScores[slot] || 0) + weight;
    }
  }

  const normalizedCategory = normalizeScoreMap(categoryScores);
  const normalizedVibes = normalizeScoreMap(vibeScores);
  const normalizedAudience = normalizeScoreMap(audienceScore);
  const normalizedTimeSlots = normalizeScoreMap(timeSlotScores);

  const topCategories = topKeys(normalizedCategory);
  const topVibes = topKeys(normalizedVibes);

  await query(
    `INSERT INTO user_preferences (
      user_id, category_scores, vibe_scores, audience_score, time_slot_scores,
      top_categories, top_vibes, event_count, last_calculated_at
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
    ON CONFLICT (user_id) DO UPDATE SET
      category_scores = EXCLUDED.category_scores,
      vibe_scores = EXCLUDED.vibe_scores,
      audience_score = EXCLUDED.audience_score,
      time_slot_scores = EXCLUDED.time_slot_scores,
      top_categories = EXCLUDED.top_categories,
      top_vibes = EXCLUDED.top_vibes,
      event_count = EXCLUDED.event_count,
      last_calculated_at = EXCLUDED.last_calculated_at,
      updated_at = NOW()`,
    [
      userId,
      JSON.stringify(normalizedCategory),
      JSON.stringify(normalizedVibes),
      JSON.stringify(normalizedAudience),
      JSON.stringify(normalizedTimeSlots),
      topCategories,
      topVibes,
      eventsRes.rows.length
    ]
  );
}

export async function getUserPreference(userId) {
  const { rows } = await query('SELECT * FROM user_preferences WHERE user_id = $1 LIMIT 1', [userId]);
  return rows[0] || null;
}