import { query } from '../config/database.js';
import { getCurrentTimeSlot, getNextTimeSlot } from '../utils/timeSlot.js';
import { haversineDistance } from '../utils/geo.js';

function computePreferenceMatch(place, prefs, currentSlot) {
  if (!prefs) return 0;

  const categoryScore = Number(prefs.category_scores?.[place.category] || 0);
  const vibeScores = place.vibe_tags?.map((v) => Number(prefs.vibe_scores?.[v] || 0)) || [0];
  const audienceScores = place.audience_tags?.map((a) => Number(prefs.audience_score?.[a] || 0)) || [0];
  const timeSlotScore = Number(prefs.time_slot_scores?.[currentSlot] || 0);

  const avgVibe = vibeScores.length ? vibeScores.reduce((a, b) => a + b, 0) / vibeScores.length : 0;
  const avgAudience = audienceScores.length ? audienceScores.reduce((a, b) => a + b, 0) / audienceScores.length : 0;

  return (categoryScore * 0.35 + avgVibe * 0.25 + avgAudience * 0.2 + timeSlotScore * 0.2);
}

export async function getDiscoverFeed({ lat, lng, timeSlotOverride, limit = 10, userId }) {
  const slotMeta = timeSlotOverride
    ? { ...getCurrentTimeSlot(new Date()), key: timeSlotOverride }
    : getCurrentTimeSlot(new Date());

  const prefsRes = userId
    ? await query('SELECT * FROM user_preferences WHERE user_id = $1 LIMIT 1', [userId])
    : { rows: [] };
  const prefs = prefsRes.rows[0] || null;

  const listRes = await query(
    `SELECT id, name, category, description_vi, vibe_tags, audience_tags, rating,
            review_count, price_range, thumbnail, trending_score, latitude, longitude
     FROM places
     WHERE status = 'published' AND $1 = ANY(time_slots)
     LIMIT 200`,
    [slotMeta.key]
  );

  const places = listRes.rows.map((place) => {
    const preferenceMatch = computePreferenceMatch(place, prefs, slotMeta.key);
    const trendingScore = Math.min(Number(place.trending_score || 0) / 100, 1);
    const distanceKm = lat && lng ? haversineDistance(Number(lat), Number(lng), Number(place.latitude), Number(place.longitude)) : null;
    const proximityScore = distanceKm == null ? 0 : Math.max(0, 1 - distanceKm / 20);
    const randomFactor = Math.random();

    const finalScore = preferenceMatch * 0.4 + trendingScore * 0.3 + proximityScore * 0.2 + randomFactor * 0.1;

    return {
      ...place,
      distance_km: distanceKm == null ? null : Number(distanceKm.toFixed(2)),
      match_score: Number(finalScore.toFixed(4)),
      _score: finalScore
    };
  });

  places.sort((a, b) => b._score - a._score);

  const nextSlot = getNextTimeSlot(slotMeta.key);
  const nextCountRes = await query(
    `SELECT COUNT(*)::int AS count
     FROM places
     WHERE status = 'published' AND $1 = ANY(time_slots)`,
    [nextSlot.key]
  );

  return {
    time_slot: slotMeta,
    places: places.slice(0, Number(limit)).map(({ _score, ...rest }) => rest),
    next_slot: {
      key: nextSlot.key,
      label: nextSlot.label,
      preview_count: nextCountRes.rows[0]?.count || 0
    }
  };
}

export async function getTrending(limit = 10) {
  const { rows } = await query(
    `SELECT id, name, category, description_vi, rating, review_count, thumbnail, trending_score
     FROM places
     WHERE status = 'published'
     ORDER BY trending_score DESC, review_count DESC
     LIMIT $1`,
    [Number(limit)]
  );
  return rows;
}