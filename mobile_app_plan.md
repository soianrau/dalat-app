# 📱 Mobile App — Implementation Plan (Chi Tiết Nhất)

> **Mục đích**: Plan này đủ chi tiết để AI code toàn bộ Mobile App mà không cần hỏi thêm.
> **Đọc trước**: Backend API đã sẵn sàng tại `server/` — xem `backend_plan.md` để biết endpoints.

---

## Quyết Định Kỹ Thuật

| Hạng mục | Quyết định | Lý do |
|----------|-----------|-------|
| Framework | **Expo SDK 55** (managed, New Architecture only) | EAS build, OTA updates, dễ deploy |
| Language | **TypeScript** | Type safety, IDE support |
| Routing | **Expo Router v7** (`expo-router@^55.0.0`, file-based) | Convention over config, liquid glass tabs |
| State | **Zustand 5** | Lightweight, simple, no boilerplate |
| HTTP | **fetch** wrapper + typed | Không cần axios |
| Maps | **react-native-maps 1.27** | Native performance |
| Location | **expo-location ^55.0.0** | Permission handling |
| Animation | **react-native-reanimated 4.3** + **react-native-worklets** | 60fps, gesture-driven, New Architecture (Fabric) |
| Gesture | **react-native-gesture-handler 2.31** | Swipe, pan, pinch |
| Image | **expo-image ^55.0.0** | Fast loading, caching, blur hash |
| Storage | **expo-secure-store ^55.0.0** | Token storage |
| Font | **Inter** (via @expo-google-fonts/inter) | Consistent with dashboard |
| Icons | **@expo/vector-icons ^14** | Built-in Expo |

---

## 1. Project Structure

```
mobile/
├── app/                                # Expo Router pages
│   ├── _layout.tsx                     # Root layout (providers, fonts, splash)
│   ├── (auth)/
│   │   ├── _layout.tsx                 # Auth layout (no tabs)
│   │   ├── welcome.tsx                 # Welcome/onboarding screen
│   │   └── login.tsx                   # Phone/Google login
│   ├── (tabs)/
│   │   ├── _layout.tsx                 # Tab bar layout (4 tabs)
│   │   ├── index.tsx                   # 🏠 Home — Time-Aware Feed
│   │   ├── explore.tsx                 # 🔍 Explore — Map + Search
│   │   ├── chat.tsx                    # 💬 AI Chat
│   │   └── profile.tsx                 # 👤 Profile + Saved + Settings
│   └── place/
│       └── [id].tsx                    # 📍 Place Detail (modal presentation)
│
├── components/
│   ├── home/
│   │   ├── TimeSlotBanner.tsx          # Gradient banner hiện time slot
│   │   ├── TimeSlotSelector.tsx        # Horizontal pill selector (sunrise..night)
│   │   ├── PlaceCard.tsx               # Card lớn trong carousel
│   │   ├── PlaceCardCompact.tsx        # Card nhỏ trong vertical list
│   │   ├── TrendingSection.tsx         # "Đang Hot" section
│   │   ├── NextSlotPreview.tsx         # Preview khung giờ tiếp theo
│   │   └── SectionHeader.tsx           # "Dành cho bạn" header + "Xem tất cả"
│   │
│   ├── explore/
│   │   ├── SearchBar.tsx               # Search input + cancel
│   │   ├── FilterChips.tsx             # Horizontal scroll filter chips
│   │   ├── FilterSheet.tsx             # Bottom sheet filter (advanced)
│   │   ├── MapView.tsx                 # Map with markers
│   │   ├── PlaceMarker.tsx             # Custom map marker
│   │   └── ResultsList.tsx             # Search results list
│   │
│   ├── chat/
│   │   ├── ChatBubble.tsx              # Message bubble (user/bot)
│   │   ├── PlaceCardInline.tsx         # Mini place card in chat
│   │   ├── SuggestionChips.tsx         # Quick suggestion buttons
│   │   ├── TypingIndicator.tsx         # Bot typing animation
│   │   └── ChatInput.tsx              # Input bar + send button
│   │
│   ├── place/
│   │   ├── ImageCarousel.tsx           # Full-width image slider
│   │   ├── PlaceHeader.tsx             # Name, rating, save, share
│   │   ├── QuickInfoRow.tsx            # Price, distance, status, audience
│   │   ├── VibeTags.tsx                # Horizontal vibe tag chips
│   │   ├── TipsCard.tsx                # Editor tips box
│   │   ├── OpeningHours.tsx            # Opening hours accordion
│   │   ├── MiniMap.tsx                 # Small map preview
│   │   ├── ActionButtons.tsx           # "Chỉ đường", "Gọi điện", "Chia sẻ"
│   │   └── SimilarPlaces.tsx           # "Tương tự" carousel
│   │
│   ├── profile/
│   │   ├── UserHeader.tsx              # Avatar, name, edit
│   │   ├── SavedPlaces.tsx             # List of saved places
│   │   ├── PreferenceSummary.tsx        # "Bạn thích: cafe, chill, couple"
│   │   └── SettingsMenu.tsx            # Settings list items
│   │
│   └── common/
│       ├── SafeArea.tsx                # SafeAreaView wrapper
│       ├── LoadingScreen.tsx           # Full-screen loader
│       ├── ErrorScreen.tsx             # Error with retry
│       ├── EmptyState.tsx              # "Không có kết quả"
│       ├── Badge.tsx                   # Tag badge
│       ├── Button.tsx                  # Primary/Secondary buttons
│       ├── Skeleton.tsx                # Loading skeleton
│       └── BottomSheet.tsx             # Reusable bottom sheet
│
├── stores/
│   ├── useAuthStore.ts                 # Auth state (token, user, login/logout)
│   ├── useDiscoverStore.ts             # Home feed state (places, timeSlot, trending)
│   ├── useSearchStore.ts               # Search state (query, filters, results)
│   ├── useChatStore.ts                 # Chat messages state
│   ├── useTrackingStore.ts             # Batch event tracking
│   └── useSavedStore.ts                # Saved places
│
├── services/
│   ├── api.ts                          # Base fetch wrapper
│   ├── discover.api.ts                 # GET /api/discover
│   ├── places.api.ts                   # GET /api/places, /api/places/:id
│   ├── search.api.ts                   # GET /api/search
│   ├── chat.api.ts                     # POST /api/chat
│   ├── tracking.api.ts                 # POST /api/events
│   ├── auth.api.ts                     # POST /admin/login (later Firebase)
│   └── saved.api.ts                    # POST /api/places/:id/save
│
├── constants/
│   ├── theme.ts                        # Colors, fonts, spacing, shadows
│   ├── timeSlots.ts                    # Time slot configs (gradient, icon, label)
│   ├── categories.ts                   # Category configs
│   └── layout.ts                       # Screen dimensions, safe areas
│
├── types/
│   ├── place.ts                        # Place type definition
│   ├── chat.ts                         # Message types
│   ├── discover.ts                     # Feed response types
│   └── user.ts                         # User & preference types
│
├── hooks/
│   ├── useLocation.ts                  # Request permission + get coords
│   ├── useTimeSlot.ts                  # Auto-detect current time slot
│   └── useTrackView.ts                 # Track place view on screen focus
│
├── utils/
│   ├── formatters.ts                   # Price, distance, date formatters
│   ├── linking.ts                      # Google Maps, phone, share
│   └── storage.ts                      # Secure store helpers
│
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── onboarding-1.png
│   │   ├── onboarding-2.png
│   │   └── onboarding-3.png
│   └── animations/
│       └── typing.json                 # Lottie typing animation
│
├── app.json                            # Expo config
├── package.json
├── tsconfig.json
└── babel.config.js
```

