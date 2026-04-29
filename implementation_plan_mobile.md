# Redesign Trang Chủ Mobile App – Phong cách Travel App (Đà Lạt Vibe 🌿)

Redesign toàn bộ HomeScreen theo layout tham khảo (app du lịch kiểu Mafengwo) nhưng sử dụng bảng màu xanh lá Đà Lạt pastel thay vì vàng.

## Proposed Changes

### 1. Theme – Cập nhật bảng màu

#### [MODIFY] [theme.ts](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/constants/theme.ts)

Thay đổi toàn bộ bảng màu từ dark mode sang light mode Đà Lạt:

| Token | Cũ | Mới |
|-------|-----|-----|
| `bg` | `#0a0e1a` (dark) | `#F3EFE7` (kem nhạt) |
| `bgCard` | `#141929` | `#FFFFFF` (trắng) |
| `bgCardHover` | `#1c2237` | `#E6F0E8` (xanh pastel nhẹ) |
| `bgInput` | `#1a1f33` | `#FFFFFF` (trắng search bar) |
| `bgSheet` | `#111628` | `#F3EFE7` |
| `textPrimary` | `#f0f2f7` | `#1F2937` (gần đen) |
| `textSecondary` | `#8b95b0` | `#6B7280` (xám) |
| `textMuted` | `#5a6380` | `#9CA3AF` |
| `primary` | `#6c5ce7` (tím) | `#2F6B4F` (xanh đậm) |
| `primaryLight` | `#a29bfe` | `#6FAF8F` (xanh trung) |
| `secondary` | `#00cec9` | `#A8D5BA` (xanh nhạt) |
| `accent` | `#fd79a8` | `#F4A623` (cam ấm) |
| `warning` | `#fdcb6e` | `#FFD166` (vàng highlight) |

Thêm các màu robot & landscape vào theme.

---

### 2. Tabs Layout – Bottom Navigation mới (5 tabs)

#### [MODIFY] [_layout.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/app/(tabs)/_layout.tsx)

Theo ảnh reference, bottom nav có 5 tabs với nút giữa nổi bật:
- **Trang chủ** (home icon)
- **Khám phá** (search/compass icon) 
- **Hỏi AI** (chatbot icon – nút giữa to, nổi bật với màu `#2F6B4F`)
- **Cửa hàng** (shop/storefront icon) – tab mới
- **Cá nhân** (person icon)

Style tab bar: nền trắng, border top nhẹ, bottom rounded.

---

### 3. HomeScreen – Redesign toàn bộ

#### [MODIFY] [index.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/app/(tabs)/index.tsx)

Thay đổi layout theo reference:

1. **Header** – Row: avatar + tabs "Theo dõi | Khám phá | 📍 Đà Lạt" + nút "Đăng bài"
2. **Search Bar** – Ô tìm kiếm bo tròn nền trắng, icon camera bên phải
3. **Category Grid** – 2 hàng x 5 cột icon tròn (Tìm quán, Xem review, Đặt phòng, Tour nhỏ, Nội thành, Khuyến mãi, Đặt bàn, Lịch trình AI, Giá tốt, Đặt tour)
4. **Featured Card** – Card lớn kiểu "Hôm nay ở Đà Lạt" với date, ảnh featured, tiêu đề, avatar author
5. **Discovery Grid** – 2 cột ảnh kiểu Pinterest/Masonry
6. Giữ lại data flow từ stores hiện tại

---

### 4. Home Components mới

#### [NEW] [HomeHeader.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/HomeHeader.tsx)
Header với avatar, tab selector (Theo dõi/Khám phá), location pin, nút đăng bài.

#### [NEW] [SearchBar.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/SearchBar.tsx)
Search bar bo tròn với placeholder text và icon.

#### [NEW] [CategoryGrid.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/CategoryGrid.tsx)
Grid 2x5 category icons với pagination dots.

#### [NEW] [FeaturedCard.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/FeaturedCard.tsx)
Card lớn kiểu "Hôm nay ở Đà Lạt" với ngày tháng, ảnh, tiêu đề hấp dẫn.

#### [NEW] [DiscoveryGrid.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/DiscoveryGrid.tsx)
Grid 2 cột dạng Pinterest cho discovery feed.

#### [NEW] [DiscoveryCard.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/home/DiscoveryCard.tsx)
Card đơn lẻ trong discovery grid – ảnh bo góc, overlay text, avatar.

---

### 5. Tab mới – Cửa hàng (placeholder)

#### [NEW] [shop.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/app/(tabs)/shop.tsx)
Placeholder screen cho tab "Cửa hàng".

---

### 6. Category constants

#### [MODIFY] [categories.ts](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/constants/categories.ts)
Cập nhật danh sách category theo grid mới (10 items cho 2 hàng).

---

### 7. SafeArea & Common components

#### [MODIFY] [SafeArea.tsx](file:///c:/Users/iamp/Documents/dalat-app-master/mobile/components/common/SafeArea.tsx)
Cập nhật để dùng màu nền mới.

---

## Tóm tắt visual

```
┌──────────────────────────────────┐
│  😊  Theo dõi | Khám phá  📍 Đà Lạt  ✏️ Đăng │  ← Header
├──────────────────────────────────┤
│  🔍 Tìm kiếm ở Đà Lạt...     📷  │  ← Search
├──────────────────────────────────┤
│  🏠  📖  🏨  👥  🏙️         │  ← Category Row 1
│  🎉  🍽️  🤖  💰  🗺️         │  ← Category Row 2
│           • • •                  │  ← Dots
├──────────────────────────────────┤
│  ┌─────────────────────────┐    │
│  │  22  APR  Hôm nay ở    │    │  ← Featured
│  │  2026     Đà Lạt       │    │     Card
│  │  📸 Video review | 01:34│    │
│  │  Đà Lạt | Hòn ngọc...  │    │
│  └─────────────────────────┘    │
├──────────────────────────────────┤
│  ┌──────┐  ┌──────┐            │
│  │ Img  │  │ Img  │            │  ← Discovery
│  │ ....  │  │ ....  │            │     Grid
│  └──────┘  └──────┘            │
└──────────────────────────────────┘
│  🏠  🔍  🤖  🛒  👤          │  ← Bottom Nav
│        (center big)              │
└──────────────────────────────────┘
```

## Verification Plan

### Manual Verification
- Chạy `expo start` và kiểm tra trên web/device
- Xem UI trên browser để đảm bảo layout đúng reference
- Kiểm tra bottom navigation 5 tabs hoạt động
- Kiểm tra scroll, category grid, featured card
