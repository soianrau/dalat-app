import { query } from '../config/database.js';

export async function exportPublishedData() {
  const [placesRes, reviewsRes] = await Promise.all([
    query('SELECT * FROM places WHERE status = $1 ORDER BY updated_at DESC', ['published']),
    query(
      `SELECT r.*
       FROM reviews r
       JOIN places p ON p.id = r.place_id
       WHERE p.status = 'published'`
    )
  ]);

  return {
    version: '1.0',
    exported_at: new Date().toISOString(),
    total: placesRes.rows.length,
    places: placesRes.rows,
    reviews: reviewsRes.rows
  };
}

export async function importPublishedPlaces(payload = {}) {
  const places = Array.isArray(payload.places) ? payload.places : [];
  let imported = 0;

  for (const place of places) {
    await query(
      `INSERT INTO places (
        id, slug, google_place_id, google_maps_url,
        name, name_normalized, description_raw, description_vi,
        category_raw, categories_raw, category,
        latitude, longitude, address, street, city, district, postal_code, distance_from_center,
        phone, website, email, opening_hours, popular_times,
        time_slots, vibe_tags, audience_tags, age_range, tips,
        price_range, avg_price, images, thumbnail, curated_images,
        rating, review_count, reviews_per_rating,
        view_count, save_count, share_count, trending_score,
        business_status, about_raw, ai_suggestions,
        status, published_at, updated_at
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,
        $20,$21,$22,$23,$24,$25,$26,$27,$28,$29,$30,$31,$32,$33,$34,
        $35,$36,$37,$38,$39,$40,$41,$42,$43,$44,'published',NOW(),NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug, name = EXCLUDED.name, name_normalized = EXCLUDED.name_normalized,
        description_vi = EXCLUDED.description_vi, category = EXCLUDED.category,
        latitude = EXCLUDED.latitude, longitude = EXCLUDED.longitude,
        address = EXCLUDED.address, phone = EXCLUDED.phone, website = EXCLUDED.website,
        opening_hours = EXCLUDED.opening_hours, popular_times = EXCLUDED.popular_times,
        time_slots = EXCLUDED.time_slots, vibe_tags = EXCLUDED.vibe_tags,
        audience_tags = EXCLUDED.audience_tags, age_range = EXCLUDED.age_range, tips = EXCLUDED.tips,
        price_range = EXCLUDED.price_range, avg_price = EXCLUDED.avg_price,
        images = EXCLUDED.images, thumbnail = EXCLUDED.thumbnail, curated_images = EXCLUDED.curated_images,
        rating = EXCLUDED.rating, review_count = EXCLUDED.review_count,
        trending_score = EXCLUDED.trending_score,
        status = 'published', published_at = NOW(), updated_at = NOW()`,
      [
        place.id, place.slug, place.google_place_id, place.google_maps_url,
        place.name, place.name_normalized, place.description_raw, place.description_vi,
        place.category_raw, place.categories_raw, place.category,
        place.latitude, place.longitude, place.address, place.street, place.city,
        place.district, place.postal_code, place.distance_from_center,
        place.phone, place.website, place.email,
        place.opening_hours ? JSON.stringify(place.opening_hours) : null,
        place.popular_times ? JSON.stringify(place.popular_times) : null,
        place.time_slots, place.vibe_tags, place.audience_tags, place.age_range, place.tips,
        place.price_range, place.avg_price,
        place.images ? JSON.stringify(place.images) : null,
        place.thumbnail, place.curated_images,
        place.rating, place.review_count,
        place.reviews_per_rating ? JSON.stringify(place.reviews_per_rating) : null,
        place.view_count || 0, place.save_count || 0, place.share_count || 0,
        place.trending_score || 0,
        place.business_status, place.about_raw ? JSON.stringify(place.about_raw) : null,
        place.ai_suggestions ? JSON.stringify(place.ai_suggestions) : null
      ]
    );
    imported += 1;
  }

  return { imported };
}

export async function getSyncDiff(remoteExport = {}) {
  const localRes = await query('SELECT id, updated_at FROM places WHERE status = $1', ['published']);
  const localMap = new Map(localRes.rows.map((item) => [item.id, new Date(item.updated_at).toISOString()]));
  const remoteMap = new Map((remoteExport.places || []).map((item) => [item.id, item.updated_at]));

  const onlyLocal = [...localMap.keys()].filter((id) => !remoteMap.has(id));
  const onlyRemote = [...remoteMap.keys()].filter((id) => !localMap.has(id));
  const changed = [...localMap.keys()].filter(
    (id) => remoteMap.has(id) && localMap.get(id) !== remoteMap.get(id)
  );

  return { onlyLocal, onlyRemote, changed };
}