---

## 2. Design System

### 2.1 Theme Constants

```typescript
// constants/theme.ts

export const colors = {
  // Backgrounds
  bg: '#0a0e1a',
  bgCard: '#141929',
  bgCardHover: '#1c2237',
  bgInput: '#1a1f33',
  bgSheet: '#111628',

  // Text
  textPrimary: '#f0f2f7',
  textSecondary: '#8b95b0',
  textMuted: '#5a6380',

  // Accent
  primary: '#6c5ce7',
  primaryLight: '#a29bfe',
  secondary: '#00cec9',
  accent: '#fd79a8',

  // Semantic
  success: '#00b894',
  warning: '#fdcb6e',
  danger: '#d63031',
  info: '#74b9ff',

  // Gradients (per time slot)
  gradients: {
    sunrise: ['#F8B500', '#FCE38A', '#FFF1C1'],
    morning: ['#74b9ff', '#a0d2ff', '#dfe6e9'],
    noon: ['#F7B267', '#FCD29F', '#fff3e0'],
    afternoon: ['#00b894', '#55efc4', '#e0f7f0'],
    sunset: ['#e17055', '#fab1a0', '#ffeaa7'],
    evening: ['#6c5ce7', '#a29bfe', '#dfe6e9'],
    night: ['#2d3436', '#636e72', '#b2bec3'],
  },

  // Category colors
  category: {
    cafe: '#D2691E',
    restaurant: '#e17055',
    attraction: '#00b894',
    hotel: '#6c5ce7',
    bar: '#e84393',
    bakery: '#fdcb6e',
    nature: '#00cec9',
    other: '#636e72',
  },
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
};
```

### 2.2 Time Slot Config

