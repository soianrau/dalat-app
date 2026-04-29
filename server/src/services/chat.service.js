import { deepseekJson, deepseekText } from './ai.service.js';
import { searchPlaces } from './search.service.js';

function extractSimpleIntent(message) {
  const lower = message.toLowerCase();
  const intent = {
    category: null,
    vibes: [],
    audience: null,
    time_slot: null,
    minRating: 0
  };

  // Vietnamese with diacritics + without diacritics
  if (/(cà phê|cafe|quán cà phê|quán cafe|ca phe|quan ca phe|coffee)/i.test(lower)) intent.category = 'cafe';
  if (/(ăn gì|nhà hàng|quán ăn|an gi|nha hang|quan an|restaurant)/i.test(lower)) intent.category = 'restaurant';
  if (/(homestay|khách sạn|khach san|hotel|nhà nghỉ|nha nghi|villa)/i.test(lower)) intent.category = 'hotel';
  if (/(quán nướng|quan nuong|bbq|lẩu|lau|nướng)/i.test(lower)) intent.category = 'restaurant';
  if (/(bar|pub|quán bar)/i.test(lower)) intent.category = 'bar';
  if (/(bánh|banh|tiệm bánh|tiem banh|bakery)/i.test(lower)) intent.category = 'bakery';

  if (/(chill|thư giãn|thu gian|yên tĩnh|yen tinh)/i.test(lower)) intent.vibes.push('chill');
  if (/(view|cảnh đẹp|canh dep|ngắm|ngam)/i.test(lower)) intent.vibes.push('view');
  if (/(checkin|check-in|chụp ảnh|chup anh|sống ảo|song ao)/i.test(lower)) intent.vibes.push('checkin');
  if (/(lãng mạn|lang man|romantic)/i.test(lower)) intent.vibes.push('romantic');
  if (/(phiêu lưu|phieu luu|adventure|mạo hiểm|mao hiem)/i.test(lower)) intent.vibes.push('adventure');

  if (/(cặp đôi|cap doi|couple|hai người|hai nguoi)/i.test(lower)) intent.audience = 'couple';
  if (/(gia đình|gia dinh|family|trẻ em|tre em)/i.test(lower)) intent.audience = 'family';
  if (/(một mình|mot minh|solo|alone)/i.test(lower)) intent.audience = 'solo';
  if (/(bạn bè|ban be|nhóm|nhom|friends|group)/i.test(lower)) intent.audience = 'friends';

  if (/(sáng|sang|buổi sáng|buoi sang|bình minh|binh minh)/i.test(lower)) intent.time_slot = 'morning';
  if (/(trưa|trua|buổi trưa|buoi trua)/i.test(lower)) intent.time_slot = 'noon';
  if (/(chiều|chieu|buổi chiều|buoi chieu)/i.test(lower)) intent.time_slot = 'afternoon';
  if (/(hoàng hôn|hoang hon|sunset)/i.test(lower)) intent.time_slot = 'sunset';
  if (/(tối|toi|buổi tối|buoi toi|đêm|dem|evening)/i.test(lower)) intent.time_slot = 'evening';

  const cheapMatch = lower.match(/(?:dưới|duoi|under)\s*(\d+)\s*k/i);
  if (cheapMatch) intent.maxBudget = Number(cheapMatch[1]) * 1000;

  const score = Number(Boolean(intent.category)) + Number(intent.vibes.length > 0) + Number(Boolean(intent.audience)) + Number(Boolean(intent.time_slot));
  return { intent, confident: score >= 1 };
}

export async function chat(message) {
  const tier1 = extractSimpleIntent(message);

  if (tier1.confident) {
    const places = await searchPlaces({
      category: tier1.intent.category,
      vibe: tier1.intent.vibes[0],
      audience: tier1.intent.audience,
      limit: 5
    });

    if (places.length > 0) {
      return {
        type: 'places',
        message: `Đây là một số địa điểm phù hợp cho bạn! 🌲`,
        places,
        suggestions: ['Quán nào gần nhất?', 'Có chỗ nào giá rẻ hơn?', 'Tối nay nên đi đâu?']
      };
    }

    // DB has no matching places – give a text reply instead of empty list
    return {
      type: 'text',
      message: `Mình chưa có dữ liệu về ${tier1.intent.category || 'địa điểm này'} trong hệ thống. Hệ thống đang được cập nhật thêm địa điểm mới mỗi ngày! 🌿`,
      places: [],
      suggestions: ['Gợi ý quán khác', 'Đà Lạt có gì vui?', 'Lịch trình 1 ngày']
    };
  }

  // For non-simple queries, try AI but with a short timeout
  try {
    const contextPlaces = await searchPlaces({ q: message, limit: 5 });

    const { text } = await deepseekText(
      'Bạn là trợ lý du lịch Đà Lạt thân thiện, tên là AI Đà Lạt. Trả lời ngắn gọn (tối đa 200 từ), hữu ích, dùng emoji phù hợp. Nếu không có thông tin từ context, hãy trả lời dựa trên kiến thức chung về Đà Lạt.',
      `Yêu cầu: ${message}\nĐịa điểm liên quan: ${JSON.stringify(contextPlaces.map(p => ({ name: p.name, category: p.category, rating: p.rating, vibe_tags: p.vibe_tags })))}`
    );

    return {
      type: contextPlaces.length > 0 ? 'places' : 'text',
      message: text,
      places: contextPlaces,
      suggestions: ['Tối ưu theo ngân sách', 'Gần trung tâm', 'Lịch trình 1 ngày']
    };
  } catch (error) {
    return {
      type: 'text',
      message: 'Xin lỗi, mình đang xử lý hơi lâu. Bạn thử hỏi cụ thể hơn nhé, ví dụ: "cafe view đẹp" hoặc "ăn gì ở Đà Lạt" 🌸',
      places: [],
      suggestions: ['☕ Cafe view đẹp', '🍜 Ăn gì ở Đà Lạt?', '🏨 Homestay giá rẻ']
    };
  }
}