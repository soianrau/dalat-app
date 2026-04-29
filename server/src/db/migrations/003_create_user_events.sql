DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'event_type') THEN
    CREATE TYPE event_type AS ENUM (
      'view',
      'deep_view',
      'save',
      'unsave',
      'share',
      'search',
      'chat_ask',
      'direction',
      'call',
      'skip'
    );
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS user_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event event_type NOT NULL,
  place_id UUID REFERENCES places(id) ON DELETE SET NULL,
  search_query TEXT,
  chat_message TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_user ON user_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_place ON user_events(place_id);
CREATE INDEX IF NOT EXISTS idx_events_type ON user_events(event);
CREATE INDEX IF NOT EXISTS idx_events_created ON user_events(created_at DESC);