```typescript
// constants/timeSlots.ts

export interface TimeSlotConfig {
  key: string;
  label: string;
  subtitle: string;
  emoji: string;
  gradient: [string, string, string];
  textColor: string;
  hours: { start: number; end: number };
}

export const TIME_SLOT_CONFIGS: TimeSlotConfig[] = [
  {
    key: 'sunrise',
    label: 'Bình Minh Đà Lạt',
    subtitle: 'Săn mây và cà phê sáng sớm',
    emoji: '🌄',
    gradient: ['#F8B500', '#FCE38A', '#FFF1C1'],
    textColor: '#5a3e00',
    hours: { start: 5, end: 7 },
  },
  {
    key: 'morning',
    label: 'Buổi Sáng Tươi Đẹp',
    subtitle: 'Nắng nhẹ, không khí mát lành',
    emoji: '☀️',
    gradient: ['#74b9ff', '#a0d2ff', '#e8f4fd'],
    textColor: '#1a3a5c',
    hours: { start: 8, end: 10 },
  },
  {
    key: 'noon',
    label: 'Giờ Ăn Trưa',
    subtitle: 'Nghỉ trưa và thử món ngon',
    emoji: '🍜',
    gradient: ['#F7B267', '#FCD29F', '#fff3e0'],
    textColor: '#5a3e00',
    hours: { start: 11, end: 13 },
  },
  {
    key: 'afternoon',
    label: 'Chiều Đà Lạt',
    subtitle: 'Dạo phố và ngắm đồi thông',
    emoji: '🌿',
    gradient: ['#00b894', '#55efc4', '#e0f7f0'],
    textColor: '#004d40',
    hours: { start: 14, end: 16 },
  },
  {
    key: 'sunset',
    label: 'Hoàng Hôn Đà Lạt',
    subtitle: 'View đẹp và ánh vàng cuối ngày',
    emoji: '🌅',
    gradient: ['#e17055', '#fab1a0', '#ffeaa7'],
    textColor: '#5a1a00',
    hours: { start: 17, end: 18 },
  },
  {
    key: 'evening',
    label: 'Đêm Đà Lạt',
    subtitle: 'Ăn tối, cafe và chợ đêm',
    emoji: '🌙',
    gradient: ['#6c5ce7', '#a29bfe', '#dfe6e9'],
    textColor: '#ffffff',
    hours: { start: 19, end: 21 },
  },
  {
    key: 'night',
    label: 'Khuya Đà Lạt',
    subtitle: 'Thành phố yên tĩnh lúc về đêm',
    emoji: '✨',
    gradient: ['#2d3436', '#636e72', '#b2bec3'],
    textColor: '#ffffff',
    hours: { start: 22, end: 4 },
  },
];
```

---

## 3. Screens — Chi Tiết Từng Màn Hình

### 3.1 Home Screen — Time-Aware Feed (⭐ Màn hình quan trọng nhất)

```
┌─────────────────────────────────────┐
│ 🏔️ Đà Lạt                   📍 1.2km│  ← Status bar area
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────────┐│
│  │  ░░░░ GRADIENT BACKGROUND ░░░░ ││
│  │                                 ││
│  │   🌅 Hoàng Hôn Đà Lạt         ││  ← TimeSlotBanner
│  │   View đẹp và ánh vàng cuối ngày││
│  │                                 ││
│  │  [sunrise][morning][noon][☀chieu]││  ← TimeSlotSelector
│  │  [▓sunset▓][evening][night]     ││
│  └─────────────────────────────────┘│
│                                     │
│  Dành cho bạn                Tất cả→│  ← SectionHeader
│  ┌────────┐ ┌────────┐ ┌────────┐  │
│  │  IMG   │ │  IMG   │ │  IMG   │  │  ← PlaceCard carousel
│  │        │ │        │ │        │  │     (horizontal scroll)
│  │Cafe Mê │ │La Viet │ │ Quán   │  │
│  │Linh    │ │Coffee  │ │ nướng  │  │
│  │⭐4.4 $$│ │⭐4.6 $$│ │⭐4.2 $ │  │
│  │#view   │ │#chill  │ │#local  │  │
│  │♡  1.5km│ │♡  0.8km│ │♡  3.2km│  │
│  └────────┘ └────────┘ └────────┘  │
│                                     │
│  🔥 Đang Hot                Tất cả→│  ← SectionHeader
│  ┌─────────────────────────────────┐│
│  │ 🖼 Sunny Farm   ⭐4.1  2.5km  ♡││  ← PlaceCardCompact
│  ├─────────────────────────────────┤│
│  │ 🖼 Đồi Mộng Mơ  ⭐4.0  3.1km ♡││
│  ├─────────────────────────────────┤│
│  │ 🖼 Highlands HXH ⭐3.9 0.5km  ♡││
│  └─────────────────────────────────┘│
│                                     │
│  ☀️ Tiếp theo: Đêm Đà Lạt         │  ← NextSlotPreview
│  ┌────────┐ ┌────────┐             │
│  │  mini  │ │  mini  │             │
│  │  card  │ │  card  │             │
│  └────────┘ └────────┘             │
│                                     │
├───────┬───────┬───────┬─────────────┤
│  🏠   │  🔍   │  💬   │    👤       │  ← Tab Bar
│ Home  │Explore│ Chat  │  Profile    │
└───────┴───────┴───────┴─────────────┘
```

