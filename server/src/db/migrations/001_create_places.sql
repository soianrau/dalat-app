CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'place_status') THEN
    CREATE TYPE place_status AS ENUM (
      'raw',
      'ai_tagged',
      'reviewing',
      'approved',
      'published',
      'rejected',
      'archived'
    );
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS places (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(255) UNIQUE,
  google_place_id VARCHAR(255) UNIQUE,
  google_maps_url TEXT,
  name VARCHAR(255) NOT NULL,
  name_normalized VARCHAR(255),
  description_raw TEXT,
  description_vi TEXT,
  category_raw VARCHAR(100),
  categories_raw TEXT[],
  category VARCHAR(50),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address TEXT,
  street VARCHAR(255),
  city VARCHAR(100) DEFAULT 'Da Lat',
  district VARCHAR(100),
  postal_code VARCHAR(20),
  distance_from_center DECIMAL(6, 2),
  phone VARCHAR(20),
  website TEXT,
  email VARCHAR(255),
  opening_hours JSONB,
  popular_times JSONB,
  time_slots TEXT[],
  vibe_tags TEXT[],
  audience_tags TEXT[],
  age_range VARCHAR(20),
  tips TEXT,
  price_range VARCHAR(10),
  avg_price INTEGER,
  images JSONB,
  thumbnail TEXT,
  curated_images TEXT[],
  rating DECIMAL(2, 1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  reviews_per_rating JSONB,
  view_count INTEGER DEFAULT 0,
  save_count INTEGER DEFAULT 0,
  share_count INTEGER DEFAULT 0,
  trending_score DECIMAL(8, 4) DEFAULT 0,
  business_status VARCHAR(50),
  about_raw JSONB,
  owner_name VARCHAR(255),
  reservations JSONB,
  order_online JSONB,
  menu_url TEXT,
  ai_suggestions JSONB,
  ai_tagged_at TIMESTAMPTZ,
  status place_status DEFAULT 'raw',
  editor_notes TEXT,
  edited_by VARCHAR(100),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_places_status ON places(status);
CREATE INDEX IF NOT EXISTS idx_places_category ON places(category);
CREATE INDEX IF NOT EXISTS idx_places_time_slots ON places USING GIN(time_slots);
CREATE INDEX IF NOT EXISTS idx_places_vibe_tags ON places USING GIN(vibe_tags);
CREATE INDEX IF NOT EXISTS idx_places_audience_tags ON places USING GIN(audience_tags);
CREATE INDEX IF NOT EXISTS idx_places_rating ON places(rating DESC);
CREATE INDEX IF NOT EXISTS idx_places_trending ON places(trending_score DESC);
CREATE INDEX IF NOT EXISTS idx_places_name_trgm ON places USING GIN(name_normalized gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_places_location ON places(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_places_google_place ON places(google_place_id);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS places_updated_at ON places;
CREATE TRIGGER places_updated_at
BEFORE UPDATE ON places
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();