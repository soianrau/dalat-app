INSERT INTO places (
  name, name_normalized, slug, category, category_raw, status,
  latitude, longitude, rating, review_count,
  time_slots, vibe_tags, audience_tags, description_vi, thumbnail, price_range, tips
)
VALUES
(
  'Là Việt Coffee', 'la viet coffee', 'la-viet-coffee', 'cafe', 'Coffee shop', 'published',
  11.95010000, 108.44200000, 4.6, 4521,
  ARRAY['morning', 'afternoon', 'sunset'],
  ARRAY['chill', 'view', 'modern'],
  ARRAY['couple', 'friends', 'solo'],
  'Quán cà phê rang xay nổi tiếng Đà Lạt với không gian mở thoáng đãng, view đồi thông tuyệt đẹp.',
  'https://example.com/la-viet.jpg', '$$',
  'Nên đến sớm buổi sáng để có chỗ ngồi đẹp nhất.'
),
(
  'Cafe Mê Linh', 'cafe me linh', 'cafe-me-linh', 'cafe', 'Coffee shop', 'published',
  11.93200000, 108.41500000, 4.4, 2300,
  ARRAY['afternoon', 'sunset'],
  ARRAY['view', 'romantic', 'chill'],
  ARRAY['couple', 'friends'],
  'Quán cafe view thung lũng tuyệt đẹp, nổi tiếng với hoàng hôn Đà Lạt.',
  'https://example.com/me-linh.jpg', '$$',
  'Đến trước 16h30 để chọn bàn view đẹp nhất ngắm hoàng hôn.'
),
(
  'Quán Bún Bò Bà Tâm', 'quan bun bo ba tam', 'quan-bun-bo-ba-tam', 'restaurant', 'Restaurant', 'published',
  11.94500000, 108.45000000, 4.3, 890,
  ARRAY['morning', 'noon'],
  ARRAY['local', 'cozy'],
  ARRAY['solo', 'friends', 'family'],
  'Quán bún bò nổi tiếng Đà Lạt, nước dùng đậm đà, thịt bò mềm. Khu vực trung tâm thành phố.',
  'https://example.com/bun-bo.jpg', '$',
  'Đến sớm buổi sáng, quán hay hết hàng trước 10h.'
),
(
  'The Married Beans', 'the-married-beans', 'the-married-beans', 'cafe', 'Coffee shop', 'published',
  11.94800000, 108.43900000, 4.5, 1560,
  ARRAY['morning', 'afternoon'],
  ARRAY['chill', 'modern', 'checkin'],
  ARRAY['couple', 'solo'],
  'Quán cafe phong cách hiện đại, specialty coffee chất lượng cao. Không gian ấm cúng và yên tĩnh.',
  'https://example.com/married-beans.jpg', '$$',
  'Nên thử Espresso Tonic vào buổi chiều nóng.'
),
(
  'Tiệm Nướng Lạc Dương', 'tiem-nuong-lac-duong', 'tiem-nuong-lac-duong', 'restaurant', 'BBQ restaurant', 'published',
  11.96800000, 108.44700000, 4.2, 650,
  ARRAY['evening', 'night'],
  ARRAY['chill', 'local'],
  ARRAY['friends', 'group', 'family'],
  'Quán nướng bên bờ hồ Dankia, nổi tiếng với gà nướng đất sét và heo rừng nướng.',
  'https://example.com/nuong-lac-duong.jpg', '$$',
  'Gọi trước để đặt bàn vào cuối tuần, quán rất đông.'
),
(
  'Sunny Farm Đà Lạt', 'sunny-farm-da-lat', 'sunny-farm-da-lat', 'attraction', 'Farm', 'published',
  11.91000000, 108.41200000, 4.1, 3200,
  ARRAY['morning', 'afternoon'],
  ARRAY['checkin', 'view', 'adventure'],
  ARRAY['couple', 'family', 'friends'],
  'Nông trại dâu tây view đẹp, có nhiều góc chụp ảnh sống ảo. Thích hợp cho gia đình và cặp đôi.',
  'https://example.com/sunny-farm.jpg', '$',
  'Mùa dâu từ tháng 11-4, ngoài ra chỉ có hoa và rau.'
),
(
  'Đồi Mộng Mơ', 'doi-mong-mo', 'doi-mong-mo', 'attraction', 'Tourist attraction', 'published',
  11.96200000, 108.40800000, 4.0, 5100,
  ARRAY['sunrise', 'morning', 'afternoon'],
  ARRAY['view', 'adventure', 'checkin'],
  ARRAY['couple', 'family', 'group'],
  'Khu du lịch với vườn hoa, thác nước và view toàn cảnh Đà Lạt. Điểm săn mây lý tưởng.',
  'https://example.com/doi-mong-mo.jpg', '$$',
  'Đến từ 5h sáng nếu muốn săn mây bình minh.'
),
(
  'Highlands Coffee Hồ Xuân Hương', 'highlands-coffee-ho-xuan-huong', 'highlands-coffee-ho-xuan-huong', 'cafe', 'Coffee shop', 'published',
  11.94100000, 108.44300000, 3.9, 1200,
  ARRAY['morning', 'noon', 'afternoon', 'evening'],
  ARRAY['modern', 'chill'],
  ARRAY['solo', 'friends', 'couple'],
  'Quán cafe chuỗi view hồ Xuân Hương, tiện lợi cho ai muốn ngồi làm việc hoặc nghỉ chân.',
  'https://example.com/highlands-hxh.jpg', '$$',
  'Chọn tầng 2 để có view hồ đẹp nhất.'
)
ON CONFLICT (slug) DO NOTHING;