**API calls:**
- `GET /api/discover?lat=11.94&lng=108.44&limit=10` → Main feed
- `GET /api/discover/trending?limit=5` → Trending section
- `GET /api/discover/next?lat=11.94&lng=108.44&limit=3` → Next time slot

**Data flow:**
```
App opens
  ↓
useLocation() → get coordinates
  ↓
useTimeSlot() → detect current time slot
  ↓
discoverStore.fetchFeed(lat, lng)
  ↓
API /api/discover → returns { slot, places[], next_slot, next_places[] }
  ↓
Render: TimeSlotBanner(slot) + PlaceCard[](places) + NextSlotPreview(next)
```

**Components detail:**

| Component | Props | Behavior |
|-----------|-------|---------|
| `TimeSlotBanner` | `slot: TimeSlotConfig` | LinearGradient background, animated emoji, label, subtitle |
| `TimeSlotSelector` | `slots: TimeSlotConfig[], active: string, onSelect` | Horizontal ScrollView, pill buttons, active has glow |
| `PlaceCard` | `place: Place, onPress, onSave` | 220x280, cover image, name, rating, price, tags, distance, heart button. Press → navigate place/[id] |
| `PlaceCardCompact` | `place: Place, onPress` | 72px height row, thumbnail 56x56, name, rating, distance, heart |
| `TrendingSection` | `places: Place[]` | FlatList vertical, PlaceCardCompact items |
| `NextSlotPreview` | `slot: TimeSlotConfig, places: Place[]` | Mini gradient banner + 2 small cards horizontal |
| `SectionHeader` | `title: string, emoji?: string, onSeeAll?` | Bold title with optional emoji + "Xem tất cả →" link |

**Animations:**
- TimeSlotBanner: gradient shifts subtly (Reanimated SharedValue loop)
- PlaceCard: scale down on press (Pressable + Animated)
- Heart button: spring bounce on toggle (Reanimated withSpring)
- Scroll: RefreshControl for pull-to-refresh

---

### 3.2 Explore Screen — Map + Search

```
┌─────────────────────────────────────┐
│                                     │
│  ┌─────────────────────────────────┐│
│  │ 🔍 Tìm kiếm Đà Lạt...     ✕  ││  ← SearchBar
│  └─────────────────────────────────┘│
│                                     │
│  [☕Cafe] [🍜Nhà hàng] [🏔️Tham quan]│  ← FilterChips (horizontal scroll)
│  [🌿Thiên nhiên] [🍺Bar] [🎯Bộ lọc]│
│                                     │
│  ┌─────────────────────────────────┐│
│  │                                 ││
│  │           🗺️ MAP               ││  ← MapView (60% height)
│  │                                 ││
│  │     📍  📍      📍             ││
│  │         📍   📍                 ││
│  │     📍        📍    📍          ││
│  │                                 ││
│  └─────────────────────────────────┘│
│                                     │
│  📍 3 kết quả gần bạn              │
│  ┌─────────────────────────────────┐│
│  │ 🖼 Cafe Mê Linh   ⭐4.4  1.5km││  ← ResultsList (bottom sheet,
│  ├─────────────────────────────────┤│     scrollable over map)
│  │ 🖼 La Viet Coffee  ⭐4.6 0.8km ││
│  ├─────────────────────────────────┤│
│  │ 🖼 The Married     ⭐4.5 1.2km ││
│  └─────────────────────────────────┘│
│                                     │
├───────┬───────┬───────┬─────────────┤
│  🏠   │ 🔍    │  💬   │    👤       │
└───────┴───────┴───────┴─────────────┘
```

**API calls:**
- `GET /api/search?q=cafe+view&category=cafe&vibe=chill&limit=20` → Search
- `GET /api/places?category=cafe&time_slot=sunset&limit=20` → Filter browse

**State (useSearchStore):**
```typescript
interface SearchState {
  query: string;
  filters: {
    category: string | null;
    vibe: string | null;
    audience: string | null;
    minRating: number | null;
  };
  results: Place[];
  loading: boolean;
  viewMode: 'map' | 'list';  // toggle between views
}
```

**Key behaviors:**
- Search debounce 400ms
- Map markers color-coded by category
- Tap marker → callout popup → tap popup → navigate place/[id]
- "Bộ lọc" chip opens FilterSheet (bottom sheet with all filter options)
- Results list is a draggable bottom sheet over the map (gesture handler)
- Empty state: "Hỏi AI gợi ý cho bạn →" link to Chat tab

---

### 3.3 AI Chat Screen

