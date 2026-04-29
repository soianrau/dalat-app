import slugify from 'slugify';

export function normalizeVietnamese(input = '') {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function slugifyName(name = '') {
  return slugify(normalizeVietnamese(name), {
    strict: true,
    lower: true,
    trim: true
  });
}

export async function uniqueSlug(name, queryFn) {
  const base = slugifyName(name);
  if (!base) return `place-${Date.now()}`;

  const { rows } = await queryFn(
    `SELECT slug FROM places WHERE slug LIKE $1 ORDER BY slug`,
    [`${base}%`]
  );

  if (!rows.length) return base;

  const existing = new Set(rows.map(r => r.slug));
  if (!existing.has(base)) return base;

  let i = 2;
  while (existing.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

export function parsePriceRangeToAvg(priceRange) {
  const map = {
    '$': 50000,
    '$$': 120000,
    '$$$': 250000,
    '$$$$': 500000
  };
  return map[priceRange] || null;
}

export function normalizeCrawlerEntry(entry = {}) {
  const longitude = entry.longitude ?? entry.longtitude ?? null;
  const title = entry.title || entry.name || null;

  return {
    ...entry,
    title,
    longitude,
    website: entry.website || entry.web_site || null,
    rating: entry.rating ?? entry.review_rating ?? 0,
    review_count: entry.review_count ?? 0,
    categories: Array.isArray(entry.categories) ? entry.categories : [],
    emails: Array.isArray(entry.emails) ? entry.emails : []
  };
}