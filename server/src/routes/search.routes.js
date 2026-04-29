import { searchPlaces } from '../services/search.service.js';

export default async function searchRoutes(fastify) {
  fastify.get('/', async (request) => {
    const rows = await searchPlaces({
      q: request.query.q,
      category: request.query.category,
      vibe: request.query.vibe,
      audience: request.query.audience,
      minRating: request.query.min_rating,
      limit: request.query.limit
    });

    return {
      data: rows,
      total: rows.length
    };
  });
}