```
┌─────────────────────────────────────┐
│                                     │
│  DaLat Guide 🤖              ⋮     │  ← Header
│                                     │
│  ┌─────────────────────────────────┐│
│  │  Chào bạn! 🌲 Mình là trợ lý  ││  ← Bot welcome message
│  │  du lịch Đà Lạt. Hỏi mình bất ││
│  │  cứ điều gì nhé!               ││
│  └─────────────────────────────────┘│
│                                     │
│                 ┌──────────────────┐│
│                 │ Chiều nay nên đi ││  ← User message (right aligned)
│                 │ đâu uống cafe?   ││
│                 └──────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  Chiều Đà Lạt tuyệt lắm! ☀️  ││  ← Bot response with place cards
│  │  Đây là vài quán cafe view     ││
│  │  đồi thông cho bạn:            ││
│  │                                 ││
│  │  ┌──────────┐ ┌──────────┐     ││  ← PlaceCardInline
│  │  │🖼 Cafe Mê│ │🖼 La Viet│     ││     (mini horizontal cards)
│  │  │Linh ⭐4.4│ │  ⭐4.6   │     ││
│  │  │1.5km     │ │ 0.8km    │     ││
│  │  └──────────┘ └──────────┘     ││
│  └─────────────────────────────────┘│
│                                     │
│  [Quán nào gần ] [Giá rẻ hơn?    ] │  ← SuggestionChips
│  [Tối nay nên  ] [Lịch trình 1 ng] │
│                                     │
│  ┌───────────────────────────┬─────┐│
│  │ Hỏi gì đó về Đà Lạt...  │  ➤  ││  ← ChatInput
│  └───────────────────────────┴─────┘│
│                                     │
├───────┬───────┬───────┬─────────────┤
│  🏠   │  🔍   │ 💬    │    👤       │
└───────┴───────┴───────┴─────────────┘
```

**API calls:**
- `POST /api/chat` body: `{ message: "..." }` → Response with `{ type, message, places[], suggestions[] }`

**State (useChatStore):**
```typescript
interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  places?: Place[];
  suggestions?: string[];
  timestamp: number;
}

interface ChatState {
  messages: ChatMessage[];
  loading: boolean;
  send: (message: string) => Promise<void>;
  clear: () => void;
}
```

**Key behaviors:**
- Auto-scroll to bottom on new message
- TypingIndicator (3 bouncing dots) while waiting for AI
- SuggestionChips appear after bot responses
- Tap SuggestionChip → send as message
- Tap PlaceCardInline → navigate to place/[id]
- Initial welcome message from bot (local, no API call)
- Track `chat_ask` event on each user message

---

### 3.4 Place Detail Screen

```
┌─────────────────────────────────────┐
│  ← Back                    ♡  ⬆️ │  ← Floating header (transparent)
│                                     │
│  ┌─────────────────────────────────┐│
│  │                                 ││
│  │       📷 IMAGE CAROUSEL        ││  ← ImageCarousel (full-width, swipable)
│  │       (auto-scroll dots)        ││     height: 300px
│  │                                 ││
│  │                          1/5    ││
│  └─────────────────────────────────┘│
│                                     │
│  Cafe Mê Linh                       │  ← PlaceHeader
│  ⭐ 4.4  •  2,300 đánh giá         │
│  ☕ Cafe  •  📍 1.5km từ bạn        │
│                                     │
│  ┌──────┐ ┌──────┐ ┌──────┐        │  ← QuickInfoRow
│  │ 💰   │ │ ⏰   │ │ 👥   │        │
│  │$$    │ │ Mở   │ │Cặp đôi│       │
│  └──────┘ └──────┘ └──────┘        │
│                                     │
│  [😌chill] [🌄view] [💕romantic]    │  ← VibeTags
│                                     │
│  ┌─────────────────────────────────┐│
│  │ 💡 Tips từ Editor               ││  ← TipsCard
│  │ Đến trước 16h30 để chọn bàn    ││
│  │ view đẹp nhất ngắm hoàng hôn.  ││
│  └─────────────────────────────────┘│
│                                     │
│  Quán cafe view thung lũng tuyệt   │  ← Description (expandable)
│  đẹp, nổi tiếng với hoàng hôn...   │
│  [Xem thêm]                        │
│                                     │
│  ⏰ Giờ mở cửa                 ∨   │  ← OpeningHours (accordion)
│                                     │
│  ┌─────────────────────────────────┐│
│  │      🗺️ MINI MAP               ││  ← MiniMap
│  │      (tap → Google Maps)        ││     height: 160px
│  └─────────────────────────────────┘│
│  200 Nguyễn Công Trứ, P.2, TP Đà Lạt│
│                                     │
│  ┌──────────┐┌──────────┐┌────────┐│  ← ActionButtons
│  │🧭Chỉ đường││📞Gọi điện││⬆️Chia sẻ││
│  └──────────┘└──────────┘└────────┘│
│                                     │
│  Tương tự                   Tất cả→│  ← SimilarPlaces
│  ┌────────┐ ┌────────┐             │
│  │  card  │ │  card  │             │
│  └────────┘ └────────┘             │
│                                     │
└─────────────────────────────────────┘
```

