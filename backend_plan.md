# 🏗️ DaLat App — Backend Implementation Plan (Chi Tiết)

> **Mục đích**: Tài liệu này mô tả TOÀN BỘ backend cần build, từng file, từng API, từng bảng DB.
> Bạn review xong, chọn model xử lý, rồi mình code.

---

## Quyết Định Đã Chốt

| Hạng mục | Quyết định |
|----------|-----------|
| Runtime | Node.js |
| Framework | **Fastify** (nhanh, schema validation built-in) |
| Database | **PostgreSQL** (+ pgvector cho AI search sau này) |
| AI Provider | **DeepSeek API** (bạn đã có key) |
| Auth (Dashboard) | Basic auth (username/password cứng) |
| Auth (Mobile App) | Firebase Auth (Phase sau) |
| Queue | BullMQ + Redis (cho AI auto-tag background jobs) |
| Environment | Local first → Push to production |

---

## 1. Project Structure

```
server/
├── .env                          # Environment variables
├── .env.example                  # Template
├── package.json
├── nodemon.json                  # Dev auto-reload config
│
├── src/
│   ├── app.js                    # Fastify app setup, plugins, hooks
│   ├── server.js                 # Entry point — start server
│   │
│   ├── config/
│   │   ├── index.js              # Load & validate env vars
│   │   ├── database.js           # PostgreSQL connection pool
│   │   └── redis.js              # Redis connection (cho BullMQ)
│   │
│   ├── routes/
│   │   ├── ingest.routes.js      # POST /api/ingest/places — Crawler push data
│   │   ├── admin.routes.js       # CRUD cho Editor Dashboard
│   │   ├── places.routes.js      # Public API cho Mobile App
│   │   ├── discover.routes.js    # Time-aware discovery API
│   │   ├── chat.routes.js        # AI chat endpoint
│   │   ├── search.routes.js      # Search & filter
│   │   ├── auth.routes.js        # Auth endpoints
│   │   ├── preferences.routes.js # User preference tracking
│   │   └── sync.routes.js        # Local → Production sync
│   │
│   ├── services/
│   │   ├── ingest.service.js     # Xử lý data từ crawler
│   │   ├── ai.service.js         # DeepSeek API integration
│   │   ├── autotag.service.js    # AI auto-tag logic
│   │   ├── discovery.service.js  # Time-based recommendation
│   │   ├── search.service.js     # Full-text search + filters
│   │   ├── chat.service.js       # Chat intent router + AI
│   │   ├── preference.service.js # User behavior tracking
│   │   ├── sync.service.js       # Sync local → production
│   │   └── places.service.js     # CRUD places
│   │
│   ├── jobs/
│   │   ├── queue.js              # BullMQ queue setup
│   │   ├── autotag.job.js        # Background: AI auto-tag new places
│   │   └── preference.job.js     # Background: Recalculate user prefs
│   │
│   ├── middlewares/
│   │   ├── auth.js               # Basic auth cho Dashboard
│   │   ├── apikey.js             # API key cho Crawler ingest
│   │   └── rateLimit.js          # Rate limiting
│   │
│   ├── utils/
│   │   ├── geo.js                # Haversine distance, bounding box
│   │   ├── timeSlot.js           # Khung giờ logic
│   │   ├── normalize.js          # Normalize crawler data
│   │   └── logger.js             # Logging setup
│   │
│   └── db/
│       ├── migrations/
│       │   ├── 001_create_places.sql
│       │   ├── 002_create_users.sql
│       │   ├── 003_create_user_events.sql
│       │   ├── 004_create_user_preferences.sql
│       │   └── 005_create_reviews.sql
│       ├── seeds/
│       │   └── sample_places.sql # Mock data cho dev
│       └── migrate.js            # Migration runner
│
└── scripts/
    ├── sync-to-production.js     # Script push data lên VPS
    └── generate-embeddings.js    # Generate vector embeddings (Phase sau)
```

---

## 2. Database Schema (Chi Tiết Hoàn Chỉnh)

### Bảng `places` — Bảng chính

