import { query } from '../config/database.js';

export async function searchPlaces({ q, category, vibe, audience, minRating = 0, limit = 20 }) {
  const params = ['published'];
  const where = ['status = $1'];

  if (q) {
    params.push(`%${q.toLowerCase()}%`);
    where.push(`name_normalized LIKE $${params.length}`);
  }

  if (category) {
    params.push(category);
    where.push(`category = $${params.length}`);
  }

  if (vibe) {
    params.push(vibe);
    where.push(`$${params.length} = ANY(vibe_tags)`);
  }

  if (audience) {
    params.push(audience);
    where.push(`$${params.length} = ANY(audience_tags)`);
  }

  params.push(Number(minRating));
  where.push(`rating >= $${params.length}`);

  params.push(Number(limit));

  const sql = `
    SELECT id, name, category, description_vi, vibe_tags, audience_tags,
           rating, review_count, price_range, thumbnail, trending_score
    FROM places
    WHERE ${where.join(' AND ')}
    ORDER BY rating DESC, review_count DESC
    LIMIT $${params.length}
  `;

  const { rows } = await query(sql, params);
  return rows;
}