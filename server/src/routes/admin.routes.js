import { query } from '../config/database.js';
import { requireAdminAuth } from '../middlewares/auth.js';
import { autoTagQueue } from '../jobs/queue.js';
import { getPlaceById } from '../services/places.service.js';

function buildAdminFilters(queryParams = {}) {
  const { status, category, search } = queryParams;
  const where = [];
  const params = [];

  if (status) {
    const statuses = String(status).split(',').map((s) => s.trim()).filter(Boolean);
    if (statuses.length === 1) {
      params.push(statuses[0]);
      where.push(`status = $${params.length}`);
    } else if (statuses.length > 1) {
      params.push(statuses);
      where.push(`status = ANY($${params.length})`);
    }
  }
  if (category) {
    params.push(category);
    where.push(`category = $${params.length}`);
  }
  if (search) {
    params.push(`%${String(search).toLowerCase()}%`);
    where.push(`name_normalized LIKE $${params.length}`);
  }

  return {
    clause: where.length ? `WHERE ${where.join(' AND ')}` : '',
    params
  };
}

export default async function adminRoutes(fastify) {
  fastify.addHook('preHandler', requireAdminAuth);

  fastify.get('/dashboard', async () => {
    const [counts, published] = await Promise.all([
      query('SELECT status, COUNT(*)::int AS count FROM places GROUP BY status'),
      query("SELECT COUNT(*)::int AS total FROM places WHERE status = 'published'")
    ]);

    return {
      stats: counts.rows,
      published: published.rows[0]?.total || 0
    };
  });

  fastify.get('/places', async (request) => {
    const page = Number(request.query.page || 1);
    const limit = Math.min(Number(request.query.limit || 20), 100);
    const sort = ['created_at', 'rating', 'name', 'review_count'].includes(request.query.sort)
      ? request.query.sort
      : 'created_at';
    const order = String(request.query.order || 'desc').toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    const filter = buildAdminFilters(request.query);
    const offset = (page - 1) * limit;

    const listSql = `
      SELECT id, name, category_raw, category, status, rating, review_count,
             thumbnail, ai_suggestions, created_at,
             (ai_suggestions IS NOT NULL) AS has_ai_tags
      FROM places
      ${filter.clause}
      ORDER BY ${sort} ${order}
      LIMIT $${filter.params.length + 1}
      OFFSET $${filter.params.length + 2}
    `;

    const countSql = `SELECT COUNT(*)::int AS total FROM places ${filter.clause}`;

    const [listRes, countRes, statsRes] = await Promise.all([
      query(listSql, [...filter.params, limit, offset]),
      query(countSql, filter.params),
      query('SELECT status, COUNT(*)::int AS count FROM places GROUP BY status')
    ]);

    const stats = { raw: 0, ai_tagged: 0, reviewing: 0, approved: 0, published: 0, rejected: 0, archived: 0 };
    for (const row of statsRes.rows) stats[row.status] = row.count;

    const total = countRes.rows[0]?.total || 0;
    return {
      data: listRes.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      stats
    };
  });

  fastify.get('/places/:id', async (request, reply) => {
    const place = await getPlaceById(request.params.id);
    if (!place) return reply.code(404).send({ error: 'Not found' });
    return place;
  });

  fastify.put('/places/:id', async (request, reply) => {
    const allowed = [
      'category',
      'time_slots',
      'vibe_tags',
      'audience_tags',
      'age_range',
      'description_vi',
      'tips',
      'avg_price',
      'curated_images',
      'editor_notes',
      'edited_by'
    ];

    const fields = [];
    const values = [];

    for (const key of allowed) {
      if (Object.hasOwn(request.body || {}, key)) {
        values.push(request.body[key]);
        fields.push(`${key} = $${values.length}`);
      }
    }

    if (!fields.length) return reply.code(400).send({ error: 'No valid fields' });

    values.push(request.params.id);
    const { rows } = await query(
      `UPDATE places
       SET ${fields.join(', ')}, status = 'reviewing', updated_at = NOW()
       WHERE id = $${values.length}
       RETURNING id, status, updated_at`,
      values
    );

    if (!rows[0]) return reply.code(404).send({ error: 'Not found' });
    return rows[0];
  });

  fastify.post('/places/:id/approve', async (request, reply) => {
    const { rows } = await query("UPDATE places SET status = 'approved' WHERE id = $1 RETURNING id, status", [request.params.id]);
    if (!rows[0]) return reply.code(404).send({ error: 'Not found' });
    return rows[0];
  });

  fastify.post('/places/:id/publish', async (request, reply) => {
    const { rows } = await query("UPDATE places SET status = 'published', published_at = NOW() WHERE id = $1 RETURNING id, status", [request.params.id]);
    if (!rows[0]) return reply.code(404).send({ error: 'Not found' });
    return rows[0];
  });

  fastify.post('/places/:id/reject', async (request, reply) => {
    const { rows } = await query("UPDATE places SET status = 'rejected' WHERE id = $1 RETURNING id, status", [request.params.id]);
    if (!rows[0]) return reply.code(404).send({ error: 'Not found' });
    return rows[0];
  });

  fastify.post('/places/:id/retag', async (request) => {
    await autoTagQueue.add('autotag-place', { placeId: request.params.id }, { attempts: 3 });
    return { status: 'queued', placeId: request.params.id };
  });

  fastify.post('/places/bulk-publish', async (request) => {
    const ids = request.body?.ids || [];
    await query("UPDATE places SET status = 'published', published_at = NOW() WHERE id = ANY($1::uuid[])", [ids]);
    return { updated: ids.length };
  });

  fastify.post('/places/bulk-reject', async (request) => {
    const ids = request.body?.ids || [];
    await query("UPDATE places SET status = 'rejected' WHERE id = ANY($1::uuid[])", [ids]);
    return { updated: ids.length };
  });

  fastify.get('/places/export', async () => {
    const { rows } = await query("SELECT * FROM places WHERE status = 'published' ORDER BY updated_at DESC");
    return { total: rows.length, data: rows };
  });
}