**API calls:**
- `GET /api/places/:id` → Place detail data
- `POST /api/events` → Track view/deep_view
- `POST /api/places/:id/save` → Save/unsave
- `GET /api/search?category=cafe&vibe=view&limit=5` → Similar places

**Tracking:**
- `view` event on screen mount (immediate)
- `deep_view` event after 10 seconds on screen
- `direction` event on "Chỉ đường" tap
- `call` event on "Gọi điện" tap
- `save` / `unsave` on heart toggle
- `share` on share button tap

---

### 3.5 Profile Screen

```
┌─────────────────────────────────────┐
│                                     │
│       👤                            │
│     User Name                       │  ← UserHeader
│     dalat.user@gmail.com            │
│     [Chỉnh sửa hồ sơ]             │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  Sở thích của bạn                   │  ← PreferenceSummary
│  ☕ Cafe  😌 Chill  💕 Cặp đôi     │
│  🌅 Hoàng hôn  🌄 View đẹp        │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  ♡ Đã lưu (5)                      │  ← SavedPlaces
│  ┌─────────────────────────────────┐│
│  │ 🖼 Cafe Mê Linh    ⭐4.4      ││
│  ├─────────────────────────────────┤│
│  │ 🖼 La Viet Coffee   ⭐4.6      ││
│  ├─────────────────────────────────┤│
│  │ 🖼 The Married Beans ⭐4.5     ││
│  └─────────────────────────────────┘│
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  ⚙️ Cài đặt                        │  ← SettingsMenu
│  🔔 Thông báo                      │
│  📍 Vị trí                         │
│  ℹ️ Về ứng dụng                    │
│  🚪 Đăng xuất                      │
│                                     │
├───────┬───────┬───────┬─────────────┤
│  🏠   │  🔍   │  💬   │   👤        │
└───────┴───────┴───────┴─────────────┘
```

**API calls:**
- `GET /api/saved` → List saved places
- `GET /api/preferences` → User preference data

---

## 4. Stores Chi Tiết

### 4.1 `useDiscoverStore`

```typescript
interface DiscoverState {
  currentSlot: TimeSlotConfig | null;
  places: Place[];
  trendingPlaces: Place[];
  nextSlot: TimeSlotConfig | null;
  nextPlaces: Place[];
  loading: boolean;
  error: string | null;

  fetchFeed: (lat: number, lng: number, timeSlotOverride?: string) => Promise<void>;
  fetchTrending: () => Promise<void>;
  refresh: () => Promise<void>;
}
```

### 4.2 `useChatStore`

```typescript
interface ChatState {
  messages: ChatMessage[];
  loading: boolean;

  send: (text: string) => Promise<void>;
  clear: () => void;
  init: () => void;  // Add welcome message
}
```

### 4.3 `useTrackingStore`

```typescript
interface TrackingState {
  queue: TrackEvent[];
  
  track: (event: string, data: { placeId?: string; query?: string; message?: string; metadata?: any }) => void;
  flush: () => Promise<void>;  // Send batched events to API
}

// Auto-flush every 30 seconds or when queue reaches 10 events
```

### 4.4 `useAuthStore`

```typescript
interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;

  login: (token: string, user: User) => void;
  logout: () => void;
  loadFromStorage: () => Promise<void>;  // On app start
}
```

---

## 5. API Service Layer

```typescript
// services/api.ts

const BASE_URL = __DEV__ ? 'http://192.168.x.x:3000' : 'https://api.dalat.app';

async function request<T>(
  method: string,
  path: string,
  options?: { body?: any; token?: string | null }
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options?.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return null as T;
  return response.json();
}

export const api = {
  get: <T>(path: string, token?: string | null) => request<T>('GET', path, { token }),
  post: <T>(path: string, body: any, token?: string | null) => request<T>('POST', path, { body, token }),
  put: <T>(path: string, body: any, token?: string | null) => request<T>('PUT', path, { body, token }),
  del: <T>(path: string, token?: string | null) => request<T>('DELETE', path, { token }),
};
```

---

## 6. TypeScript Types

```typescript
// types/place.ts

export interface Place {
  id: string;
  slug: string;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
  address: string;
  phone: string | null;
  website: string | null;
  description_vi: string | null;
  tips: string | null;
  rating: number;
  review_count: number;
  price_range: string | null;
  avg_price: number | null;
  time_slots: string[];
  vibe_tags: string[];
  audience_tags: string[];
  age_range: string | null;
  thumbnail: string | null;
  curated_images: string[];
  images: any;
  opening_hours: any;
  distance_from_center: number | null;
  trending_score: number;
  view_count: number;
  save_count: number;
}

// types/discover.ts

export interface DiscoverResponse {
  slot: {
    key: string;
    label: string;
    subtitle: string;
    gradient: [string, string];
    time_range: string;
  };
  places: (Place & { score: number; distance_km: number | null })[];
  next_slot: {
    key: string;
    label: string;
  };
}

// types/chat.ts

export interface ChatResponse {
  type: 'places' | 'text';
  message: string;
  places: Place[];
  suggestions: string[];
}
```

