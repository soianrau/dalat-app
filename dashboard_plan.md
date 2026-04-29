# 🖥️ Editor Dashboard — Implementation Plan (Chi Tiết Nhất)

> **Mục đích**: Plan này đủ chi tiết để AI có thể code toàn bộ Dashboard mà không cần hỏi thêm.
> **Đọc trước**: Backend API đã sẵn sàng tại `server/` (xem `backend_plan.md` để biết endpoints).

---

## Quyết Định Kỹ Thuật

| Hạng mục | Quyết định | Lý do |
|----------|-----------|-------|
| Build tool | **Vite** | Nhanh, HMR tốt, zero-config |
| Framework | **React 19** | Latest stable |
| Routing | **React Router v7** | Standard |
| Styling | **Vanilla CSS** (CSS Modules) | Không cần Tailwind, đủ kiểm soát |
| State | **Context API** (Auth + Toast) | Đơn giản, không cần Redux |
| HTTP Client | **fetch** wrapper | Không cần axios |
| Map | **Leaflet + react-leaflet** | Free, OSM tiles |
| Icons | **Lucide React** | Lightweight, consistent |
| Charts | **Recharts** | Simple bar/pie charts cho stats |
| Notifications | Custom Toast component | Không cần lib |

---

## 1. Project Structure

```
dashboard/
├── index.html
├── vite.config.js
├── package.json
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── main.jsx                          # Entry point: render App
│   ├── App.jsx                           # Router setup + Auth Provider
│   │
│   ├── styles/
│   │   ├── variables.css                 # CSS variables (colors, spacing, fonts)
│   │   ├── global.css                    # Reset + global styles
│   │   ├── components.css                # Shared component styles
│   │   └── pages.css                     # Page-specific styles
│   │
│   ├── context/
│   │   ├── AuthContext.jsx               # Login state, token, logout
│   │   └── ToastContext.jsx              # Toast notifications
│   │
│   ├── hooks/
│   │   ├── useApi.js                     # GET/POST/PUT wrapper with auth
│   │   ├── useAuth.js                    # Shortcut to AuthContext
│   │   ├── usePlaces.js                  # Places list: fetch, filter, paginate
│   │   ├── usePlace.js                   # Single place: fetch, update, approve
│   │   ├── useDashboard.js               # Dashboard stats
│   │   ├── useDebounce.js                # Debounce search input
│   │   └── useToast.js                   # Shortcut to ToastContext
│   │
│   ├── services/
│   │   └── api.js                        # Base fetch wrapper + interceptors
│   │
│   ├── pages/
│   │   ├── LoginPage.jsx                 # Login form
│   │   ├── DashboardPage.jsx             # Stats overview
│   │   ├── PlacesPage.jsx                # Places list + filters
│   │   ├── PlaceEditPage.jsx             # Edit single place (main form)
│   │   └── MapPage.jsx                   # Map view tất cả places
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx             # Sidebar + Header + Content wrapper
│   │   │   ├── Sidebar.jsx               # Navigation menu
│   │   │   └── Header.jsx                # Top bar: breadcrumb, user menu
│   │   │
│   │   ├── common/
│   │   │   ├── Button.jsx                # Primary/Secondary/Danger/Ghost buttons
│   │   │   ├── Input.jsx                 # Text input with label + error
│   │   │   ├── Select.jsx                # Dropdown select
│   │   │   ├── Textarea.jsx              # Multiline text input
│   │   │   ├── Badge.jsx                 # Status/tag badges
│   │   │   ├── Modal.jsx                 # Modal dialog
│   │   │   ├── Toast.jsx                 # Toast notification
│   │   │   ├── Spinner.jsx               # Loading spinner
│   │   │   ├── EmptyState.jsx            # "No data" placeholder
│   │   │   ├── Pagination.jsx            # Page navigation
│   │   │   └── SearchInput.jsx           # Search with debounce + clear
│   │   │
│   │   ├── dashboard/
│   │   │   ├── StatsCards.jsx            # 7 status cards (raw, ai_tagged, ...)
│   │   │   ├── CategoryChart.jsx         # Bar chart: places per category
│   │   │   └── RecentPlaces.jsx          # Recent 5 places added
│   │   │
│   │   ├── places/
│   │   │   ├── PlaceTable.jsx            # Table hiển thị places list
│   │   │   ├── PlaceRow.jsx              # Single row trong table
│   │   │   ├── PlaceFilters.jsx          # Filter bar (status, category, sort)
│   │   │   ├── BulkActions.jsx           # Bulk publish/reject selected places
│   │   │   └── StatusBadge.jsx           # Color-coded status badge
│   │   │
│   │   ├── place-edit/
│   │   │   ├── RawDataPanel.jsx          # Left panel: raw data from Google
│   │   │   ├── EditForm.jsx              # Right panel: editable form
│   │   │   ├── TagSelector.jsx           # Multi-select tag chips (time_slots, vibes, audience)
│   │   │   ├── ImageGallery.jsx          # Scrollable image gallery + select
│   │   │   ├── AiSuggestionBadge.jsx     # "✨ AI suggested" label next to fields
│   │   │   ├── StatusActions.jsx         # Approve/Reject/Publish/Retag buttons
│   │   │   └── PlacePreview.jsx          # Preview card giống mobile app
│   │   │
│   │   └── map/
│   │       ├── PlaceMap.jsx              # Leaflet map wrapper
│   │       ├── PlaceMarker.jsx           # Custom marker (color by status)
│   │       └── MapFilters.jsx            # Filter markers by status/category
│   │
│   └── utils/
│       ├── constants.js                  # Categories, vibes, audiences, time_slots
│       ├── formatters.js                 # Date, number, price formatters
│       └── validators.js                 # Form validation helpers
```