```sql
-- Migration 001_create_places.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";    -- Full-text search

CREATE TYPE place_status AS ENUM (
    'raw',           -- Vừa crawl về, chưa xử lý
    'ai_tagged',     -- AI đã gợi ý tags
    'reviewing',     -- Editor đang review
    'approved',      -- Editor đã duyệt
    'published',     -- Đã publish lên app
    'rejected',      -- Bỏ qua
    'archived'       -- Lưu trữ
);

CREATE TABLE places (
    -- Identity
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(255) UNIQUE,
    google_place_id VARCHAR(255) UNIQUE,      -- Dedup key
    google_maps_url TEXT,

    -- Basic Info
    name VARCHAR(255) NOT NULL,
    name_normalized VARCHAR(255),              -- Lowercase, no diacritics (cho search)
    description_raw TEXT,                       -- Mô tả gốc từ Google
    description_vi TEXT,                        -- Mô tả tiếng Việt (AI generate / Editor viết)
    
    -- Category (raw từ Google + curated)
    category_raw VARCHAR(100),                 -- "Coffee shop" — Google gốc
    categories_raw TEXT[],                     -- ["Coffee shop", "Cafe"] — Google gốc
    category VARCHAR(50),                      -- "cafe" — Normalized (AI + Editor)
    
    -- Location
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT,
    street VARCHAR(255),
    city VARCHAR(100) DEFAULT 'Đà Lạt',
    district VARCHAR(100),
    postal_code VARCHAR(20),
    distance_from_center DECIMAL(6, 2),        -- km từ trung tâm TP

    -- Contact
    phone VARCHAR(20),
    website TEXT,
    email VARCHAR(255),

    -- Time & Hours
    opening_hours JSONB,                        -- {"Monday": ["7 AM–9 PM"], ...}
    popular_times JSONB,                        -- {"Monday": {"8": 30, "9": 65, ...}, ...}
    
    -- ⭐ DaLat App Tags (AI gợi ý + Editor confirm)
    time_slots TEXT[],                          -- ['sunrise','morning','noon','afternoon','sunset','evening','night']
    vibe_tags TEXT[],                           -- ['chill','romantic','adventure','view','checkin','cozy','modern','vintage']
    audience_tags TEXT[],                       -- ['couple','family','solo','friends','group']
    age_range VARCHAR(20),                     -- '18-25', '25-35', 'all'
    tips TEXT,                                  -- "Nên đến trước 5h30 để kịp mây"
    
    -- Pricing
    price_range VARCHAR(10),                   -- '$', '$$', '$$$', '$$$$'
    avg_price INTEGER,                         -- VNĐ trung bình (Editor nhập)

    -- Media
    images JSONB,                               -- [{"title": "...", "image": "url"}, ...]
    thumbnail TEXT,
    curated_images TEXT[],                      -- URLs ảnh đã chọn lọc (Editor chọn)

    -- Metrics
    rating DECIMAL(2, 1) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    reviews_per_rating JSONB,                  -- {"1": 10, "2": 5, "3": 30, ...}
    
    -- App Metrics
    view_count INTEGER DEFAULT 0,
    save_count INTEGER DEFAULT 0,
    share_count INTEGER DEFAULT 0,
    trending_score DECIMAL(8, 4) DEFAULT 0,

    -- Google Business Info
    business_status VARCHAR(50),               -- 'OPERATIONAL', 'CLOSED_TEMPORARILY'
    about_raw JSONB,                           -- Amenities từ Google
    owner_name VARCHAR(255),
    reservations JSONB,
    order_online JSONB,
    menu_url TEXT,

    -- AI Metadata
    ai_suggestions JSONB,                      -- AI gợi ý nguyên bản (để Editor so sánh)
    ai_tagged_at TIMESTAMPTZ,
    -- embedding VECTOR(1536),                 -- Phase sau: pgvector cho semantic search
    
    -- Workflow
    status place_status DEFAULT 'raw',
    editor_notes TEXT,                         -- Editor ghi chú
    edited_by VARCHAR(100),                    -- Ai đã edit
    published_at TIMESTAMPTZ,

    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_places_status ON places(status);
CREATE INDEX idx_places_category ON places(category);
CREATE INDEX idx_places_time_slots ON places USING GIN(time_slots);
CREATE INDEX idx_places_vibe_tags ON places USING GIN(vibe_tags);
CREATE INDEX idx_places_audience_tags ON places USING GIN(audience_tags);
CREATE INDEX idx_places_rating ON places(rating DESC);
CREATE INDEX idx_places_trending ON places(trending_score DESC);
CREATE INDEX idx_places_name_trgm ON places USING GIN(name_normalized gin_trgm_ops);
CREATE INDEX idx_places_location ON places(latitude, longitude);
CREATE INDEX idx_places_google_place ON places(google_place_id);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER places_updated_at
    BEFORE UPDATE ON places
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();
```

