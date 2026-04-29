import { query } from '../config/database.js';
import { deepseekJson } from './ai.service.js';
import { parsePriceRangeToAvg } from '../utils/normalize.js';

function applyHeuristics(place, suggestion) {
  const output = { ...suggestion };
  const openingHoursText = JSON.stringify(place.opening_hours || {}).toLowerCase();
  const categoryRaw = (place.category_raw || '').toLowerCase();

  if (openingHoursText.includes('am') && !output.time_slots?.includes('morning')) {
    output.time_slots = [...new Set([...(output.time_slots || []), 'morning'])];
  }

  const popularTimes = place.popular_times || {};
  const hasSunsetPeak = Object.values(popularTimes).some((hours) => {
    if (!hours || typeof hours !== 'object') return false;
    const peak17 = Number(hours['17'] || 0);
    const peak18 = Number(hours['18'] || 0);
    return peak17 > 55 || peak18 > 55;
  });

  if (hasSunsetPeak) {
    output.time_slots = [...new Set([...(output.time_slots || []), 'sunset'])];
  }

  if (categoryRaw.includes('bar') || categoryRaw.includes('pub')) {
    output.time_slots = [...new Set([...(output.time_slots || []), 'evening', 'night'])];
  }

  if (!output.avg_price && place.price_range) {
    output.avg_price = parsePriceRangeToAvg(place.price_range);
  }

  return output;
}

export async function autoTagPlace(placeId) {
  const placeRes = await query('SELECT * FROM places WHERE id = $1 LIMIT 1', [placeId]);
  const place = placeRes.rows[0];
  if (!place) {
    throw new Error(`Place not found: ${placeId}`);
  }

  const context = {
    name: place.name,
    category_raw: place.category_raw,
    categories_raw: place.categories_raw,
    description_raw: place.description_raw,
    about_raw: place.about_raw,
    popular_times: place.popular_times,
    price_range: place.price_range,
    opening_hours: place.opening_hours,
    distance_from_center: place.distance_from_center
  };

  const fallback = {
    category: place.category || (place.category_raw ? String(place.category_raw).toLowerCase() : 'other'),
    time_slots: ['morning', 'afternoon'],
    vibe_tags: ['chill'],
    audience_tags: ['friends'],
    age_range: 'all',
    description_vi: place.description_raw || place.name,
    tips: 'Nen kiem tra gio dong cua truoc khi den.',
    avg_price: parsePriceRangeToAvg(place.price_range)
  };

  const { data, usage } = await deepseekJson(
    'Bạn là chuyên gia phân tích địa điểm du lịch Đà Lạt. Luôn trả về JSON hợp lệ.',
    `Phân tích địa điểm sau và trả về JSON với các field: category (cafe|restaurant|attraction|hotel|bar|bakery|market|nature|temple|other), time_slots (mảng gồm: sunrise,morning,noon,afternoon,sunset,evening,night), vibe_tags (mảng gồm: chill,romantic,adventure,view,checkin,cozy,modern,vintage,local), audience_tags (mảng gồm: couple,family,solo,friends,group), age_range (18-25|25-35|35-50|all), description_vi (mô tả hấp dẫn 2-3 câu bằng tiếng Việt), tips (một tip hữu ích cho du khách), avg_price (giá trung bình VNĐ/người).\nContext: ${JSON.stringify(context)}`,
    fallback
  );

  const suggestion = applyHeuristics(place, { ...fallback, ...data });

  await query(
    `UPDATE places
      SET ai_suggestions = $2,
          category = COALESCE($3, category),
          time_slots = COALESCE($4, time_slots),
          vibe_tags = COALESCE($5, vibe_tags),
          audience_tags = COALESCE($6, audience_tags),
          age_range = COALESCE($7, age_range),
          description_vi = COALESCE($8, description_vi),
          tips = COALESCE($9, tips),
          avg_price = COALESCE($10, avg_price),
          ai_tagged_at = NOW(),
          status = 'ai_tagged'
      WHERE id = $1`,
    [
      placeId,
      JSON.stringify(suggestion),
      suggestion.category || null,
      suggestion.time_slots || null,
      suggestion.vibe_tags || null,
      suggestion.audience_tags || null,
      suggestion.age_range || null,
      suggestion.description_vi || null,
      suggestion.tips || null,
      suggestion.avg_price || null
    ]
  );

  return {
    placeId,
    usage,
    suggestion
  };
}