---

## 2. Design System (CSS Variables)

```css
/* styles/variables.css */

:root {
  /* ── Colors ── */
  --bg-primary: #0f1117;           /* Main background */
  --bg-secondary: #1a1d27;         /* Cards, sidebar */
  --bg-tertiary: #242832;          /* Input fields, hover */
  --bg-elevated: #2a2e3a;          /* Dropdowns, modals */

  --text-primary: #e8eaed;         /* Main text */
  --text-secondary: #9aa0a6;       /* Muted text */
  --text-tertiary: #5f6368;        /* Disabled text */

  --accent-primary: #7c5cfc;       /* Purple - primary actions */
  --accent-primary-hover: #6a4ce0;
  --accent-success: #34d399;       /* Green - published, approve */
  --accent-warning: #fbbf24;       /* Yellow - reviewing, ai_tagged */
  --accent-danger: #f87171;        /* Red - reject, error */
  --accent-info: #60a5fa;          /* Blue - info, raw */

  --border-default: #2d3140;       /* Default borders */
  --border-focus: #7c5cfc;         /* Focus state */

  /* ── Status Colors ── */
  --status-raw: #60a5fa;           /* Blue */
  --status-ai-tagged: #a78bfa;     /* Purple */
  --status-reviewing: #fbbf24;     /* Yellow */
  --status-approved: #34d399;      /* Green */
  --status-published: #10b981;     /* Emerald */
  --status-rejected: #f87171;      /* Red */
  --status-archived: #6b7280;      /* Gray */

  /* ── Typography ── */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;

  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */

  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  /* ── Spacing ── */
  --space-1: 0.25rem;     /* 4px */
  --space-2: 0.5rem;      /* 8px */
  --space-3: 0.75rem;     /* 12px */
  --space-4: 1rem;        /* 16px */
  --space-5: 1.25rem;     /* 20px */
  --space-6: 1.5rem;      /* 24px */
  --space-8: 2rem;        /* 32px */
  --space-10: 2.5rem;     /* 40px */
  --space-12: 3rem;       /* 48px */

  /* ── Border Radius ── */
  --radius-sm: 0.375rem;  /* 6px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-full: 9999px;

  /* ── Shadows ── */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.3);
  --shadow-lg: 0 10px 15px rgba(0,0,0,0.4);

  /* ── Transitions ── */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;

  /* ── Layout ── */
  --sidebar-width: 260px;
  --sidebar-collapsed: 72px;
  --header-height: 64px;
}
```

---

## 3. Pages — Chi Tiết Từng Trang

### 3.1 Login Page

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│                                                          │
│              ┌─────────────────────────┐                 │
│              │     🌲 DaLat Editor     │                 │
│              │                         │                 │
│              │  Username               │                 │
│              │  ┌───────────────────┐   │                 │
│              │  │ editor            │   │                 │
│              │  └───────────────────┘   │                 │
│              │                         │                 │
│              │  Password               │                 │
│              │  ┌───────────────────┐   │                 │
│              │  │ ••••••••          │   │                 │
│              │  └───────────────────┘   │                 │
│              │                         │                 │
│              │  ┌───────────────────┐   │                 │
│              │  │     Đăng Nhập     │   │                 │
│              │  └───────────────────┘   │                 │
│              │                         │                 │
│              └─────────────────────────┘                 │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