### Bảng `users` — Người dùng Mobile App

```sql
-- Migration 002_create_users.sql

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firebase_uid VARCHAR(255) UNIQUE,          -- Firebase Auth UID
    display_name VARCHAR(100),
    avatar_url TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    
    -- Metadata
    device_info JSONB,                         -- OS, version, device model
    last_active_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_firebase ON users(firebase_uid);
```

### Bảng `user_events` — Tracking hành vi

```sql
-- Migration 003_create_user_events.sql

CREATE TYPE event_type AS ENUM (
    'view',          -- Xem chi tiết place (weight: 1)
    'deep_view',     -- Xem > 10s (weight: 2)
    'save',          -- Lưu / bookmark (weight: 4)
    'unsave',        -- Bỏ lưu (weight: -3)
    'share',         -- Chia sẻ (weight: 3)
    'search',        -- Tìm kiếm keyword (weight: 2)
    'chat_ask',      -- Hỏi AI (weight: 3)
    'direction',     -- Mở chỉ đường (weight: 3)
    'call',          -- Gọi điện cho place (weight: 4)
    'skip'           -- Scroll qua nhanh (weight: -0.5)
);

CREATE TABLE user_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    event event_type NOT NULL,
    
    -- Context
    place_id UUID REFERENCES places(id) ON DELETE SET NULL,
    search_query TEXT,                         -- Nếu event = 'search'
    chat_message TEXT,                         -- Nếu event = 'chat_ask'
    metadata JSONB,                            -- Extra data (duration, source screen...)
    
    -- Time
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_events_user ON user_events(user_id, created_at DESC);
CREATE INDEX idx_events_place ON user_events(place_id);
CREATE INDEX idx_events_type ON user_events(event);
CREATE INDEX idx_events_created ON user_events(created_at DESC);
```

### Bảng `user_preferences` — Sở thích tổng hợp

