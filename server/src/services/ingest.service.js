import { query, withTransaction } from '../config/database.js';
import { autoTagQueue } from '../jobs/queue.js';
import { config } from '../config/index.js';
import { haversineDistance } from '../utils/geo.js';
import {
  normalizeCrawlerEntry,
  normalizeVietnamese,
  parsePriceRangeToAvg,
  uniqueSlug
} from '../utils/normalize.js';
import { query as dbQuery } from '../config/database.js';

function validateRequired(entry) {
  if (!entry.title || entry.latitude == null || entry.longitude == null) {
    const error = new Error('Missing required fields');
    error.statusCode = 400;
    throw error;
  }
}

function extractStreet(entry) {
  return entry.complete_address?.street || entry.street || null;
}

function extractCity(entry) {
  return entry.complete_address?.city || entry.city || 'Da Lat';
}

function extractPostal(entry) {
  return entry.complete_address?.postal_code || entry.postal_code || null;
}

async function toDbPayload(entry) {
  const slug = await uniqueSlug(entry.title, dbQuery);
  const nameNormalized = normalizeVietnamese(entry.title);
  const distance = haversineDistance(
    Number(entry.latitude),
    Number(entry.longitude),
    config.dalatCenterLat,
    config.dalatCenterLng
  );

  return {
    slug,
    google_place_id: entry.place_id || null,
    google_maps_url: entry.link || null,
    name: entry.title,
    name_normalized: nameNormalized,
    description_raw: entry.description || null,
    category_raw: entry.category || null,
    categories_raw: entry.categories || [],
    latitude: Number(entry.latitude),
    longitude: Number(entry.longitude),
    address: entry.address || null,
    street: extractStreet(entry),
    city: extractCity(entry),
    district: entry.complete_address?.borough || entry.district || null,
    postal_code: extractPostal(entry),
    distance_from_center: Number(distance.toFixed(2)),
    phone: entry.phone || null,
    website: entry.website || null,
    email: entry.emails?.[0] || null,
    opening_hours: entry.open_hours || null,
    popular_times: entry.popular_times || null,
    price_range: entry.price_range || null,
    avg_price: parsePriceRangeToAvg(entry.price_range),
    images: entry.images || [],
    thumbnail: entry.thumbnail || null,
    rating: Number(entry.rating || 0),
    review_count: Number(entry.review_count || 0),
    reviews_per_rating: entry.reviews_per_rating || null,
    business_status: entry.status || null,
    about_raw: entry.about || null,
    status: 'raw'
  };
}

async function findDuplicateByGoogleId(googlePlaceId) {
  if (!googlePlaceId) return null;
  const { rows } = await query('SELECT id FROM places WHERE google_place_id = $1 LIMIT 1', [googlePlaceId]);
  return rows[0] || null;
}

async function insertReviews(client, placeId, userReviews = []) {
  for (const review of userReviews) {
    await client.query(
      `INSERT INTO reviews (place_id, author_name, rating, content, images, reviewed_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        placeId,
        review.name || null,
        review.rating ? Number(review.rating) : null,
        review.description || null,
        review.images || [],
        review.when || null
      ]
    );
  }
}

export async function ingestPlace(rawEntry) {
  const entry = normalizeCrawlerEntry(rawEntry);
  validateRequired(entry);

  const duplicate = await findDuplicateByGoogleId(entry.place_id);
  if (duplicate) {
    return {
      status: 'duplicate',
      id: duplicate.id,
      message: 'Already exists'
    };
  }

  const payload = await toDbPayload(entry);

  const created = await withTransaction(async (client) => {
    const insert = await client.query(
      `INSERT INTO places (
        slug, google_place_id, google_maps_url, name, name_normalized,
        description_raw, category_raw, categories_raw,
        latitude, longitude, address, street, city, district, postal_code, distance_from_center,
        phone, website, email, opening_hours, popular_times,
        price_range, avg_price, images, thumbnail,
        rating, review_count, reviews_per_rating,
        business_status, about_raw, status
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8,
        $9, $10, $11, $12, $13, $14, $15, $16,
        $17, $18, $19, $20, $21,
        $22, $23, $24, $25,
        $26, $27, $28,
        $29, $30, $31
      ) RETURNING id`,
      [
        payload.slug,
        payload.google_place_id,
        payload.google_maps_url,
        payload.name,
        payload.name_normalized,
        payload.description_raw,
        payload.category_raw,
        payload.categories_raw,
        payload.latitude,
        payload.longitude,
        payload.address,
        payload.street,
        payload.city,
        payload.district,
        payload.postal_code,
        payload.distance_from_center,
        payload.phone,
        payload.website,
        payload.email,
        payload.opening_hours,
        payload.popular_times,
        payload.price_range,
        payload.avg_price,
        JSON.stringify(payload.images),
        payload.thumbnail,
        payload.rating,
        payload.review_count,
        payload.reviews_per_rating,
        payload.business_status,
        payload.about_raw,
        payload.status
      ]
    );

    const placeId = insert.rows[0].id;
    await insertReviews(client, placeId, entry.user_reviews || []);
    return placeId;
  });

  await autoTagQueue.add(
    'autotag-place',
    { placeId: created },
    { attempts: 3, backoff: { type: 'exponential', delay: 1000 } }
  );

  return {
    status: 'created',
    id: created,
    message: 'Place ingested'
  };
}

export async function ingestPlacesBatch(entries = []) {
  const results = [];
  for (const entry of entries) {
    try {
      const result = await ingestPlace(entry);
      results.push(result);
    } catch (error) {
      results.push({ status: 'error', message: error.message });
    }
  }
  return results;
}

export async function getIngestStats() {
  const { rows } = await query(
    `SELECT status, COUNT(*)::int AS count
     FROM places
     GROUP BY status`
  );

  return rows.reduce(
    (acc, item) => {
      acc[item.status] = item.count;
      return acc;
    },
    {
      raw: 0,
      ai_tagged: 0,
      reviewing: 0,
      approved: 0,
      published: 0,
      rejected: 0,
      archived: 0
    }
  );
}