**Logic:**
- POST `/admin/login` với `{ username, password }`
- Response: `{ success: true, token: "base64..." }`
- Lưu token vào `localStorage('dalat_admin_token')`
- Set vào AuthContext → redirect `/dashboard`
- Nếu đã login → redirect `/dashboard` luôn

**Components dùng:** `Input`, `Button`, `Toast`

---

### 3.2 Dashboard Page

```
┌─────┬──────────────────────────────────────────────────────┐
│     │  📊 Dashboard                              editor ▼  │
│  S  ├──────────────────────────────────────────────────────┤
│  I  │                                                      │
│  D  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │
│  E  │  │ Raw    │ │AI Tag  │ │Review  │ │Publish │        │
│  B  │  │  45    │ │ 120    │ │  15    │ │  230   │        │
│  A  │  │  🔵    │ │  🟣    │ │  🟡    │ │  🟢    │        │
│  R  │  └────────┘ └────────┘ └────────┘ └────────┘        │
│     │                                                      │
│     │  ┌────────────────────────────────────────────────┐  │
│     │  │  📊 Places theo Category (Bar Chart)          │  │
│     │  │  cafe ████████████████████  85                  │  │
│     │  │  restaurant █████████████  52                   │  │
│     │  │  attraction ████████  33                        │  │
│     │  │  hotel ██████  24                               │  │
│     │  │  bar ███  12                                    │  │
│     │  └────────────────────────────────────────────────┘  │
│     │                                                      │
│     │  ┌────────────────────────────────────────────────┐  │
│     │  │  🕐 Mới thêm gần đây                          │  │
│     │  │  ┌──────────────────────────────────────────┐  │  │
│     │  │  │ Là Việt Coffee │ cafe │ ai_tagged │ 4.6 │  │  │
│     │  │  │ Cafe Mê Linh   │ cafe │ raw       │ 4.4 │  │  │
│     │  │  │ Quán Bún Bò    │ rest │ published │ 4.3 │  │  │
│     │  │  └──────────────────────────────────────────┘  │  │
│     │  └────────────────────────────────────────────────┘  │
│     │                                                      │
└─────┴──────────────────────────────────────────────────────┘
```

**API calls:**
- GET `/admin/dashboard` → stats cards
- GET `/admin/places?sort=created_at&order=desc&limit=5` → recent places

**Components dùng:** `StatsCards`, `CategoryChart`, `RecentPlaces`

---

### 3.3 Places List Page

```
┌─────┬──────────────────────────────────────────────────────────────────┐
│     │  📋 Quản Lý Địa Điểm                                          │
│  S  ├──────────────────────────────────────────────────────────────────┤
│  I  │                                                                  │
│  D  │  ┌─────────────────┐ ┌─────────┐ ┌──────────┐ ┌──────────┐     │
│  E  │  │ 🔍 Tìm kiếm... │ │Status ▼ │ │Category ▼│ │ Sort ▼   │     │
│  B  │  └─────────────────┘ └─────────┘ └──────────┘ └──────────┘     │
│  A  │                                                                  │
│  R  │  ☐ Selected: 3          [Bulk Publish] [Bulk Reject]            │
│     │                                                                  │
│     │  ┌──────────────────────────────────────────────────────────┐    │
│     │  │ ☐ │🖼│ Tên            │ Category │ Status    │ Rating │ ⋯ │  │
│     │  ├───┼──┼────────────────┼──────────┼───────────┼────────┼───┤  │
│     │  │ ☑ │🖼│ Là Việt Coffee │ cafe     │ 🟣ai_tag │  4.6   │ ✏️│  │
│     │  │ ☑ │🖼│ Cafe Mê Linh  │ cafe     │ 🔵raw    │  4.4   │ ✏️│  │
│     │  │ ☐ │🖼│ Quán Bún Bò   │ restaur  │ 🟢publi  │  4.3   │ ✏️│  │
│     │  │ ☑ │🖼│ The Married   │ cafe     │ 🟣ai_tag │  4.5   │ ✏️│  │
│     │  │ ☐ │🖼│ Tiệm Nướng   │ restaur  │ 🟡review │  4.2   │ ✏️│  │
│     │  └──────────────────────────────────────────────────────────┘    │
│     │                                                                  │
│     │  ◀ 1 2 3 4 5 ... 18 ▶         Showing 1-20 of 350              │
│     │                                                                  │
└─────┴──────────────────────────────────────────────────────────────────┘
```

**API calls:**
- GET `/admin/places?status=ai_tagged&category=cafe&search=viet&sort=rating&order=desc&page=1&limit=20`
- POST `/admin/places/bulk-publish` với `{ ids: [...] }`
- POST `/admin/places/bulk-reject` với `{ ids: [...] }`