```sql
-- Migration 004_create_user_preferences.sql

CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    
    -- Aggregated scores (0.0 - 1.0)
    category_scores JSONB DEFAULT '{}',        -- {"cafe": 0.8, "restaurant": 0.5}
    vibe_scores JSONB DEFAULT '{}',            -- {"chill": 0.9, "romantic": 0.3}
    audience_score JSONB DEFAULT '{}',         -- {"couple": 0.95}
    time_slot_scores JSONB DEFAULT '{}',       -- {"morning": 0.7, "sunset": 0.6}
    price_preference INTEGER,                  -- Preferred price range (1-4)
    
    -- Derived
    top_categories TEXT[],                     -- Top 3 categories
    top_vibes TEXT[],                          -- Top 3 vibes
    
    -- Meta
    event_count INTEGER DEFAULT 0,             -- Tổng events đã track
    last_calculated_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Bảng `reviews` — Reviews từ Google

```sql
-- Migration 005_create_reviews.sql

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    place_id UUID REFERENCES places(id) ON DELETE CASCADE,
    
    author_name VARCHAR(255),
    author_avatar TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    content TEXT,
    images TEXT[],
    reviewed_at VARCHAR(50),                   -- "2024-1-15" format từ Google
    
    source VARCHAR(20) DEFAULT 'google',       -- 'google' or 'app'
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reviews_place ON reviews(place_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
```

### Bảng `saved_places` — Bookmarks

```sql
-- Thêm vào migration 005

CREATE TABLE saved_places (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    place_id UUID REFERENCES places(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, place_id)
);
```

---

## 3. API Endpoints (Đầy Đủ)

### 3.1 Ingest APIs — Cho Go Crawler

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|--------|
| `POST` | `/api/ingest/places` | API Key | Push 1 place từ crawler |
| `POST` | `/api/ingest/places/batch` | API Key | Push nhiều places (array) |
| `GET` | `/api/ingest/stats` | API Key | Số lượng raw/tagged/published |

**`POST /api/ingest/places`**

```
Request Body: Crawler Entry JSON (y hệt struct Entry trong Go)
├── title (required)
├── category
├── categories[]
├── address
├── complete_address { borough, street, city, postal_code, state, country }
├── latitude (required)
├── longtitude (required)  ← Note: typo từ crawler
├── phone
├── web_site
├── open_hours { "Monday": ["7 AM–9 PM"], ... }
├── popular_times { "Monday": { "8": 30, ... }, ... }
├── review_count
├── review_rating
├── price_range
├── description
├── images [{ title, image }]
├── thumbnail
├── about [{ id, name, options: [{ name, enabled }] }]
├── place_id (used for dedup)
├── link
├── status
├── user_reviews [{ name, rating, description, when, images }]
└── emails[]

Response:
├── 201: { status: "created", id: "uuid", message: "Place ingested" }
├── 200: { status: "duplicate", id: "uuid", message: "Already exists" }
├── 400: { error: "Missing required fields" }
└── 401: { error: "Invalid API key" }

Side Effects:
└── Queue auto-tag job (BullMQ) → AI sẽ gợi ý tags trong background
```

---

### 3.2 Admin APIs — Cho Editor Dashboard

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|--------|
| `POST` | `/admin/login` | — | Đăng nhập (basic auth) |
| `GET` | `/admin/dashboard` | Basic Auth | Stats tổng quan |
| `GET` | `/admin/places` | Basic Auth | List places + filter + pagination |
| `GET` | `/admin/places/:id` | Basic Auth | Chi tiết 1 place (raw + AI suggestions) |
| `PUT` | `/admin/places/:id` | Basic Auth | Cập nhật thông tin (tags, description...) |
| `POST` | `/admin/places/:id/approve` | Basic Auth | Chuyển status → approved |
| `POST` | `/admin/places/:id/publish` | Basic Auth | Chuyển status → published |
| `POST` | `/admin/places/:id/reject` | Basic Auth | Chuyển status → rejected |
| `POST` | `/admin/places/:id/retag` | Basic Auth | Yêu cầu AI tag lại |
| `POST` | `/admin/places/bulk-publish` | Basic Auth | Publish nhiều places |
| `POST` | `/admin/places/bulk-reject` | Basic Auth | Reject nhiều places |
| `GET` | `/admin/places/export` | Basic Auth | Export published places (JSON) |

**`GET /admin/places`**

```
Query Params:
├── status: 'raw' | 'ai_tagged' | 'reviewing' | 'approved' | 'published' | 'rejected'
├── category: string
├── search: string (tìm theo tên)
├── sort: 'created_at' | 'rating' | 'name' | 'review_count'
├── order: 'asc' | 'desc'
├── page: number (default: 1)
└── limit: number (default: 20, max: 100)

Response:
{
    "data": [
        {
            "id": "uuid",
            "name": "Là Việt Coffee",
            "category_raw": "Coffee shop",
            "category": "cafe",
            "status": "ai_tagged",
            "rating": 4.6,
            "review_count": 4521,
            "thumbnail": "https://...",
            "ai_suggestions": { ... },
            "has_ai_tags": true,
            "created_at": "2026-04-08T..."
        },
        ...
    ],
    "pagination": {
        "page": 1,
        "limit": 20,
        "total": 350,
        "totalPages": 18
    },
    "stats": {
        "raw": 45,
        "ai_tagged": 120,
        "reviewing": 15,
        "approved": 40,
        "published": 230
    }
}
```

**`PUT /admin/places/:id`**

```
Request Body (partial update):
{
    "category": "cafe",
    "time_slots": ["morning", "afternoon", "sunset"],
    "vibe_tags": ["chill", "view", "checkin"],
    "audience_tags": ["couple", "friends"],
    "age_range": "18-35",
    "description_vi": "Là Việt Coffee - quán cafe rang xay nổi tiếng...",
    "tips": "Nên thử cà phê phin đặc biệt, giá 45k",
    "avg_price": 55000,
    "curated_images": ["url1", "url2", "url3"],
    "editor_notes": "Đã kiểm tra thực tế, info chính xác"
}

Response:
{
    "id": "uuid",
    "status": "reviewing",       // Auto chuyển sang reviewing khi edit
    "updated_at": "2026-04-08T..."
}
```

---

### 3.3 Public APIs — Cho Mobile App

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|--------|
| `GET` | `/api/places` | Optional | List published places + filter |
| `GET` | `/api/places/:id` | Optional | Chi tiết place |
| `GET` | `/api/discover` | Optional | ⭐ Time-aware feed (hero feature) |
| `GET` | `/api/discover/next` | Optional | Preview khung giờ tiếp theo |
| `GET` | `/api/trending` | Optional | Places đang hot |
| `GET` | `/api/search` | Optional | Tìm kiếm |
| `POST` | `/api/chat` | JWT | AI chat |
| `POST` | `/api/events` | JWT | Track user behavior |
| `GET` | `/api/preferences` | JWT | Lấy preference profile |
| `POST` | `/api/places/:id/save` | JWT | Bookmark place |
| `DELETE` | `/api/places/:id/save` | JWT | Remove bookmark |
| `GET` | `/api/saved` | JWT | Danh sách bookmarks |

**`GET /api/discover` — ⭐ Hero Endpoint**

```
Query Params:
├── lat: number (user's latitude, optional)
├── lng: number (user's longitude, optional)
├── time_slot: string (override, optional — mặc định dùng server time)
└── limit: number (default: 10)

Headers:
└── Authorization: Bearer <jwt> (optional, nếu có = personalized)

Logic:
1. Xác định time_slot từ current time (hoặc override)
2. Query places WHERE time_slots @> ARRAY[current_slot] AND status='published'
3. Nếu có JWT → apply personalization scores
4. ORDER BY (preference_match * 0.4 + trending_score * 0.3 + distance_score * 0.2 + random * 0.1)
5. Return top N places

Response:
{
    "time_slot": {
        "key": "sunset",
        "label": "🌅 Hoàng Hôn Đà Lạt",
        "subtitle": "Cafe view đồi thông đang chờ bạn",
        "gradient": ["#FF6B35", "#F7C59F"],  // Colors cho UI
        "time_range": "17:00 - 19:00"
    },
    "places": [
        {
            "id": "uuid",
            "name": "Cafe Mê Linh",
            "category": "cafe",
            "description_vi": "...",
            "vibe_tags": ["view", "chill"],
            "audience_tags": ["couple"],
            "rating": 4.5,
            "review_count": 320,
            "price_range": "$$",
            "distance_km": 2.3,           // Nếu có location
            "thumbnail": "https://...",
            "match_score": 0.85           // Nếu có JWT
        },
        ...
    ],
    "next_slot": {
        "key": "evening",
        "label": "🌙 Tối Nay",
        "preview_count": 15               // Số places cho slot tiếp
    }
}
```

**`POST /api/chat` — AI Chat**

```
Request Body:
{
    "message": "Quán nào cafe view đồi thông, vibe chill, giá tầm 50-80k?",
    "conversation_id": "uuid"           // Optional, để giữ context
}

Logic:
1. Regex/keyword check → nếu match pattern đơn giản → query DB ($0)
2. Không match → gọi DeepSeek parse intent → JSON params → query DB (~$0.0001)
3. Intent = complex → gọi DeepSeek full response kèm DB context (~$0.001)

Response:
{
    "type": "places",                    // "places" | "text" | "itinerary"
    "message": "Đây là 3 quán cafe view đồi thông tuyệt nhất! 🌲",
    "places": [ ... ],                   // Array PlaceCard data
    "suggestions": [                     // Quick reply chips
        "Quán nào gần nhất?",
        "Có chỗ nào giá rẻ hơn?",
        "Tối nay ăn gì?"
    ]
}
```

**`POST /api/events` — User Event Tracking**

```
Request Body:
{
    "event": "view",                     // event_type enum
    "place_id": "uuid",                  // optional
    "search_query": "cafe chill",        // optional
    "metadata": {                        // optional
        "duration_seconds": 15,
        "source_screen": "home",
        "time_slot": "sunset"
    }
}

Response: 204 No Content

Side Effects:
├── Insert into user_events
└── If event_count % 10 == 0 → Queue preference recalculation
```

---

### 3.4 Sync APIs — Local → Production

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|--------|
| `GET` | `/api/sync/export` | API Key | Export all published places |
| `POST` | `/api/sync/import` | API Key | Import places vào production |
| `GET` | `/api/sync/diff` | API Key | So sánh local vs production |

**Export Format:**

```json
{
    "version": "1.0",
    "exported_at": "2026-04-08T...",
    "total": 230,
    "places": [
        {
            "id": "uuid",
            "name": "...",
            // ... tất cả fields đã curated
        }
    ],
    "reviews": [
        // Reviews associated with exported places
    ]
}
```

---

## 4. Services Logic (Chi Tiết)

### 4.1 `ingest.service.js` — Xử lý data từ Crawler

```
Input: Raw Entry JSON từ Go Crawler

Pipeline:
├── 1. Validate required fields (title, latitude, longitude)
├── 2. Check duplicate bằng google_place_id
│   └── Nếu duplicate → return existing ID
├── 3. Generate slug từ name (slugify)
├── 4. Normalize name (remove diacritics cho search)
├── 5. Calculate distance_from_center (haversine)
│   └── DALAT_CENTER = { lat: 11.9404, lng: 108.4583 }
├── 6. Map fields: crawlerField → dbField
│   ├── longtitude → longitude (fix typo)
│   ├── web_site → website
│   ├── review_rating → rating
│   └── etc.
├── 7. Extract reviews → bảng reviews riêng
├── 8. Save to DB with status='raw'
└── 9. Queue AI auto-tag job
```

### 4.2 `autotag.service.js` — AI Auto-Tag

```
Input: place_id

Pipeline:
├── 1. Load place từ DB
├── 2. Build context string từ raw data
│   ├── name, category_raw, categories_raw
│   ├── description_raw
│   ├── about_raw (amenities)
│   ├── popular_times (peak hours analysis)
│   ├── price_range
│   ├── opening_hours
│   └── distance_from_center
├── 3. Call DeepSeek API
│   ├── Model: deepseek-chat
│   ├── System prompt: phân tích địa điểm Đà Lạt
│   ├── User prompt: context + yêu cầu output JSON
│   └── Output: { category, time_slots, vibe_tags, audience_tags, description_vi, tips }
├── 4. Parse JSON response
├── 5. Heuristic corrections
│   ├── Nếu opening_hours chỉ có sáng → ensure 'morning' in time_slots
│   ├── Nếu popular_times peak 17-19h → ensure 'sunset' in time_slots
│   ├── Nếu price = '$' → ensure avg_price estimate thấp
│   └── Nếu category_raw contains 'bar' → ensure 'evening'/'night' in time_slots
├── 6. Save suggestions vào DB
│   ├── ai_suggestions = full response
│   ├── Pre-fill category, time_slots, vibe_tags, etc.
│   └── status = 'ai_tagged'
└── 7. Log cost / tokens used
```

### 4.3 `chat.service.js` — AI Chat (3-Tier)

```
Input: user_message, user_id (optional)

Pipeline:
├── TIER 1: Regex/Keyword Detection ($0)
│   ├── Patterns:
│   │   ├── /(?:gần đây|gần|quanh đây)/i → intent: NEARBY
│   │   ├── /(?:cafe|quán cà phê)/i → intent: SEARCH, category: cafe
│   │   ├── /(?:ăn gì|nhà hàng|quán ăn)/i → intent: SEARCH, category: restaurant
│   │   ├── /(?:homestay|khách sạn)/i → intent: SEARCH, category: hotel
│   │   ├── /(?:chill|view|checkin)/i → extract vibes
│   │   ├── /(?:sáng|trưa|chiều|tối)/i → extract time_slot
│   │   ├── /(?:rẻ|tiết kiệm|dưới \d+k)/i → extract price
│   │   └── /(?:cặp đôi|gia đình|một mình)/i → extract audience
│   ├── Nếu match đủ intent → build SQL query → return results
│   └── Nếu không match → TIER 2
│
├── TIER 2: DeepSeek Intent Parse (~$0.0001)
│   ├── Prompt ngắn: "Parse câu sau thành JSON params"
│   ├── DeepSeek output: { intent, category, vibes[], audience, price, time_slot }
│   ├── Backend build SQL query từ params
│   ├── Query DB → format response
│   └── Nếu intent = "complex" → TIER 3
│
└── TIER 3: DeepSeek Full Response (~$0.001)
    ├── Cases: lên lịch trình, so sánh, tư vấn chuyên sâu
    ├── Load related places từ DB làm context
    ├── Send context + user message to DeepSeek
    └── Return AI-generated text + related place cards
```

### 4.4 `discovery.service.js` — Time-Aware Feed

```
Input: current_time, user_location (optional), user_preferences (optional)

Pipeline:
├── 1. Determine current time_slot
│   ├── 05:00 - 07:59 → sunrise  "🌄 Bình Minh Đà Lạt"
│   ├── 08:00 - 10:59 → morning  "☀️ Buổi Sáng Tươi Đẹp"
│   ├── 11:00 - 13:59 → noon     "🍜 Giờ Ăn Trưa"
│   ├── 14:00 - 16:59 → afternoon "🌿 Chiều Đà Lạt"
│   ├── 17:00 - 18:59 → sunset   "🌅 Hoàng Hôn"
│   ├── 19:00 - 21:59 → evening  "🌙 Đêm Đà Lạt"
│   └── 22:00 - 04:59 → night    "✨ Khuya Đà Lạt"
│
├── 2. Base query
│   └── SELECT * FROM places
│       WHERE status = 'published'
│       AND time_slots @> ARRAY[current_slot]
│
├── 3. Scoring formula
│   └── final_score = 
│       (preference_match * 0.4)      // User preference (0 nếu anonymous)
│       + (trending_score * 0.3)      // Trending
│       + (proximity_score * 0.2)     // Gần user (0 nếu no location)
│       + (RANDOM() * 0.1)           // Discovery factor
│
├── 4. Personalization (nếu có user)
│   ├── Load user_preferences
│   ├── preference_match = AVG(
│   │     category_scores[place.category],
│   │     vibe_overlap(user.vibes, place.vibes),
│   │     audience_overlap(user.audience, place.audience)
│   │   )
│   └── Demote places user đã view nhiều lần
│
├── 5. Proximity (nếu có location)
│   └── proximity_score = 1 - (distance / MAX_DISTANCE)
│
├── 6. ORDER BY final_score DESC LIMIT 10
│
└── 7. Return places + time_slot metadata
```

### 4.5 `preference.service.js` — User Preference Tracking

```
Event Weights:
├── view: 1
├── deep_view: 2
├── save: 4
├── unsave: -3
├── share: 3
├── search: 2
├── chat_ask: 3
├── direction: 3
├── call: 4
└── skip: -0.5

Time Decay:
├── Today: 1.0
├── 1 day ago: 0.95
├── 3 days ago: 0.85
├── 7 days ago: 0.7
├── 14 days ago: 0.5
├── 30 days ago: 0.3
└── > 30 days: 0.1

Calculation (chạy mỗi 10 events hoặc daily):
├── 1. Load user_events trong 30 ngày
├── 2. Cho mỗi event:
│   ├── weight = EVENT_WEIGHTS[event.type]
│   ├── decay = timeDecay(event.created_at)
│   ├── effective_weight = weight * decay
│   └── Cộng effective_weight vào scores tương ứng:
│       ├── category_scores[place.category] += effective_weight
│       ├── vibe_scores[each vibe_tag] += effective_weight
│       ├── audience_score[each audience_tag] += effective_weight
│       └── time_slot_scores[each time_slot] += effective_weight
├── 3. Normalize tất cả scores về [0, 1]
├── 4. Xác định top_categories, top_vibes
└── 5. Save vào user_preferences
```

---

## 5. Background Jobs

### 5.1 Auto-Tag Job

```
Trigger: Sau khi ingest place mới
Queue: 'auto-tag'
Concurrency: 3 (tránh rate limit DeepSeek)
Retry: 3 lần, backoff exponential

Flow:
1. Receive { placeId }
2. Call autotag.service.autoTag(placeId)
3. On success → update status to 'ai_tagged'
4. On failure → log error, retry later
```

### 5.2 Preference Recalculation Job

```
Trigger: Mỗi khi user đạt 10 events mới, hoặc daily cron
Queue: 'preference-calc'
Concurrency: 5

Flow:
1. Receive { userId }
2. Call preference.service.recalculate(userId)
3. Update user_preferences
```

### 5.3 Trending Score Job

```
Trigger: Daily cron (3:00 AM)
Queue: 'trending'

Flow:
1. For each published place:
   ├── views_7d = COUNT events WHERE type='view' AND last 7 days
   ├── saves_7d = COUNT events WHERE type='save' AND last 7 days
   └── trending_score = (views_7d * 1) + (saves_7d * 5) + (shares_7d * 3)
2. Normalize trending_scores
3. Update places SET trending_score = ...
```

---

## 6. Environment Variables

```env
# .env.example

# Server
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dalat_app
DATABASE_POOL_MAX=10

# Redis (for BullMQ)
REDIS_URL=redis://localhost:6379

# DeepSeek AI
DEEPSEEK_API_KEY=sk-xxxxxxx
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat

# Ingest API Key (cho Go Crawler)
INGEST_API_KEY=dalat-ingest-secret-key-2026

# Admin Dashboard Auth
ADMIN_USERNAME=editor
ADMIN_PASSWORD=dalat-editor-2026

# JWT (cho Mobile App - Phase sau)
JWT_SECRET=your-jwt-secret-key

# Đà Lạt center coordinates
DALAT_CENTER_LAT=11.9404
DALAT_CENTER_LNG=108.4583
```

---

## 7. Dependencies

```json
{
    "dependencies": {
        "fastify": "^5.x",
        "@fastify/cors": "^10.x",
        "@fastify/static": "^8.x",
        "@fastify/basic-auth": "^6.x",
        "pg": "^8.x",
        "dotenv": "^16.x",
        "openai": "^4.x",
        "bullmq": "^5.x",
        "ioredis": "^5.x",
        "uuid": "^10.x",
        "slugify": "^1.x"
    },
    "devDependencies": {
        "nodemon": "^3.x"
    }
}
```

> [!NOTE]
> Dùng package `openai` vì DeepSeek API compatible với OpenAI SDK format. Chỉ cần thay `baseURL`.

---

## 8. Thứ Tự Build

```
Phase Backend:
├── Step 1: Project setup + config + DB connection          ~30 min
├── Step 2: Database migrations (tạo tables)                ~20 min
├── Step 3: Ingest API (POST /api/ingest/places)            ~1 hour
├── Step 4: AI Auto-Tag service (DeepSeek integration)      ~1 hour
├── Step 5: Admin APIs (CRUD + status flow)                 ~2 hours
├── Step 6: Background jobs (BullMQ setup)                  ~30 min
├── Step 7: Discovery API (time-aware feed)                 ~1 hour
├── Step 8: Chat API (3-tier intent routing)                ~2 hours
├── Step 9: User events tracking + preferences              ~1 hour
├── Step 10: Sync API (export/import)                       ~30 min
└── Step 11: Test toàn bộ, fix bugs                         ~1 hour

Tổng: ~11 hours

Phase Dashboard (sau Backend):
├── React + Vite setup
├── Login page
├── Dashboard stats
├── Places list + filter
├── Place edit form
├── Approve/Reject/Publish flow
└── Map view

Phase Mobile (sau Dashboard):
├── Expo setup
├── Home screen (time-aware)
├── Place detail
├── AI chat
├── Search + Explore
└── Profile + preferences
```

---

## 9. Câu Hỏi Mở

> [!IMPORTANT]
> **1. Redis có sẵn local không?**
> BullMQ cần Redis. Nếu không muốn cài Redis, tôi có thể thay bằng:
> - **Option A**: Dùng in-memory queue (đơn giản nhưng mất jobs khi restart)
> - **Option B**: Dùng PostgreSQL-based queue (pg-boss) — không cần Redis
> - **Option C**: Cài Redis via Docker
> - Bạn thích hướng nào?

> [!IMPORTANT]
> **2. PostgreSQL đã cài local chưa?**
> Nếu chưa, dùng Docker cho nhanh:
> ```bash
> docker run -d --name dalat-db -p 5432:5432 -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=dalat_app postgres:16
> ```

> [!IMPORTANT]
> **3. DeepSeek API model nào?**
> - `deepseek-chat` (DeepSeek-V3) — General purpose, rẻ
> - `deepseek-reasoner` (DeepSeek-R1) — Reasoning mạnh hơn, đắt hơn
> - Đề xuất: `deepseek-chat` cho auto-tag + chat

> [!IMPORTANT]
> **4. Bạn muốn tôi build step nào trước?**
> Hay build toàn bộ backend luôn theo thứ tự ở Section 8?