---

## 7. Tab Bar Design

```typescript
// app/(tabs)/_layout.tsx

const TAB_CONFIG = [
  { name: 'index', title: 'Trang chủ', icon: 'home', iconFocused: 'home' },
  { name: 'explore', title: 'Khám phá', icon: 'search-outline', iconFocused: 'search' },
  { name: 'chat', title: 'Hỏi AI', icon: 'chatbubble-ellipses-outline', iconFocused: 'chatbubble-ellipses' },
  { name: 'profile', title: 'Cá nhân', icon: 'person-outline', iconFocused: 'person' },
];

// Tab bar style:
// - Background: rgba(10, 14, 26, 0.95) with blur
// - Active color: #6c5ce7 (primary)
// - Inactive color: #5a6380
// - Height: 85 (includes safe area)
// - Border top: 1px solid rgba(255,255,255,0.06)
// - Backdrop blur: 20px (iOS)
```

---

## 8. Screen ↔ API Mapping

| Screen | API Endpoints |
|--------|--------------|
| Home | `GET /api/discover`, `GET /api/discover/trending`, `GET /api/discover/next` |
| Explore | `GET /api/search`, `GET /api/places` |
| Chat | `POST /api/chat` |
| Profile | `GET /api/saved`, `GET /api/preferences` |
| Place Detail | `GET /api/places/:id`, `POST /api/events`, `POST /api/places/:id/save`, `DELETE /api/places/:id/save` |
| All screens | `POST /api/events` (tracking) |

---

## 9. Event Tracking Spec

| User action | Event type | Data |
|-------------|-----------|------|
| View place card | `view` | `{ placeId }` |
| Stay on place detail >10s | `deep_view` | `{ placeId }` |
| Save/bookmark | `save` | `{ placeId }` |
| Unsave | `unsave` | `{ placeId }` |
| Tap "Chỉ đường" | `direction` | `{ placeId }` |
| Tap "Gọi điện" | `call` | `{ placeId }` |
| Share | `share` | `{ placeId }` |
| Search | `search` | `{ searchQuery }` |
| Send chat message | `chat_ask` | `{ chatMessage }` |
| Scroll past place | `skip` | `{ placeId }` |

---

## 10. Build Order

```
Step 1: Expo project setup                                        ~20 min
├── npx create-expo-app@latest mobile -t blank-typescript
├── Install dependencies (see Section 11)
├── Setup app.json, tsconfig.json
├── Create constants/ (theme, timeSlots, categories, layout)
├── Create types/ (place, chat, discover, user)
└── Setup Google Fonts (Inter)

Step 2: Navigation + Layout                                        ~30 min
├── app/_layout.tsx (root: providers, fonts, splash)
├── app/(tabs)/_layout.tsx (tab bar with custom style)
├── app/(auth)/_layout.tsx
├── app/place/[id].tsx (placeholder)
└── Common components (SafeArea, Button, Badge, Skeleton)

Step 3: API services + Stores                                      ~45 min
├── services/api.ts (base wrapper)
├── All service files (discover, places, search, chat, tracking, auth, saved)
├── All Zustand stores
└── Test API connection with backend

Step 4: Home Screen (⭐ heaviest)                                   ~2 hours
├── TimeSlotBanner (LinearGradient + animated)
├── TimeSlotSelector (horizontal pill selector)
├── PlaceCard (cover image + info + heart)
├── PlaceCardCompact (row layout)
├── SectionHeader
├── TrendingSection
├── NextSlotPreview
├── Pull-to-refresh
└── Skeleton loading states

Step 5: Place Detail Screen                                         ~1.5 hours
├── ImageCarousel (expo-image + PagerView)
├── PlaceHeader (name, rating, save, share)
├── QuickInfoRow
├── VibeTags
├── TipsCard
├── OpeningHours (accordion)
├── MiniMap (react-native-maps static)
├── ActionButtons (directions, call, share)
├── SimilarPlaces
├── Event tracking (view, deep_view timer)
└── Deep linking (Google Maps, phone)

Step 6: Explore Screen                                              ~1.5 hours
├── SearchBar
├── FilterChips (horizontal scroll)
├── FilterSheet (bottom sheet advanced)
├── MapView (react-native-maps + custom markers)
├── PlaceMarker (category-colored)
├── ResultsList (draggable bottom sheet over map)
└── View mode toggle (map/list)

Step 7: AI Chat Screen                                              ~1 hour
├── ChatBubble (user/bot variants)
├── PlaceCardInline (mini card in chat)
├── SuggestionChips
├── TypingIndicator (3 dots animation)
├── ChatInput (text input + send)
├── FlatList inverted (auto-scroll)
└── Welcome message

Step 8: Profile Screen                                              ~45 min
├── UserHeader
├── PreferenceSummary
├── SavedPlaces (FlatList)
├── SettingsMenu
└── Logout flow

Step 9: Event Tracking System                                       ~30 min
├── useTrackingStore (batch queue)
├── useTrackView hook (track on mount + 10s deep_view)
├── Auto-flush (30s interval + on app background)
└── Integrate tracking into all screens

Step 10: Polish & Animations                                        ~1 hour
├── Skeleton loading for all screens
├── RefreshControl everywhere
├── Error/empty states
├── Micro-animations (heart bounce, card press, page transitions)
├── Tab bar blur effect
└── Test on iOS + Android

Total: ~10 hours
```