**State:**
```javascript
{
  places: [],
  pagination: { page, limit, total, totalPages },
  stats: { raw, ai_tagged, reviewing, approved, published, rejected },
  filters: { status, category, search, sort, order },
  selectedIds: Set(),
  loading: boolean
}
```

**Behavior:**
- Click row → navigate to `/places/:id`
- Click ✏️ → navigate to `/places/:id`
- Status filter pills: click "ai_tagged (120)" → filter
- Search debounce 300ms
- Checkbox select → enable bulk actions
- Sort by column header click

---

### 3.4 Place Edit Page (⭐ Trang phức tạp nhất)

```
┌─────┬──────────────────────────────────────────────────────────────────────┐
│     │  ← Quay lại    ✏️ Là Việt Coffee                Status: 🟣 ai_tag  │
│  S  ├──────────────────────────────┬───────────────────────────────────────┤
│  I  │                              │                                       │
│  D  │  📷 Ảnh từ Google Maps      │   Category                            │
│  E  │  ┌────┐ ┌────┐ ┌────┐      │   ┌────────────────┐ ✨ AI: cafe      │
│  B  │  │img1│ │img2│ │img3│      │   │ cafe         ▼ │                   │
│  A  │  └────┘ └────┘ └────┘      │   └────────────────┘                   │
│  R  │  [☑ Chọn] [☑ Chọn] [☐]    │                                       │
│     │                              │   Khung Giờ Phù Hợp                   │
│     │  ─── Dữ Liệu Gốc ───      │   [☑ morning] [☐ sunrise]              │
│     │                              │   [☐ noon]    [☑ afternoon]           │
│     │  Google Category:            │   [☑ sunset]  [☐ evening]             │
│     │  "Coffee shop"               │   [☐ night]                           │
│     │                              │   └── ✨ AI suggested                 │
│     │  Mô tả (Google):            │                                       │
│     │  "Specialty coffee..."       │   Vibe Tags                           │
│     │                              │   [☑ chill] [☑ view] [☑ modern]      │
│     │  Giờ mở cửa:                │   [☐ romantic] [☐ cozy] [☑ checkin]   │
│     │  Mon-Sun: 7AM-9PM           │   └── ✨ AI suggested                 │
│     │                              │                                       │
│     │  Popular Times:              │   Đối Tượng                           │
│     │  Mon: peak 9h (65%)          │   [☑ couple] [☑ friends] [☑ solo]    │
│     │  Sat: peak 10h (80%)         │   [☐ family] [☐ group]              │
│     │                              │                                       │
│     │  ⭐ 4.6 (4,521 reviews)     │   Độ Tuổi: [18-35 ▼]                 │
│     │  💰 $$                       │                                       │
│     │                              │   Giá Trung Bình (VNĐ)               │
│     │  Tiện ích:                   │   ┌────────────────┐                   │
│     │  ✅ Dine-in                  │   │ 55000           │                   │
│     │  ✅ Takeout                  │   └────────────────┘                   │
│     │  ✅ Cozy                     │                                       │
│     │                              │   Mô Tả Tiếng Việt                    │
│     │  📍 200 Nguyễn Công Trứ     │   ┌────────────────────────────────┐   │
│     │  📞 0263 3822 339            │   │ Là Việt Coffee - quán cafe    │   │
│     │  🌐 laviet.coffee            │   │ rang xay nổi tiếng với không  │   │
│     │                              │   │ gian mở thoáng đãng...       │   │
│     │                              │   └────────────────────────────────┘   │
│     │                              │   └── ✨ AI generated (editable)      │
│     │                              │                                       │
│     │                              │   Tips Cho Du Khách                    │
│     │                              │   ┌────────────────────────────────┐   │
│     │                              │   │ Nên đến sớm buổi sáng để    │   │
│     │                              │   │ có chỗ ngồi đẹp nhất.       │   │
│     │                              │   └────────────────────────────────┘   │
│     │                              │                                       │
│     │                              │   Ghi Chú Editor                      │
│     │                              │   ┌────────────────────────────────┐   │
│     │                              │   │ Đã kiểm tra thực tế 5/4     │   │
│     │                              │   └────────────────────────────────┘   │
│     │                              │                                       │
│     ├──────────────────────────────┴───────────────────────────────────────┤
│     │                                                                      │
│     │  ┌──────────────┐                                                    │
│     │  │  📱 Preview  │  (Toggle show/hide)                                │
│     │  ├──────────────┤                                                    │
│     │  │  ┌────────┐  │                                                    │
│     │  │  │  img1  │  │                                                    │
│     │  │  └────────┘  │                                                    │
│     │  │  Là Việt     │                                                    │
│     │  │  ⭐4.6 $$    │                                                    │
│     │  │  #chill #view│                                                    │
│     │  └──────────────┘                                                    │
│     │                                                                      │
│     │  [🔴 Reject]  [💾 Save Draft]  [🔄 AI Retag]  [✅ Approve & Publish]│
│     │                                                                      │
└─────┴──────────────────────────────────────────────────────────────────────┘
```

