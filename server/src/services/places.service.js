import { query } from '../config/database.js';

export async function getPublishedPlaces({ page = 1, limit = 20, category, search, time_slot }) {
  const offset = (page - 1) * limit;
  const params = ['published'];
  const where = ['status = $1'];

  if (category) {
    params.push(category);
    where.push(`category = $${params.length}`);
  }

  if (search) {
    params.push(`%${search.toLowerCase()}%`);
    where.push(`name_normalized LIKE $${params.length}`);
  }

  if (time_slot) {
    params.push(time_slot);
    where.push(`$${params.length} = ANY(time_slots)`);
  }

  params.push(limit);
  params.push(offset);

  const sql = `
    SELECT id, name, category, description_vi, vibe_tags, audience_tags, rating, review_count,
           price_range, thumbnail, latitude, longitude, time_slots, trending_score
    FROM places
    WHERE ${where.join(' AND ')}
    ORDER BY trending_score DESC, rating DESC, created_at DESC
    LIMIT $${params.length - 1} OFFSET $${params.length}
  `;

  const countParams = params.slice(0, params.length - 2);
  const countSql = `SELECT COUNT(*)::int AS total FROM places WHERE ${where.join(' AND ')}`;

  const [listRes, countRes] = await Promise.all([query(sql, params), query(countSql, countParams)]);

  return {
    data: listRes.rows,
    pagination: {
      page,
      limit,
      total: countRes.rows[0]?.total || 0,
      totalPages: Math.ceil((countRes.rows[0]?.total || 0) / limit)
    }
  };
}

export async function getPlaceById(id) {
  const { rows } = await query('SELECT * FROM places WHERE id = $1 LIMIT 1', [id]);
  return rows[0] || null;
}

export async function savePlace(userId, placeId) {
  await query(
    `INSERT INTO saved_places (user_id, place_id)
     VALUES ($1, $2)
     ON CONFLICT (user_id, place_id) DO NOTHING`,
    [userId, placeId]
  );

  await query('UPDATE places SET save_count = save_count + 1 WHERE id = $1', [placeId]);
}

export async function unsavePlace(userId, placeId) {
  const result = await query('DELETE FROM saved_places WHERE user_id = $1 AND place_id = $2', [userId, placeId]);
  if (result.rowCount > 0) {
    await query('UPDATE places SET save_count = GREATEST(save_count - 1, 0) WHERE id = $1', [placeId]);
  }
}

export async function getSavedPlaces(userId) {
  const { rows } = await query(
    `SELECT p.*
     FROM saved_places s
     JOIN places p ON p.id = s.place_id
     WHERE s.user_id = $1
     ORDER BY s.created_at DESC`,
    [userId]
  );
  return rows;
}