---

## 11. Dependencies

> **Lưu ý**: Expo SDK 55 dùng unified versioning — tất cả Expo packages đều dùng `^55.0.0`.
> Luôn dùng `npx expo install <package>` để cài đúng version tương thích.

```json
{
  "dependencies": {
    "expo": "^55.0.0",
    "expo-router": "^55.0.0",
    "expo-location": "^55.0.0",
    "expo-image": "^55.0.0",
    "expo-secure-store": "^55.0.0",
    "expo-linear-gradient": "^55.0.0",
    "expo-linking": "^55.0.0",
    "expo-haptics": "^55.0.0",
    "@expo-google-fonts/inter": "^0.2.3",

    "react-native-maps": "^1.27.0",
    "react-native-reanimated": "^4.3.0",
    "react-native-worklets": "^1.0.0",
    "react-native-gesture-handler": "^2.31.0",
    "react-native-safe-area-context": "^5.7.0",
    "react-native-screens": "^4.24.0",
    "@gorhom/bottom-sheet": "^5.2.8",

    "zustand": "^5.0.12",
    "@expo/vector-icons": "^14.0.0"
  }
}
```

---

## 12. Ghi Chú Cho AI Code

> [!IMPORTANT]
> **Quy tắc code:**
> 1. Dùng **TypeScript** cho tất cả files
> 2. Dùng **StyleSheet.create()** cho styles — KHÔNG inline styles ngoại trừ dynamic values
> 3. Mọi text dùng **tiếng Việt có dấu**
> 4. **Dark theme** là default và duy nhất
> 5. Dùng `expo-image` (Image component) thay vì RN Image — performance tốt hơn
> 6. Dùng `expo-linear-gradient` cho gradient backgrounds
> 7. Tất cả API calls qua `services/` layer, KHÔNG gọi fetch trực tiếp trong components
> 8. Zustand stores: mỗi store 1 file, dùng `create()` từ zustand
> 9. Loading states: dùng custom Skeleton component, KHÔNG dùng ActivityIndicator
> 10. Backend dev server: `http://192.168.x.x:3000` (sẽ thay bằng IP thực)
> 11. Icons: dùng `Ionicons` từ `@expo/vector-icons`
> 12. Safe area: wrap mọi screen trong `SafeAreaView`
> 13. Tracking: gọi `useTrackingStore.track()` cho mọi user interaction quan trọng

> [!IMPORTANT]
> **QUAN TRỌNG — Aesthetic:**
> - App phải trông **rất đẹp**, không generic
> - TimeSlotBanner là điểm nhấn — gradient phải smooth, emoji lớn, typography bold
> - PlaceCard: rounded corners lớn (16px), shadow mềm, image cover đẹp
> - Tab bar: semi-transparent với blur, icon animated
> - Transitions: slide/fade giữa screens, spring animations cho interactive elements
> - Place detail: image carousel full-bleed, parallax header
> - Chat: bubble design giống iMessage, smooth keyboard avoidance
> - Overall feel: **giống Airbnb / Google Maps dark mode**

> [!WARNING]
> **Lưu ý kỹ thuật (Expo SDK 55):**
> - **New Architecture bắt buộc** — SDK 55 đã drop Legacy Architecture, `newArchEnabled` flag không còn trong app.json
> - **Reanimated 4** yêu cầu cài thêm `react-native-worklets` (`npx expo install react-native-reanimated react-native-worklets`)
> - **Unified versioning** — Tất cả Expo packages dùng chung major version `55.x`. Dùng `npx expo install` để auto-resolve version
> - `react-native-maps` cần Google Maps API key cho Android
> - `expo-location` cần permission request flow
> - Test trên cả iOS simulator và Android emulator
> - Font loading: dùng `useFonts()` + `SplashScreen.preventAutoHideAsync()`
> - Deep linking: `expo-linking` cho Google Maps directions, phone calls
> - Dùng `npx expo-doctor` để kiểm tra version compatibility