**API calls:**
- GET `/admin/places/:id` → Load place data
- PUT `/admin/places/:id` → Save changes (partial update)
- POST `/admin/places/:id/approve` → Approve
- POST `/admin/places/:id/publish` → Publish
- POST `/admin/places/:id/reject` → Reject
- POST `/admin/places/:id/retag` → Request AI re-tag

**Component breakdown:**

| Component | Data | Behavior |
|-----------|------|----------|
| `RawDataPanel` | `images`, `category_raw`, `description_raw`, `opening_hours`, `popular_times`, `rating`, `price_range`, `about_raw`, `address`, `phone`, `website` | Read-only, hiển thị data gốc từ Google |
| `EditForm` | Tất cả editable fields | Controlled inputs, onChange update state |
| `TagSelector` | Array of options + selected values | Click to toggle on/off, show ✨ badge nếu AI suggested |
| `ImageGallery` | `images[]` (from Google) | Scrollable horizontal, checkbox chọn cho `curated_images` |
| `AiSuggestionBadge` | `ai_suggestions[field]` vs current value | Show "✨ AI" nếu value = AI suggestion, "✏️ Edited" nếu khác |
| `StatusActions` | `status` | Render buttons phù hợp với current status |
| `PlacePreview` | Compiled data | Render mobile card preview realtime |

**Status → Available Actions:**

| Current Status | Available Actions |
|---------------|-------------------|
| `raw` | Save Draft, AI Retag |
| `ai_tagged` | Save Draft, Approve, Reject, AI Retag |
| `reviewing` | Save Draft, Approve, Reject, AI Retag |
| `approved` | Publish, Reject |
| `published` | Unpublish (→ approved) |
| `rejected` | Restore (→ raw), AI Retag |

**Form fields (right panel):**

```javascript
const editableFields = {
  category: { type: 'select', options: CATEGORIES, aiField: 'category' },
  time_slots: { type: 'tag-multi', options: TIME_SLOTS, aiField: 'time_slots' },
  vibe_tags: { type: 'tag-multi', options: VIBE_TAGS, aiField: 'vibe_tags' },
  audience_tags: { type: 'tag-multi', options: AUDIENCE_TAGS, aiField: 'audience_tags' },
  age_range: { type: 'select', options: AGE_RANGES, aiField: 'age_range' },
  avg_price: { type: 'number', suffix: 'VNĐ', aiField: 'avg_price' },
  description_vi: { type: 'textarea', rows: 4, aiField: 'description_vi' },
  tips: { type: 'textarea', rows: 3, aiField: 'tips' },
  curated_images: { type: 'image-picker' },
  editor_notes: { type: 'textarea', rows: 2 }
};
```

---

### 3.5 Map Page

```
┌─────┬──────────────────────────────────────────────────────────────┐
│     │  🗺️ Bản Đồ Địa Điểm                                       │
│  S  ├──────────────────────────────────────────────────────────────┤
│  I  │  ┌─────────┐ ┌──────────┐                                   │
│  D  │  │Status ▼ │ │Category ▼│                  Total: 350       │
│  E  │  └─────────┘ └──────────┘                                   │
│  B  │  ┌──────────────────────────────────────────────────────┐    │
│  A  │  │                                                      │    │
│  R  │  │                    🗺️ MAP                            │    │
│     │  │                                                      │    │
│     │  │        🔵            🟣                              │    │
│     │  │              🟢              🟣                      │    │
│     │  │     🟢                                               │    │
│     │  │                 🟡       🟢                          │    │
│     │  │                                                      │    │
│     │  │  Marker colors:                                      │    │
│     │  │  🔵 raw  🟣 ai_tagged  🟡 reviewing  🟢 published  │    │
│     │  │                                                      │    │
│     │  └──────────────────────────────────────────────────────┘    │
│     │                                                              │
│     │  Click marker → popup:                                       │
│     │  ┌─────────────────────────┐                                 │
│     │  │ Là Việt Coffee         │                                 │
│     │  │ ⭐ 4.6 | cafe | 🟣    │                                 │
│     │  │ [Mở chi tiết →]        │                                 │
│     │  └─────────────────────────┘                                 │
│     │                                                              │
└─────┴──────────────────────────────────────────────────────────────┘
```

**API calls:**
- GET `/admin/places?limit=100&status=<filter>` → Load all places with coordinates

**Map config:**
- Center: `[11.9404, 108.4583]` (Đà Lạt center)
- Default zoom: `13`
- Tile: OpenStreetMap
- Marker: colored circle by status

---

## 4. Components Chi Tiết

### 4.1 `TagSelector` — Component quan trọng nhất

```jsx
// Props
{
  label: "Khung Giờ Phù Hợp",
  options: [
    { key: 'sunrise', label: '🌄 Bình Minh' },
    { key: 'morning', label: '☀️ Sáng' },
    { key: 'noon', label: '🍜 Trưa' },
    { key: 'afternoon', label: '🌿 Chiều' },
    { key: 'sunset', label: '🌅 Hoàng Hôn' },
    { key: 'evening', label: '🌙 Tối' },
    { key: 'night', label: '✨ Khuya' }
  ],
  value: ['morning', 'afternoon', 'sunset'],     // Currently selected
  aiSuggested: ['morning', 'sunset'],             // AI đã gợi ý
  onChange: (newValue) => void
}

// Render
<div class="tag-selector">
  <label>Khung Giờ Phù Hợp</label>
  <div class="tag-chips">
    {options.map(opt => (
      <button
        class={`tag-chip ${selected ? 'active' : ''} ${aiSuggested ? 'ai' : ''}`}
        onClick={toggle}
      >
        {opt.label}
        {aiSuggested && <span class="ai-badge">✨</span>}
      </button>
    ))}
  </div>
</div>

// CSS
.tag-chip {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-default);
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition-fast);
}
.tag-chip.active {
  background: var(--accent-primary);
  color: white;
  border-color: var(--accent-primary);
}
.tag-chip .ai-badge {
  margin-left: 4px;
  font-size: var(--text-xs);
}
```

### 4.2 `StatusBadge`

```jsx
// Map status → color + label
const STATUS_MAP = {
  raw: { color: 'var(--status-raw)', label: 'Raw', icon: '📥' },
  ai_tagged: { color: 'var(--status-ai-tagged)', label: 'AI Tagged', icon: '🤖' },
  reviewing: { color: 'var(--status-reviewing)', label: 'Reviewing', icon: '✏️' },
  approved: { color: 'var(--status-approved)', label: 'Approved', icon: '✅' },
  published: { color: 'var(--status-published)', label: 'Published', icon: '🌐' },
  rejected: { color: 'var(--status-rejected)', label: 'Rejected', icon: '❌' },
  archived: { color: 'var(--status-archived)', label: 'Archived', icon: '📦' }
};
```

### 4.3 `Sidebar`

```jsx
// Menu items
const MENU = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/places', label: 'Địa Điểm', icon: MapPin, badge: stats.ai_tagged },
  { path: '/map', label: 'Bản Đồ', icon: Map },
];

// Bottom section
{ label: 'Đăng Xuất', icon: LogOut, action: logout }
```

---

## 5. Hooks Chi Tiết

### 5.1 `useApi.js`

```javascript
// Base API wrapper
export function useApi() {
  const { token, logout } = useAuth();

  async function request(method, path, body = null) {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${token}`
    };

    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null
    });

    if (response.status === 401) {
      logout();
      throw new Error('Session expired');
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || 'Request failed');
    }

    if (response.status === 204) return null;
    return response.json();
  }

  return {
    get: (path) => request('GET', path),
    post: (path, body) => request('POST', path, body),
    put: (path, body) => request('PUT', path, body),
    del: (path) => request('DELETE', path)
  };
}
```

### 5.2 `usePlaces.js`

```javascript
export function usePlaces() {
  const [state, setState] = useState({
    places: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    stats: {},
    loading: true,
    error: null
  });

  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: '',
    sort: 'created_at',
    order: 'desc'
  });

  const [selectedIds, setSelectedIds] = useState(new Set());

  // Fetch places when filters change
  useEffect(() => { fetchPlaces(); }, [filters, state.pagination.page]);

  async function fetchPlaces() { ... }
  function setPage(page) { ... }
  function toggleSelect(id) { ... }
  function selectAll() { ... }
  function clearSelection() { ... }
  async function bulkPublish() { ... }
  async function bulkReject() { ... }

  return { ...state, filters, setFilters, selectedIds, ... };
}
```

### 5.3 `usePlace.js`

```javascript
export function usePlace(placeId) {
  const [place, setPlace] = useState(null);
  const [form, setForm] = useState({});    // Editable fields
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchPlace(placeId); }, [placeId]);

  function updateField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setDirty(true);
  }

  async function save() { ... }           // PUT /admin/places/:id
  async function approve() { ... }        // POST /admin/places/:id/approve
  async function publish() { ... }        // POST /admin/places/:id/publish
  async function reject() { ... }         // POST /admin/places/:id/reject
  async function retag() { ... }          // POST /admin/places/:id/retag

  function isAiSuggested(field) {
    return place?.ai_suggestions?.[field] != null
      && JSON.stringify(form[field]) === JSON.stringify(place.ai_suggestions[field]);
  }

  return { place, form, dirty, saving, loading, updateField, save, approve, publish, reject, retag, isAiSuggested };
}
```

---

## 6. Constants

```javascript
// utils/constants.js

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const CATEGORIES = [
  { value: 'cafe', label: '☕ Cafe' },
  { value: 'restaurant', label: '🍜 Nhà Hàng' },
  { value: 'attraction', label: '🏔️ Điểm Tham Quan' },
  { value: 'hotel', label: '🏨 Khách Sạn/Homestay' },
  { value: 'bar', label: '🍺 Bar/Pub' },
  { value: 'bakery', label: '🧁 Tiệm Bánh' },
  { value: 'market', label: '🛍️ Chợ/Market' },
  { value: 'nature', label: '🌲 Thiên Nhiên' },
  { value: 'temple', label: '🏛️ Chùa/Đền' },
  { value: 'other', label: '📍 Khác' }
];

export const TIME_SLOTS = [
  { value: 'sunrise', label: '🌄 Bình Minh' },
  { value: 'morning', label: '☀️ Buổi Sáng' },
  { value: 'noon', label: '🍜 Buổi Trưa' },
  { value: 'afternoon', label: '🌿 Buổi Chiều' },
  { value: 'sunset', label: '🌅 Hoàng Hôn' },
  { value: 'evening', label: '🌙 Buổi Tối' },
  { value: 'night', label: '✨ Khuya' }
];

export const VIBE_TAGS = [
  { value: 'chill', label: '😌 Chill' },
  { value: 'romantic', label: '💕 Lãng Mạn' },
  { value: 'adventure', label: '🏔️ Phiêu Lưu' },
  { value: 'view', label: '🌄 View Đẹp' },
  { value: 'checkin', label: '📸 Check-in' },
  { value: 'cozy', label: '☕ Ấm Cúng' },
  { value: 'modern', label: '✨ Hiện Đại' },
  { value: 'vintage', label: '🎭 Vintage' },
  { value: 'local', label: '🏘️ Địa Phương' }
];

export const AUDIENCE_TAGS = [
  { value: 'couple', label: '💑 Cặp Đôi' },
  { value: 'family', label: '👨‍👩‍👧 Gia Đình' },
  { value: 'solo', label: '🧑 Một Mình' },
  { value: 'friends', label: '👯 Bạn Bè' },
  { value: 'group', label: '👥 Nhóm Lớn' }
];

export const AGE_RANGES = [
  { value: '18-25', label: '18-25 tuổi' },
  { value: '25-35', label: '25-35 tuổi' },
  { value: '35-50', label: '35-50 tuổi' },
  { value: 'all', label: 'Tất cả' }
];

export const PLACE_STATUSES = [
  { value: '', label: 'Tất Cả' },
  { value: 'raw', label: '📥 Raw' },
  { value: 'ai_tagged', label: '🤖 AI Tagged' },
  { value: 'reviewing', label: '✏️ Reviewing' },
  { value: 'approved', label: '✅ Approved' },
  { value: 'published', label: '🌐 Published' },
  { value: 'rejected', label: '❌ Rejected' }
];
```

---

## 7. Routing

```jsx
// App.jsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/places" element={<PlacesPage />} />
        <Route path="/places/:id" element={<PlaceEditPage />} />
        <Route path="/map" element={<MapPage />} />
      </Route>
    </Route>
  </Routes>
</BrowserRouter>

// ProtectedRoute: nếu chưa login → redirect /login
```

---

## 8. API ↔ Page Mapping

| Page | API Endpoints Used |
|------|--------------------|
| LoginPage | POST `/admin/login` |
| DashboardPage | GET `/admin/dashboard`, GET `/admin/places?limit=5&sort=created_at` |
| PlacesPage | GET `/admin/places`, POST `/admin/places/bulk-publish`, POST `/admin/places/bulk-reject` |
| PlaceEditPage | GET `/admin/places/:id`, PUT `/admin/places/:id`, POST `/:id/approve`, `/:id/publish`, `/:id/reject`, `/:id/retag` |
| MapPage | GET `/admin/places?limit=500` |

---

## 9. Build Order

```
Step 1: Project setup (Vite + React + dependencies)               ~15 min
├── npx create-vite dashboard --template react
├── Install: react-router-dom, recharts, leaflet, react-leaflet, lucide-react
├── Setup vite.config.js (proxy to backend)
├── Create folder structure
└── Setup CSS variables + global styles

Step 2: Auth (Context + Login page)                               ~30 min
├── AuthContext (token management, localStorage)
├── LoginPage (form, validation, API call)
├── ProtectedRoute component
└── Test login/logout flow

Step 3: Layout (Sidebar + Header + AppLayout)                     ~30 min
├── Sidebar with navigation
├── Header with breadcrumb + user menu
├── AppLayout wrapping pages
└── Responsive layout CSS

Step 4: Common components                                          ~45 min
├── Button, Input, Select, Textarea
├── Badge, StatusBadge, Modal
├── Toast + ToastContext
├── Spinner, EmptyState, Pagination
└── SearchInput with debounce

Step 5: Dashboard page                                             ~45 min
├── StatsCards (7 status cards)
├── CategoryChart (bar chart with Recharts)
├── RecentPlaces (table preview)
└── API integration

Step 6: Places List page                                           ~1 hour
├── PlaceFilters (status tabs + category + sort + search)
├── PlaceTable + PlaceRow
├── BulkActions (multi-select)
├── Pagination
└── API integration + URL state sync

Step 7: Place Edit page (⭐ heaviest)                               ~2 hours
├── RawDataPanel (read-only Google data)
├── EditForm (all editable fields)
├── TagSelector component
├── ImageGallery with selection
├── AiSuggestionBadge
├── StatusActions (approve/reject/publish/retag)
├── PlacePreview (mobile card)
├── Save/dirty detection
└── API integration + error handling

Step 8: Map page                                                    ~45 min
├── PlaceMap (Leaflet setup)
├── PlaceMarker (custom colored markers)
├── MapFilters (status + category)
├── Marker popup → link to edit page
└── Marker clustering (nếu nhiều places)

Total: ~7 hours
```

---

## 10. Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.5.0",
    "recharts": "^2.15.0",
    "leaflet": "^1.9.4",
    "react-leaflet": "^5.0.0",
    "lucide-react": "^0.474.0"
  }
}
```

---

## 11. Environment

```env
# dashboard/.env
VITE_API_URL=http://localhost:3000
```

---

## 12. Responsive Breakpoints

```css
/* Mobile first approach, nhưng dashboard chủ yếu dùng desktop */
@media (max-width: 1200px) {
  /* Sidebar collapsed */
  --sidebar-width: var(--sidebar-collapsed);
}
@media (max-width: 768px) {
  /* Sidebar hidden, hamburger menu */
  /* Place edit: stack panels vertically */
}
```

---

## 13. Ghi Chú Cho AI Code

> [!IMPORTANT]
> **Quy tắc code:**
> 1. Dùng **ESM imports** (không CommonJS)
> 2. Dùng **CSS Modules** hoặc scoped class names - KHÔNG dùng Tailwind
> 3. Mọi text hiển thị dùng **tiếng Việt có dấu**
> 4. **Dark theme** là default và duy nhất (không cần light mode)
> 5. Animations: CSS transitions cho hover, active states. Không cần lib animation.
> 6. **Font**: Import Inter từ Google Fonts
> 7. Tất cả API calls qua `useApi` hook, KHÔNG gọi fetch trực tiếp
> 8. Error handling: mọi API call đều try/catch + show toast
> 9. Loading states: show Spinner cho mọi async operation
> 10. Backend chạy ở `http://localhost:3000`, Vite proxy hoặc CORS đã enable

> [!IMPORTANT]
> **QUAN TRỌNG — Aesthetic:**
> - Dashboard phải trông **premium**, không generic
> - Dùng subtle glassmorphism cho cards (backdrop-filter)
> - Smooth hover effects trên buttons, table rows
> - Gradient backgrounds cho stat cards
> - Icons từ Lucide cho mọi menu item, button
> - Status badges có border glow effect
> - Giống aesthetic của Vercel Dashboard / Linear App
