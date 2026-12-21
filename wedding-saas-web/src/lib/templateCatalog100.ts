import { AmbientEffectType } from '@/components/effects/AmbientEffectsOverlay';
import { GalleryViewMode } from '@/components/invitation/GalleryLightbox';

export type DynamicLayoutArchetype =
  | 'envelope-luxury'
  | 'gate-heritage'
  | 'magazine-editorial'
  | 'arch-botanical'
  | 'royal-frame'
  | 'split-modern'
  | 'polaroid-story'
  | 'gala-dark';

export type TemplateColorTag =
  | 'red'
  | 'gold'
  | 'green'
  | 'blue'
  | 'pink'
  | 'brown'
  | 'dark'
  | 'white';

export type TemplateOrnament =
  | 'song-hy'
  | 'crown'
  | 'floral'
  | 'botanical'
  | 'heart'
  | 'sparkle'
  | 'minimal';

export interface DynamicThemePreset {
  layout: DynamicLayoutArchetype;
  ornament: TemplateOrnament;
  pageBg: string;
  cardBg: string;
  heroBg: string;
  textColor: string;
  mutedText: string;
  primaryColor: string;
  secondaryColor: string;
  borderColor: string;
  isDark?: boolean;
  fontFamily: 'Playfair Display' | 'Cormorant Garamond' | 'Lora' | 'Be Vietnam Pro';
  albumMode: GalleryViewMode;
  effect: Exclude<AmbientEffectType, 'auto'>;
  bilingual?: boolean;
  badgeText: string;
  openButtonText: string;
}

export interface MasterTemplateEntry {
  id: number;
  code: string;
  name: string;
  shortTitle: string;
  category: 'interactive' | 'traditional' | 'modern' | 'concept';
  categoryLabel: string;
  tier: 'free' | 'basic' | 'pro';
  priceVnd: number;
  colorTag: TemplateColorTag;
  previewSlug: string;
  thumbnailUrl: string;
  description: string;
  isCustomReact?: boolean;
  theme?: DynamicThemePreset;
}

// Verified high-aesthetic wedding photography pool (Unsplash CDN)
const PHOTOS = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1000&q=80',
];

const CAT_LABELS: Record<MasterTemplateEntry['category'], string> = {
  interactive: 'Hiệu ứng mở thiệp',
  traditional: 'Truyền thống VN',
  modern: 'Hiện đại / Hàn Quốc',
  concept: 'Concept độc lạ',
};

// 23 Hand-Crafted Flagship Custom React Templates
const CUSTOM_23: MasterTemplateEntry[] = [
  { id: 1, code: 'wax-seal-red', name: 'Wax Seal Red — Phong Bì Dấu Sáp Đỏ', shortTitle: 'Phong Bì Dấu Sáp Đỏ', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-wax-seal-red', thumbnailUrl: PHOTOS[0], description: 'Chạm dấu sáp đỏ mở phong bì hoàng gia cùng nhạc nền tự động.', isCustomReact: true },
  { id: 2, code: 'song-hy-curtain', name: 'Song Hỷ Khai Màn — Cửa Nhung Đỏ', shortTitle: 'Cửa Mở Song Hỷ', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-song-hy-curtain', thumbnailUrl: PHOTOS[1], description: 'Đôi cánh cửa Song Hỷ ánh kim mở ra lễ đường sang trọng.', isCustomReact: true },
  { id: 3, code: 'traditional-heritage', name: 'Triện Son Giấy Dó — Cổ Điển Việt Nam', shortTitle: 'Triện Son Giấy Dó', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'basic', priceVnd: 199000, colorTag: 'red', previewSlug: 'demo-traditional-heritage', thumbnailUrl: PHOTOS[2], description: 'Tông đỏ trầm và giấy dó truyền thống, đầy đủ lễ nghi Song Thân.', isCustomReact: true },
  { id: 4, code: 'korean-minimalist', name: 'Korean Soft Tone — Tối Giản Tạp Chí', shortTitle: 'Tối Giản Hàn Quốc', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'free', priceVnd: 0, colorTag: 'white', previewSlug: 'demo-korean-minimalist', thumbnailUrl: PHOTOS[3], description: 'Tạp chí cưới Hàn Quốc tối giản, nền trắng kem thanh lịch.', isCustomReact: true },
  { id: 5, code: 'greenery-watercolor', name: 'Greenery Botanical — Hoa Lá Sân Vườn', shortTitle: 'Greenery Sân Vườn', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'green', previewSlug: 'demo-greenery-watercolor', thumbnailUrl: PHOTOS[4], description: 'Tông xanh ô-liu & pastel dịu mát cho tiệc cưới ngoài trời.', isCustomReact: true },
  { id: 6, code: 'boarding-pass', name: 'Wedding Boarding Pass — Vé Máy Bay', shortTitle: 'Vé Máy Bay Tình Yêu', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'blue', previewSlug: 'demo-boarding-pass', thumbnailUrl: PHOTOS[5], description: 'Vé máy bay Flight LOVE2026 từ Single → Married độc lạ.', isCustomReact: true },
  { id: 7, code: 'jade-song-hy', name: 'Cơi Trầu Song Hỷ Xanh Ngọc — Tân Cổ Điển', shortTitle: 'Song Hỷ Xanh Ngọc', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'green', previewSlug: 'demo-jade-song-hy', thumbnailUrl: PHOTOS[6], description: 'Tông Xanh Ngọc Hoàng Gia phối vàng champagne, mở Ấn Ngọc Song Hỷ.', isCustomReact: true },
  { id: 8, code: 'vietnam-newspaper', name: 'The Wedding Times — Báo Hỷ Số Đặc Biệt', shortTitle: 'Báo Hỷ Đặc Biệt', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'white', previewSlug: 'demo-vietnam-newspaper', thumbnailUrl: PHOTOS[7], description: 'Trang nhất báo giấy cổ điển đưa tin chấn động về chung một nhà.', isCustomReact: true },
  { id: 9, code: 'vintage-cinema', name: 'Vintage Cinema — Poster Phim & Vé Rạp', shortTitle: 'Poster Phim Điện Ảnh', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-vintage-cinema', thumbnailUrl: PHOTOS[8], description: 'Xé vé ADMIT ONE vào rạp công chiếu bộ phim tình yêu cổ điển.', isCustomReact: true },
  { id: 10, code: 'it-git-merge', name: 'Concept IT: Git Merge Forever — IDE', shortTitle: 'Thiệp Cưới Dân IT', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-it-git-merge', thumbnailUrl: PHOTOS[9], description: 'Terminal chạy lệnh git merge --forever và git log chuyện tình.', isCustomReact: true },
  { id: 11, code: 'happy-prescription', name: 'Concept Y Tế: Đơn Thuốc Hạnh Phúc (Rx)', shortTitle: 'Đơn Thuốc Hạnh Phúc', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'green', previewSlug: 'demo-happy-prescription', thumbnailUrl: PHOTOS[2], description: 'Đơn thuốc kê liều yêu thương trọn đời kèm dấu mộc đỏ duyệt hạnh phúc.', isCustomReact: true },
  { id: 12, code: 'lifetime-task', name: 'Concept Văn Phòng: Task Chung Thân', shortTitle: 'Task Chung Thân', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'basic', priceVnd: 199000, colorTag: 'blue', previewSlug: 'demo-lifetime-task', thumbnailUrl: PHOTOS[3], description: 'Giao Task P0 Notion/Jira "Dự án Về Chung Một Nhà — No Rollback".', isCustomReact: true },
  { id: 13, code: 'concert-festival', name: 'Love Fest — Vé Concert / Festival VIP', shortTitle: 'Vé Concert VIP', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-concert-festival', thumbnailUrl: PHOTOS[10], description: 'Thẻ VIP Backstage Neon rực rỡ quét vé vào show ca nhạc của hai Headliner.', isCustomReact: true },
  { id: 14, code: 'spotify-playlist', name: 'Spotify Playlist Tình Yêu — Forever Mix', shortTitle: 'Spotify Playlist', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-spotify-playlist', thumbnailUrl: PHOTOS[11], description: 'Spotify Dark Mode bấm Play phát nhạc, thẻ Lyrics & Tracklist tình yêu.', isCustomReact: true },
  { id: 15, code: 'love-passport', name: 'Hộ Chiếu Tình Yêu — Marriage Passport', shortTitle: 'Hộ Chiếu Tình Yêu', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'blue', previewSlug: 'demo-love-passport', thumbnailUrl: PHOTOS[12], description: 'Bìa hộ chiếu xanh navy dập nhũ vàng, mã MRZ và trang đóng dấu Visa.', isCustomReact: true },
  { id: 16, code: 'social-feed', name: 'Wedstagram — Mạng Xã Hội Instagram', shortTitle: 'Instagram Feed', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'basic', priceVnd: 199000, colorTag: 'pink', previewSlug: 'demo-social-feed', thumbnailUrl: PHOTOS[0], description: 'Bài đăng Instagram & Story gắn thẻ tên khách mời, thả tim tương tác.', isCustomReact: true },
  { id: 17, code: 'nhat-binh-royal', name: 'Cổ Phục Nhật Bình — Hoàng Cung Huế', shortTitle: 'Cổ Phục Nhật Bình', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-nhat-binh-royal', thumbnailUrl: PHOTOS[1], description: 'Dải Ngũ Sắc áo Nhật Bình Triều Nguyễn & hiệu ứng Khai Ấn Phụng Thư.', isCustomReact: true },
  { id: 18, code: 'crimson-envelope-luxury', name: 'Phong Bì Đỏ Trầm & Lịch Trái Tim', shortTitle: 'Phong Bì Đỏ Trầm', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-crimson-envelope-luxury', thumbnailUrl: PHOTOS[14], description: 'Phong bì rút thiệp kem đỏ trầm chuẩn boutique kèm Lịch Trái Tim.', isCustomReact: true },
  { id: 19, code: 'mocha-brown-editorial', name: 'Nâu Trầm Cổ Điển — Mocha Retro', shortTitle: 'Nâu Trầm Mocha', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'pro', priceVnd: 349000, colorTag: 'brown', previewSlug: 'demo-mocha-brown-editorial', thumbnailUrl: PHOTOS[7], description: 'Tông Nâu Espresso & Kem Latte ấm áp, Lịch Trái Tim đậm chất Đà Lạt.', isCustomReact: true },
  { id: 20, code: 'ocean-blue-elegance', name: 'Xanh Dương Thanh Lịch — Dusty Blue', shortTitle: 'Xanh Dương Thanh Lịch', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'blue', previewSlug: 'demo-ocean-blue-elegance', thumbnailUrl: PHOTOS[5], description: 'Tông xanh pastel Something Blue thanh thoát cùng Lịch Trái Tim.', isCustomReact: true },
  { id: 21, code: 'golden-marble-luxury', name: 'Vàng Cẩm Thạch Hoàng Gia — Gold Marble', shortTitle: 'Vàng Cẩm Thạch', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'gold', previewSlug: 'demo-golden-marble-luxury', thumbnailUrl: PHOTOS[6], description: 'Vân cẩm thạch trắng viền đôi vàng champagne đẳng cấp khách sạn 5 sao.', isCustomReact: true },
  { id: 22, code: 'blush-pink-romance', name: 'Hồng Phấn Ngọt Ngào — Blush Rose', shortTitle: 'Hồng Phấn Ngọt Ngào', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'pink', previewSlug: 'demo-blush-pink-romance', thumbnailUrl: PHOTOS[3], description: 'Sắc hồng phấn pastel ngọt ngào chuẩn công chúa hiện đại & Lịch Trái Tim.', isCustomReact: true },
  { id: 23, code: 'bilingual-vi-en', name: 'Song Ngữ Việt – Anh Cao Cấp (VI | EN)', shortTitle: 'Song Ngữ Việt – Anh', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'pro', priceVnd: 349000, colorTag: 'white', previewSlug: 'demo-bilingual-vi-en', thumbnailUrl: PHOTOS[4], description: 'Chuyển đổi ngôn ngữ Tiếng Việt / English 1 chạm cho khách quốc tế.', isCustomReact: true },
];

// 77 Curated Dynamic-Engine Themes (Templates #24 -> #100)
type RawDynamicSpec = [
  code: string,
  name: string,
  category: MasterTemplateEntry['category'],
  tier: MasterTemplateEntry['tier'],
  colorTag: TemplateColorTag,
  layout: DynamicLayoutArchetype,
  ornament: TemplateOrnament,
  pageBg: string,
  cardBg: string,
  heroBg: string,
  textColor: string,
  mutedText: string,
  primaryColor: string,
  secondaryColor: string,
  borderColor: string,
  fontFamily: DynamicThemePreset['fontFamily'],
  albumMode: GalleryViewMode,
  effect: Exclude<AmbientEffectType, 'auto'>,
  badgeText: string,
  openButtonText: string,
  description: string,
  photoIdx: number,
  isDark?: boolean,
  bilingual?: boolean
];

const DYNAMIC_77_SPECS: RawDynamicSpec[] = [
  // === GROUP 1: TRUYỀN THỐNG & CỔ PHỤC VIỆT (18 mẫu: #24 - #41) ===
  ['long-phung-trinh-tuong', 'Long Phụng Trình Tường — Đỏ Vàng Son', 'traditional', 'pro', 'red', 'gate-heritage', 'song-hy', '#FAF1E4', '#FFFBF4', '#6E1117', '#381514', '#7C5848', '#8C161D', '#E3B964', '#DFC29B', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'Long Phụng Hòa Minh', 'Khai Cửa Song Hỷ', 'Họa tiết Long Phụng đỏ vàng son uy nghi, Lịch Trái Tim và lịch âm dương trang trọng.', 1],
  ['phuong-hoang-lua', 'Phượng Hoàng Lửa — Lụa Đỏ Hoàng Kim', 'traditional', 'pro', 'red', 'royal-frame', 'crown', '#FBF3E8', '#FFFDF8', '#5E0C12', '#331214', '#755346', '#9B1B22', '#EAC370', '#E2C697', 'Cormorant Garamond', 'slideshow', 'hoa-mai', 'Phượng Hoàng Cát Tường', 'Mở Thiệp Phượng Hoàng', 'Khung viền vàng kim rực rỡ trên nền lụa son đỏ đậm chất lễ cưới vương giả.', 0],
  ['gam-do-hoang-gia', 'Gấm Đỏ Hoàng Gia — Dạ Tiệc Cung Đình', 'traditional', 'pro', 'red', 'gala-dark', 'song-hy', '#28070B', '#380C12', '#1F0508', '#FBF0DC', '#DFC4A0', '#D9A74A', '#F5D89B', '#6E2A30', 'Cormorant Garamond', 'slideshow', 'hoa-mai', 'Hoàng Gia Phú Quý', 'Mở Ấn Gấm Đỏ', 'Nền gấm đỏ trầm huyền bí kết hợp chữ vàng ánh kim sang trọng bậc nhất.', 14, true],
  ['lua-dao-kinh-bac', 'Lụa Đào Kinh Bắc — Duyên Quan Họ', 'traditional', 'basic', 'pink', 'arch-botanical', 'floral', '#FFF4F5', '#FFFFFF', '#A9324C', '#3F1822', '#825560', '#B83351', '#F4B8C4', '#F1CDD5', 'Playfair Display', 'editorial', 'hoa-dao', 'Duyên Thắm Kinh Bắc', 'Mở Thiệp Lụa Đào', 'Tông hồng đào mộc mạc duyên dáng kết hợp khung vòm truyền thống Bắc Bộ.', 3],
  ['hoa-sen-ngoc-bich', 'Hoa Sen Ngọc Bích — Thanh Tao Cổ Điển', 'traditional', 'pro', 'green', 'royal-frame', 'botanical', '#EFF7F4', '#FFFFFF', '#0D4B3E', '#12312B', '#52736B', '#0F5C4C', '#DEC07C', '#C4DFD6', 'Cormorant Garamond', 'editorial', 'hoa-mai', 'Liên Hoa Cát Tường', 'Mở Thiệp Sen Ngọc', 'Cảm hứng hoa sen thuần khiết trên nền xanh ngọc bích viền vàng ánh kim.', 6],
  ['ao-tac-co-do', 'Áo Tấc Cố Đô — Trầm Ấm Kinh Kỳ', 'traditional', 'pro', 'red', 'gate-heritage', 'crown', '#F7EEE3', '#FFFBF5', '#4D1216', '#331715', '#735449', '#781A20', '#D9AD5C', '#D8C0A2', 'Cormorant Garamond', 'polaroid', 'hoa-dao', 'Cổ Phục Việt Nam', 'Mở Thiệp Cố Đô', 'Thiết kế riêng cho cặp đôi chụp ảnh Áo Tấc, Việt Phục mang hơi thở cố đô.', 2],
  ['chu-hy-phu-vang', 'Chữ Hỷ Phủ Vàng — Tân Hôn Rạng Rỡ', 'traditional', 'basic', 'gold', 'royal-frame', 'song-hy', '#FCF8EE', '#FFFFFF', '#8D641C', '#362712', '#7E6B4B', '#B07D24', '#F1D48A', '#E6D4AA', 'Playfair Display', 'editorial', 'hoa-mai', 'Song Hỷ Lâm Môn', 'Mở Thiệp Chữ Hỷ', 'Tông vàng hoàng kim rạng rỡ mang ý nghĩa phú quý, viên mãn cho đôi uyên ương.', 15],
  ['may-troi-dai-noi', 'Mây Trời Đại Nội — Lam Ngọc Hoàng Thành', 'traditional', 'pro', 'blue', 'gate-heritage', 'crown', '#EEF4F8', '#FFFFFF', '#163B59', '#142A3D', '#567085', '#1B4D75', '#DFBA6E', '#C3D7E6', 'Cormorant Garamond', 'editorial', 'hoa-mai', 'Lam Ngọc Cung Đình', 'Mở Chiếu Chỉ Lam Ngọc', 'Sắc xanh lam đại nội phối nhũ vàng cổ điển cực kỳ độc đáo và quyền quý.', 5],
  ['trau-cau-son-son', 'Trầu Cau Sơn Son — Thiếp Vàng Cổ Điển', 'traditional', 'basic', 'red', 'envelope-luxury', 'song-hy', '#FAF3EB', '#FFFDF9', '#7D171E', '#351618', '#7C5D58', '#8F1C23', '#E4BE72', '#E5D1BE', 'Playfair Display', 'editorial', 'hoa-dao', 'Miếng Trầu Nên Duyên', 'Mở Thiệp Trầu Cau', 'Rút thiệp kem từ phong bì sơn son thiếp vàng đậm hồn lễ cưới Việt.', 16],
  ['hy-su-bach-ngoc', 'Hỷ Sự Bạch Ngọc — Trắng Sứ Ánh Kim', 'traditional', 'basic', 'white', 'royal-frame', 'song-hy', '#F9F8F5', '#FFFFFF', '#4A433B', '#2B2621', '#756D64', '#9A7837', '#DFC486', '#E5DFD3', 'Cormorant Garamond', 'editorial', 'kim-tuyen', 'Bạch Ngọc Giao Duyên', 'Mở Thiệp Bạch Ngọc', 'Nền trắng sứ thanh khiết kết hợp chữ Hỷ vàng đồng tinh tế cho tiệc sang trọng.', 17],
  ['den-long-hoi-an', 'Đèn Lồng Hội An — Phố Cổ Trăng Vàng', 'traditional', 'pro', 'gold', 'gala-dark', 'floral', '#21150E', '#2F1F15', '#180E08', '#FAF0DC', '#D8BF98', '#D98A2B', '#F5CF7B', '#61422A', 'Lora', 'slideshow', 'kim-tuyen', 'Đêm Phố Cổ Hội An', 'Thắp Đèn Mở Thiệp', 'Sắc vàng hổ phách ấm áp như đêm đèn lồng phố cổ lãng mạn và giàu cảm xúc.', 8, true],
  ['to-hong-duyen-tham', 'Tơ Hồng Duyên Thắm — Nguyệt Lão Se Duyên', 'traditional', 'basic', 'red', 'arch-botanical', 'heart', '#FDF6F4', '#FFFFFF', '#981F29', '#381518', '#7D585B', '#A8222D', '#F2B8BE', '#ECD2D0', 'Lora', 'editorial', 'hoa-dao', 'Se Duyên Tơ Hồng', 'Mở Thiệp Tơ Hồng', 'Sợi chỉ đỏ tơ hồng dịu dàng cùng khung vòm thanh lịch cho lễ Vu Quy – Thành Hôn.', 0],
  ['cam-tu-cau-do', 'Cẩm Tú Cầu Đỏ — Hoa Tươi Sang Trọng', 'traditional', 'pro', 'red', 'envelope-luxury', 'floral', '#FBF4F3', '#FFFFFF', '#7B1624', '#331218', '#765359', '#941B2D', '#E8B8BE', '#E5CACD', 'Playfair Display', 'editorial', 'hoa-dao', 'Hoa Hồng Nhung Đỏ', 'Mở Thiệp Nhung Đỏ', 'Tông đỏ rượu chát lãng mạn kết hợp họa tiết hoa tươi sang trọng.', 1],
  ['lua-vang-hoang-hau', 'Lụa Vàng Hoàng Hậu — Tân Nương Quý Phái', 'traditional', 'pro', 'gold', 'envelope-luxury', 'crown', '#FBF7EE', '#FFFDF9', '#8A6320', '#332510', '#7D6A49', '#A87A28', '#F0D388', '#E5D5B3', 'Cormorant Garamond', 'editorial', 'hoa-mai', 'Hoàng Kim Duyên Phận', 'Mở Phong Bì Vàng Kim', 'Phong bì ánh kim lụa vàng cực bắt mắt, tôn vinh vẻ đẹp rạng rỡ của cô dâu.', 15],
  ['tranh-dong-ho-tan-thoi', 'Đông Hồ Tân Thời — Đám Cưới Việt Độc Đáo', 'traditional', 'pro', 'brown', 'gate-heritage', 'song-hy', '#F5ECD9', '#FBF6EB', '#6E3A1E', '#331E12', '#735845', '#8C3B1F', '#DFB164', '#DBC8A5', 'Lora', 'polaroid', 'la-thu', 'Hồn Việt Đương Đại', 'Mở Tranh Đám Cưới', 'Sắc giấy điệp vàng ấm kết hợp tông nâu đất và đỏ son đậm chất dân gian hiện đại.', 2],
  ['sen-hong-thuy-mac', 'Sen Hồng Thủy Mặc — Nét Bút Thanh Tao', 'traditional', 'basic', 'pink', 'magazine-editorial', 'floral', '#FDF7F7', '#FFFFFF', '#8D3B4C', '#341D22', '#7A5B62', '#A84459', '#EBB9C3', '#EAD5D8', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'Thủy Mặc Liên Hoa', 'Mở Thiệp Sen Hồng', 'Nền giấy trắng nhẹ chấm phá sắc sen hồng thủy mặc đầy chất thơ.', 3],
  ['gam-xanh-lam-hue', 'Gấm Xanh Lam Huế — Hoàng Thành Mộng Mơ', 'traditional', 'pro', 'blue', 'royal-frame', 'crown', '#EFF4F8', '#FFFFFF', '#183C5C', '#142B40', '#587187', '#1E4F7A', '#DFBC74', '#C6D8E8', 'Cormorant Garamond', 'slideshow', 'tuyet-roi', 'Cố Đô Lam Ngọc', 'Mở Thiệp Lam Huế', 'Tông lam gấm cố đô kết hợp khung vàng cung đình, rất hợp ảnh áo dài xanh.', 5],
  ['thu-phap-do-son', 'Thư Pháp Đỏ Son — Bách Niên Giai Lão', 'traditional', 'free', 'red', 'split-modern', 'song-hy', '#FAF5F0', '#FFFFFF', '#8B1E24', '#2E1718', '#755B5C', '#8B1E24', '#E0B873', '#E4D3C8', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'Bách Niên Giai Lão', 'Mở Thiệp Thư Pháp', 'Mẫu truyền thống miễn phí trải nghiệm: gọn gàng, trang trọng, dễ đọc cho mọi gia đình.', 14],

  // === GROUP 2: SANG TRỌNG & KHÁCH SẠN 5 SAO (15 mẫu: #42 - #56) ===
  ['champagne-gala-night', 'Champagne Gala Night — Tiệc Đêm 5 Sao', 'interactive', 'pro', 'dark', 'gala-dark', 'sparkle', '#12100E', '#1E1A16', '#0A0908', '#FBF3E4', '#C9B89D', '#D6AF62', '#F4DB9E', '#3D3428', 'Playfair Display', 'slideshow', 'kim-tuyen', 'Black Tie Gala', 'Bước Vào Dạ Tiệc', 'Đêm tiệc champagne đen tuyền và ánh vàng kim lấp lánh chuẩn khách sạn 5 sao.', 10, true],
  ['dem-tiec-sao-vang', 'Đêm Tiệc Sao Vàng — Starry Midnight', 'interactive', 'pro', 'dark', 'gala-dark', 'sparkle', '#0B1020', '#141C33', '#070B17', '#F2F6FF', '#A7B6D6', '#E5C158', '#93C5FD', '#28365A', 'Cormorant Garamond', 'slideshow', 'kim-tuyen', 'Starry Night Wedding', 'Mở Bầu Trời Sao', 'Nền đêm xanh thẳm điểm xuyết ánh sao vàng rực rỡ đầy lãng mạn.', 12, true],
  ['ngoc-trai-den-quyen-quy', 'Ngọc Trai Đen — Black Pearl Couture', 'modern', 'pro', 'dark', 'gala-dark', 'crown', '#141416', '#202024', '#0B0B0D', '#F5F5F7', '#A8A8B3', '#E0C080', '#D4D4D8', '#34343B', 'Playfair Display', 'editorial', 'tuyet-roi', 'Haute Couture', 'Mở Thiệp Ngọc Trai', 'Phong cách thời trang cao cấp đen tuyền – bạch kim tối giản mà quyền lực.', 8, true],
  ['pha-le-tuyet-trang', 'Pha Lê Tuyết Trắng — Crystal Winter', 'modern', 'pro', 'white', 'royal-frame', 'sparkle', '#F6F9FC', '#FFFFFF', '#354F6B', '#1C2D40', '#647C94', '#3B648E', '#BFD8F2', '#D9E6F2', 'Playfair Display', 'editorial', 'tuyet-roi', 'Winter Crystal Gala', 'Mở Thiệp Pha Lê', 'Trong trẻo như pha lê tuyết trắng với hiệu ứng bông tuyết rơi tinh khôi.', 17],
  ['nhung-do-burgundy', 'Nhung Đỏ Burgundy — Đẳng Cấp Ballroom', 'interactive', 'pro', 'red', 'envelope-luxury', 'crown', '#F8F2F1', '#FFFFFF', '#590F1A', '#2B1014', '#705156', '#6B1320', '#E0B974', '#E0CDCE', 'Cormorant Garamond', 'slideshow', 'hoa-dao', 'Burgundy Velvet', 'Mở Phong Bì Nhung', 'Sắc đỏ burgundy trầm sâu cực sang cho tiệc ballroom lung linh ánh đèn.', 0],
  ['da-cam-thach-xanh', 'Cẩm Thạch Xanh Lục — Emerald Marble', 'modern', 'pro', 'green', 'royal-frame', 'crown', '#F1F7F4', '#FFFFFF', '#134A3C', '#142E27', '#537369', '#165E4C', '#D8B36A', '#CBE0D7', 'Playfair Display', 'editorial', 'kim-tuyen', 'Emerald Luxury', 'Mở Thiệp Lục Bảo', 'Vân cẩm thạch xanh lục bảo quý phái phối viền vàng đồng sang trọng.', 6],
  ['hoang-hon-pha-le', 'Hoàng Hôn Pha Lê — Rose Gold Sunset', 'modern', 'pro', 'pink', 'envelope-luxury', 'sparkle', '#FDF6F3', '#FFFFFF', '#9E5358', '#3B2022', '#826163', '#B86268', '#F2C7B8', '#ECD6D2', 'Playfair Display', 'editorial', 'kim-tuyen', 'Rose Gold Elegance', 'Mở Thiệp Rose Gold', 'Tông vàng hồng Rose Gold ngọt ngào pha nét sang trọng hiện đại.', 15],
  ['kim-cuong-anh-bac', 'Kim Cương Ánh Bạc — Platinum Diamond', 'modern', 'basic', 'white', 'split-modern', 'sparkle', '#F7F8FA', '#FFFFFF', '#3B4252', '#1F2430', '#667085', '#475467', '#CBD5E1', '#E2E8F0', 'Playfair Display', 'editorial', 'tuyet-roi', 'Platinum Edition', 'Mở Thiệp Bạch Kim', 'Sắc trắng bạc tinh khôi, đường nét mảnh như trang sức kim cương.', 16],
  ['lau-dai-co-tich', 'Lâu Đài Cổ Tích — Fairytale Castle', 'interactive', 'pro', 'pink', 'arch-botanical', 'crown', '#FCF5F8', '#FFFFFF', '#7E3757', '#381B29', '#7C5A6A', '#9E426C', '#EBC1D4', '#EDD2DF', 'Cormorant Garamond', 'polaroid', 'trai-tim', 'Once Upon A Time', 'Mở Cổ Tích Tình Yêu', 'Khung vòm lâu đài mộng mơ như bước ra từ câu chuyện cổ tích lãng mạn.', 3],
  ['da-tiec-paris', 'Dạ Tiệc Paris — Champs-Élysées Chic', 'modern', 'pro', 'gold', 'magazine-editorial', 'sparkle', '#FAF7F2', '#FFFFFF', '#3D3226', '#262019', '#706354', '#9A743B', '#E3C58D', '#E6DCCD', 'Playfair Display', 'editorial', 'kim-tuyen', 'Parisian Chic', 'Mở Thiệp Paris', 'Phong cách tiểu thư Paris thanh lịch với chữ serif mảnh và tông vàng sâm panh.', 14],
  ['tham-do-long-lay', 'Thảm Đỏ Lộng Lẫy — Red Carpet Premiere', 'interactive', 'pro', 'red', 'gala-dark', 'crown', '#1C090C', '#2B0F14', '#130507', '#FAF0E6', '#D4B7B0', '#C92A38', '#F0C875', '#5C222A', 'Playfair Display', 'slideshow', 'kim-tuyen', 'VIP Red Carpet', 'Mở Thiệp Thảm Đỏ', 'Ánh đèn thảm đỏ sang trọng rực rỡ dành cho tiệc cưới quy mô lớn.', 1, true],
  ['anh-nen-hoang-gia', 'Ánh Nến Hoàng Gia — Candlelight Dinner', 'modern', 'pro', 'brown', 'gala-dark', 'sparkle', '#1C1510', '#292018', '#140E0A', '#FBF2E6', '#CCB9A1', '#D49B54', '#F3D49C', '#4A392B', 'Lora', 'slideshow', 'kim-tuyen', 'Candlelight Romance', 'Thắp Nến Chung Đôi', 'Ánh nến vàng ấm áp cho tiệc cưới thân mật sang trọng buổi tối.', 8, true],
  ['bach-kim-toi-gian', 'Bạch Kim Tối Giản — Quiet Luxury', 'modern', 'pro', 'white', 'magazine-editorial', 'minimal', '#FAF9F7', '#FFFFFF', '#262626', '#171717', '#666666', '#404040', '#D4D4D4', '#E5E5E5', 'Playfair Display', 'editorial', 'tuyet-roi', 'Quiet Luxury', 'Mở Thiệp Quiet Luxury', 'Sang trọng thầm lặng chuẩn phong cách giới thượng lưu châu Âu.', 7],
  ['khuc-nhac-ballroom', 'Khúc Nhạc Ballroom — Golden Waltz', 'interactive', 'pro', 'gold', 'gate-heritage', 'crown', '#FBF8F1', '#FFFFFF', '#5C441E', '#2E2210', '#786548', '#A67C2E', '#E9CB82', '#E5D6B5', 'Cormorant Garamond', 'slideshow', 'kim-tuyen', 'Golden Waltz', 'Mở Cửa Ballroom', 'Hiệu ứng mở đôi cánh cửa bước vào điệu van hoàng kim lộng lẫy.', 6],
  ['huyen-bi-emerald-night', 'Huyền Bí Emerald Night — Đêm Lục Bảo', 'modern', 'pro', 'green', 'gala-dark', 'sparkle', '#081C17', '#102B24', '#05130F', '#ECF7F3', '#9EC4B8', '#22A07B', '#E5C484', '#1F4B3E', 'Cormorant Garamond', 'slideshow', 'kim-tuyen', 'Emerald Night', 'Mở Đêm Lục Bảo', 'Sắc xanh lục bảo đêm sâu huyền bí phối ánh vàng cực kỳ cuốn hút.', 4, true],

  // === GROUP 3: HIỆN ĐẠI, HÀN QUỐC & TỐI GIẢN (16 mẫu: #57 - #72) ===
  ['seoul-morning-ivory', 'Seoul Morning Ivory — Tinh Khôi Sáng Sớm', 'modern', 'free', 'white', 'magazine-editorial', 'minimal', '#FDFCFA', '#FFFFFF', '#4D453F', '#292522', '#78716C', '#6E5E53', '#D6CEC7', '#EAE5DF', 'Playfair Display', 'editorial', 'tuyet-roi', 'Seoul Edition', 'Mở Thiệp Seoul', 'Mẫu miễn phí phong cách studio Seoul: trắng ngà tinh khôi, ảnh lớn sắc nét.', 3],
  ['jeju-sunset-pastel', 'Jeju Sunset Pastel — Hoàng Hôn Đảo Ngọc', 'modern', 'basic', 'pink', 'arch-botanical', 'floral', '#FFF7F4', '#FFFFFF', '#B56357', '#3D2420', '#856560', '#C96D5E', '#F5C4B8', '#F0D9D2', 'Lora', 'editorial', 'hoa-dao', 'Jeju Sunset', 'Mở Thiệp Jeju', 'Sắc cam đào pastel nhẹ nhàng như buổi chiều hoàng hôn đảo Jeju.', 15],
  ['minimalist-sand-beige', 'Minimalist Sand Beige — Cát Mịn Tối Giản', 'modern', 'basic', 'brown', 'split-modern', 'minimal', '#F6F2EC', '#FCFBF8', '#6B5A49', '#2E261E', '#7C6E60', '#876F58', '#D9C8B6', '#E5DDD2', 'Be Vietnam Pro', 'editorial', 'la-thu', 'Sand Beige', 'Mở Thiệp Beige', 'Bảng màu cát be tối giản đang dẫn đầu xu hướng thiệp cưới 2026.', 7],
  ['tap-chi-vogue-trang', 'Tạp Chí Vogue Trắng — Editorial Issue', 'modern', 'pro', 'white', 'magazine-editorial', 'minimal', '#FFFFFF', '#FAFAFA', '#18181B', '#09090B', '#52525B', '#18181B', '#A1A1AA', '#E4E4E7', 'Playfair Display', 'editorial', 'kim-tuyen', 'Wedding Vogue Issue', 'Đọc Ấn Bản Cưới', 'Trình bày như bìa tạp chí thời trang Vogue siêu thời thượng.', 9],
  ['kem-sua-vanilla', 'Kem Sữa Vanilla — Ngọt Ngào Thanh Khiết', 'modern', 'free', 'gold', 'envelope-luxury', 'heart', '#FCF9F2', '#FFFFFF', '#8D7355', '#362C22', '#7D7062', '#9C7E58', '#E5D3B8', '#EAE0D0', 'Lora', 'editorial', 'hoa-dao', 'Vanilla Cream', 'Mở Thiệp Kem Sữa', 'Màu kem sữa dịu mắt, cảm giác ấm áp tinh tế và rất dễ đọc.', 16],
  ['xam-khoi-thanh-lich', 'Xám Khói Thanh Lịch — Misty Grey Modern', 'modern', 'basic', 'white', 'split-modern', 'minimal', '#F4F5F7', '#FFFFFF', '#3F4756', '#1F242D', '#667085', '#4B5565', '#CBD5E1', '#DFE3EA', 'Be Vietnam Pro', 'editorial', 'tuyet-roi', 'Misty Grey', 'Mở Thiệp Hiện Đại', 'Sắc xám khói chuẩn kiến trúc hiện đại cho cặp đôi thích sự gọn gàng.', 17],
  ['linen-moc-mac', 'Linen Mộc Mạc — Vải Lanh Tự Nhiên', 'modern', 'basic', 'brown', 'arch-botanical', 'botanical', '#F5F0E8', '#FBF8F3', '#6D5D4B', '#332B23', '#7A6E61', '#7A6650', '#D7C7B2', '#E3D9CA', 'Lora', 'polaroid', 'la-thu', 'Natural Linen', 'Mở Thiệp Vải Lanh', 'Cảm hứng chất liệu vải lanh mộc mạc, gần gũi và tinh tế.', 4],
  ['monochrome-den-trang', 'Monochrome Đen Trắng — Nghệ Thuật Timeless', 'modern', 'pro', 'dark', 'magazine-editorial', 'minimal', '#F8F8F8', '#FFFFFF', '#111111', '#111111', '#595959', '#171717', '#A3A3A3', '#DCDCDC', 'Playfair Display', 'slideshow', 'tuyet-roi', 'Timeless Monochrome', 'Mở Thiệp Đen Trắng', 'Tối giản 2 sắc đen – trắng không bao giờ lỗi mốt, tôn trọn ảnh studio nghệ thuật.', 8],
  ['anh-sang-binh-minh', 'Ánh Sáng Bình Minh — Sunrise Glow', 'modern', 'basic', 'gold', 'arch-botanical', 'sparkle', '#FFFBF2', '#FFFFFF', '#B0722A', '#3B2814', '#856B4E', '#C47D2C', '#F6D69B', '#EFE0C4', 'Playfair Display', 'editorial', 'kim-tuyen', 'Morning Sunrise', 'Đón Bình Minh', 'Ánh nắng mai dịu ngọt tượng trưng cho khởi đầu mới rạng rỡ.', 15],
  ['nang-mai-studio', 'Nắng Mai Studio — Korean Light Tone', 'modern', 'free', 'white', 'polaroid-story', 'heart', '#FCFBF8', '#FFFFFF', '#7B6859', '#2E2722', '#7D7269', '#8E735E', '#E3D4C6', '#EAE3DC', 'Lora', 'polaroid', 'hoa-dao', 'Korean Light Studio', 'Mở Album Nắng Mai', 'Phong cách ảnh Polaroid Hàn Quốc nhẹ nhàng, ngọt ngào.', 3],
  ['cafe-sua-sai-gon', 'Cà Phê Sữa Sài Gòn — Ấm Áp Hiện Đại', 'modern', 'basic', 'brown', 'envelope-luxury', 'heart', '#F6EFE8', '#FFFDFB', '#6B442A', '#301E13', '#785E4E', '#7D4E2D', '#DFBEA1', '#E5D4C5', 'Be Vietnam Pro', 'polaroid', 'la-thu', 'Saigon Latte', 'Mở Thiệp Cà Phê Sữa', 'Tông màu cà phê sữa thân quen, hiện đại và trẻ trung cho cặp đôi thành thị.', 7],
  ['lua-trang-tinh-khoi', 'Lụa Trắng Tinh Khôi — Pure Silk Ivory', 'modern', 'basic', 'white', 'royal-frame', 'heart', '#FAFAFA', '#FFFFFF', '#59514B', '#262320', '#736C66', '#8A7360', '#DDD3CA', '#E8E3DE', 'Cormorant Garamond', 'editorial', 'tuyet-roi', 'Pure White Silk', 'Mở Thiệp Lụa Trắng', 'Tinh khôi như tà váy cưới lụa trắng với đường viền tinh xảo.', 14],
  ['khoi-lam-chieu', 'Khói Lam Chiều — Slate Blue Minimal', 'modern', 'basic', 'blue', 'split-modern', 'minimal', '#F2F5F8', '#FFFFFF', '#354F6B', '#1D2B3A', '#5E7287', '#3E5E80', '#BACFE3', '#D9E3ED', 'Be Vietnam Pro', 'editorial', 'tuyet-roi', 'Slate Minimal', 'Mở Thiệp Lam Chiều', 'Sắc xanh khói hiện đại, bố cục mạch lạc rõ ràng trên mọi điện thoại.', 5],
  ['caramel-am-ap', 'Caramel Ấm Áp — Warm Honey Editorial', 'modern', 'pro', 'brown', 'magazine-editorial', 'sparkle', '#FAF3EC', '#FFFFFF', '#874D28', '#331E11', '#7A5D4B', '#A35C2E', '#ECC39E', '#E8D5C5', 'Playfair Display', 'editorial', 'la-thu', 'Warm Caramel', 'Mở Thiệp Caramel', 'Gam caramel mật ong cực sang cho ảnh cưới ngoại cảnh chiều tà.', 16],
  ['gom-su-trang-nga', 'Gốm Sứ Trắng Ngà — Ceramic Artisan', 'modern', 'basic', 'white', 'arch-botanical', 'minimal', '#F7F5F0', '#FFFFFF', '#5C544B', '#2B2723', '#756E66', '#736558', '#D9CFC4', '#E5DFD7', 'Lora', 'editorial', 'hoa-dao', 'Artisan Ceramic', 'Mở Thiệp Gốm Sứ', 'Nét đẹp thủ công tối giản tông trắng ngà và nâu đá tự nhiên.', 2],
  ['thanh-xuan-trong-veo', 'Thanh Xuân Trong Veo — Pastel Sky', 'modern', 'free', 'blue', 'polaroid-story', 'heart', '#F3F8FD', '#FFFFFF', '#3A6EA5', '#1C334D', '#5F7C9B', '#3B82C4', '#B9D8F7', '#D6E6F7', 'Be Vietnam Pro', 'polaroid', 'trai-tim', 'Youthful Sky', 'Mở Thiệp Thanh Xuân', 'Màu xanh trời trong veo tươi trẻ, miễn phí tạo nhanh cho cặp đôi Gen Z.', 5],

  // === GROUP 4: HOA LÁ, ĐÀ LẠT & SÂN VƯỜN (14 mẫu: #73 - #86) ===
  ['rung-thong-da-lat', 'Rừng Thông Đà Lạt — Pine Forest Mist', 'modern', 'pro', 'green', 'arch-botanical', 'botanical', '#EFF5F0', '#FFFFFF', '#264734', '#1A3024', '#567363', '#2E5940', '#BBD6C4', '#CFE0D4', 'Lora', 'slideshow', 'la-thu', 'Dalat Pine Forest', 'Mở Thiệp Đà Lạt', 'Xanh rừng thông sương sớm Đà Lạt cực thơ cho đám cưới ngoại cảnh.', 4],
  ['cam-tu-cau-xanh', 'Cẩm Tú Cầu Xanh — Hydrangea Garden', 'modern', 'pro', 'blue', 'arch-botanical', 'floral', '#F0F6FC', '#FFFFFF', '#3B6491', '#1D334A', '#5D7996', '#4674A8', '#BED6F2', '#D4E4F5', 'Playfair Display', 'editorial', 'hoa-dao', 'Blue Hydrangea', 'Mở Vườn Cẩm Tú Cầu', 'Sắc hoa cẩm tú cầu xanh dịu ngọt, tươi mát và mộng mơ.', 5],
  ['oai-huong-lavender', 'Oải Hương Lavender — Cánh Đồng Tím', 'modern', 'pro', 'pink', 'arch-botanical', 'floral', '#F7F3FB', '#FFFFFF', '#5E3B82', '#2D1C40', '#705A8A', '#734AA1', '#D5BFEF', '#E2D4F2', 'Playfair Display', 'editorial', 'hoa-dao', 'Lavender Dream', 'Mở Thiệp Oải Hương', 'Sắc tím oải hương Provence lãng mạn, thủy chung và khác biệt.', 15],
  ['vuon-hong-anh-quoc', 'Vườn Hồng Anh Quốc — English Rose Garden', 'modern', 'pro', 'pink', 'royal-frame', 'floral', '#FDF4F6', '#FFFFFF', '#8F314C', '#3A1822', '#7E5461', '#AD3B5B', '#F0BAC8', '#EDD0D8', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'English Rose', 'Mở Vườn Hồng', 'Cảm hứng tiệc trà vườn hồng quý tộc Anh với khung hoa tinh tế.', 3],
  ['hoa-baby-trang-muot', 'Hoa Baby Trắng Muốt — Baby Breath Pure', 'modern', 'basic', 'white', 'arch-botanical', 'floral', '#FAFBF9', '#FFFFFF', '#5C6B5E', '#263028', '#6B7A6D', '#6D8270', '#D0DDD2', '#E2EAE3', 'Lora', 'editorial', 'tuyet-roi', 'Baby Breath', 'Mở Thiệp Hoa Baby', 'Nhẹ nhàng, trong trẻo như bó hoa baby trắng tinh khôi trên tay cô dâu.', 17],
  ['la-o-liu-dia-trung-hai', 'Lá Ô-Liu Địa Trung Hải — Olive Grove', 'modern', 'basic', 'green', 'envelope-luxury', 'botanical', '#F4F7F1', '#FFFFFF', '#465C3B', '#24301E', '#627359', '#536E46', '#C8D9BD', '#DAE5D2', 'Playfair Display', 'editorial', 'la-thu', 'Mediterranean Olive', 'Mở Thiệp Ô-Liu', 'Phong bì xanh ô-liu Địa Trung Hải thanh tao cho tiệc ngoài trời.', 4],
  ['hoang-hon-bien-phu-quoc', 'Hoàng Hôn Biển Phú Quốc — Sunset Beach', 'modern', 'pro', 'gold', 'magazine-editorial', 'sparkle', '#FFF7F0', '#FFFFFF', '#B55B34', '#3B2014', '#856050', '#D16A3D', '#F7C9A6', '#F2DAC9', 'Playfair Display', 'slideshow', 'kim-tuyen', 'Beach Sunset Wedding', 'Mở Hoàng Hôn Biển', 'Sắc cam hoàng hôn biển đảo ấm nồng cho destination wedding rực rỡ.', 12],
  ['cat-trang-bien-xanh', 'Cát Trắng Biển Xanh — Coastal Breeze', 'modern', 'basic', 'blue', 'split-modern', 'botanical', '#F0F9FA', '#FFFFFF', '#1E6478', '#153842', '#527B87', '#207C96', '#B3E2ED', '#D0ECF2', 'Be Vietnam Pro', 'editorial', 'tuyet-roi', 'Coastal Wedding', 'Mở Thiệp Biển Xanh', 'Gió biển xanh ngọc bích tươi mát, thoáng đãng cho tiệc cưới bãi biển.', 16],
  ['hoa-huong-duong-ruc-ro', 'Hoa Hướng Dương — Sunflower Sunshine', 'modern', 'basic', 'gold', 'arch-botanical', 'floral', '#FFFDF2', '#FFFFFF', '#B57B14', '#3B290A', '#826C44', '#D49117', '#FBE08C', '#F2E4B6', 'Be Vietnam Pro', 'polaroid', 'hoa-mai', 'Sunflower Joy', 'Mở Thiệp Hướng Dương', 'Sắc vàng hướng dương rạng ngời tràn đầy năng lượng tích cực.', 15],
  ['vuon-xuan-sakura', 'Vườn Xuân Sakura — Hoa Anh Đào Nhật Bản', 'interactive', 'pro', 'pink', 'envelope-luxury', 'floral', '#FFF5F8', '#FFFFFF', '#B84A6E', '#3D1925', '#875867', '#D1567F', '#F9C5D7', '#F4D5DF', 'Playfair Display', 'editorial', 'hoa-dao', 'Sakura Blossom', 'Mở Vườn Hoa Anh Đào', 'Hiệu ứng cánh hoa anh đào hồng rơi lả tả đầy thơ mộng kiểu Nhật.', 3],
  ['hoa-mau-don-phan', 'Hoa Mẫu Đơn Phấn — Peony Elegance', 'modern', 'pro', 'pink', 'royal-frame', 'floral', '#FCF4F6', '#FFFFFF', '#9E3E5B', '#3B1924', '#825664', '#BA496B', '#F2BDD0', '#EED1DA', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'Royal Peony', 'Mở Thiệp Mẫu Đơn', 'Hoa mẫu đơn tượng trưng cho hạnh phúc viên mãn và sắc đẹp kiêu sa.', 0],
  ['doi-co-hong-mong-mo', 'Đồi Cỏ Hồng Mộng Mơ — Dreamy Meadow', 'modern', 'basic', 'pink', 'polaroid-story', 'heart', '#FDF6F8', '#FFFFFF', '#9C4E68', '#381C26', '#7F5C68', '#B85D7B', '#F0C4D4', '#EDD5DE', 'Lora', 'polaroid', 'hoa-dao', 'Pink Meadow', 'Mở Đồi Cỏ Hồng', 'Lãng mạn như đồi cỏ hồng Đà Lạt trong buổi sớm tinh mơ.', 14],
  ['mua-thu-ha-noi', 'Mùa Thu Hà Nội — Nắng Vàng Hoa Sữa', 'modern', 'pro', 'brown', 'polaroid-story', 'botanical', '#FAF4EA', '#FFFFFF', '#8F4D22', '#362012', '#7D604D', '#AD5E2A', '#ECC49B', '#E8D8C3', 'Lora', 'slideshow', 'la-thu', 'Hanoi Autumn', 'Mở Mùa Thu Hà Nội', 'Lá vàng rơi nhẹ cùng gam màu thu Hà Nội sâu lắng và trữ tình.', 7],
  ['suong-som-sapa', 'Sương Sớm Sapa — Mây Trắng Núi Rừng', 'modern', 'basic', 'green', 'magazine-editorial', 'botanical', '#F2F6F4', '#FFFFFF', '#2F5246', '#1B2E28', '#5B736B', '#3A6657', '#BFD6CE', '#D4E3DD', 'Playfair Display', 'editorial', 'tuyet-roi', 'Misty Sapa', 'Mở Thiệp Sapa', 'Nền xanh sương mù tinh khôi hòa cùng tuyết nhẹ lãng mạn.', 4],

  // === GROUP 5: HIỆU ỨNG MỞ THIỆP & CONCEPT SÁNG TẠO (14 mẫu: #87 - #100) ===
  ['phong-bi-tim-oai-huong', 'Phong Bì Tím Oải Hương — Violet Seal', 'interactive', 'pro', 'pink', 'envelope-luxury', 'heart', '#F8F4FC', '#FFFFFF', '#643B8A', '#2B193D', '#70588A', '#7B49A8', '#D9C2F2', '#E4D5F5', 'Playfair Display', 'editorial', 'hoa-dao', 'Violet Envelope', 'Mở Phong Bì Tím', 'Phong bì rút thiệp màu tím oải hương dịu dàng đầy chất thơ.', 15],
  ['phong-bi-xanh-bac-ha', 'Phong Bì Xanh Bạc Hà — Mint Fresh Seal', 'interactive', 'basic', 'green', 'envelope-luxury', 'botanical', '#F0FAF7', '#FFFFFF', '#1E6B5C', '#143831', '#517A71', '#23826F', '#B6E6DA', '#D0EDE6', 'Be Vietnam Pro', 'editorial', 'hoa-dao', 'Mint Envelope', 'Mở Phong Bì Bạc Hà', 'Phong bì xanh bạc hà tươi mát, trẻ trung và cực kỳ nổi bật.', 4],
  ['phong-bi-vang-dong', 'Phong Bì Vàng Đồng — Antique Brass Seal', 'interactive', 'pro', 'gold', 'envelope-luxury', 'crown', '#FAF5EB', '#FFFDF8', '#785622', '#302310', '#786549', '#996D2B', '#E8CB8B', '#E5D5B5', 'Cormorant Garamond', 'editorial', 'kim-tuyen', 'Antique Brass', 'Mở Phong Bì Vàng Đồng', 'Tông vàng đồng cổ điển tinh xảo như thiệp mời quý tộc châu Âu.', 6],
  ['rem-nhung-xanh-navy', 'Rèm Nhung Xanh Navy — Midnight Velvet Gate', 'interactive', 'pro', 'blue', 'gate-heritage', 'sparkle', '#EFF3F8', '#FFFFFF', '#142642', '#122036', '#566982', '#1C355E', '#E3C27A', '#C8D4E6', 'Playfair Display', 'slideshow', 'kim-tuyen', 'Midnight Velvet', 'Khai Màn Xanh Navy', 'Mở cánh cửa nhung xanh navy ánh kim đầy sang trọng và huyền bí.', 12],
  ['cua-vom-chau-au', 'Cửa Vòm Châu Âu — European Arch Gate', 'interactive', 'pro', 'white', 'gate-heritage', 'crown', '#F8F6F2', '#FFFFFF', '#4D4238', '#29231E', '#756A60', '#8C7051', '#DEC9AD', '#E5DDD2', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'European Arch', 'Mở Cửa Vòm Cổ Điển', 'Kiến trúc vòm cổ điển châu Âu thanh lịch cho đám cưới phong cách Tây.', 14],
  ['thu-tay-co-dien-1990', 'Thư Tay Cổ Điển 1990 — Love Letter', 'concept', 'basic', 'brown', 'polaroid-story', 'heart', '#F7F0E4', '#FFFDF7', '#734B2D', '#332215', '#78604E', '#8F5B36', '#E3C4A3', '#E3D4BE', 'Lora', 'polaroid', 'la-thu', 'Love Letter 1990', 'Mở Bức Thư Tình', 'Cảm hứng lá thư tình viết tay thập niên 90 đầy hoài niệm ấm áp.', 8],
  ['buu-thiep-paris-postcard', 'Bưu Thiếp Paris — Vintage Postcard', 'concept', 'pro', 'gold', 'polaroid-story', 'sparkle', '#FAF5EC', '#FFFDF8', '#705136', '#2E2218', '#756252', '#9C6D44', '#E6C69E', '#E3D5C1', 'Playfair Display', 'polaroid', 'la-thu', 'Postcard From Paris', 'Mở Bưu Thiếp Cưới', 'Thiết kế như tấm bưu thiếp gửi từ kinh đô ánh sáng Paris.', 12],
  ['album-phim-35mm-kodak', 'Album Phim 35mm — Kodak Film Roll', 'concept', 'pro', 'dark', 'gala-dark', 'sparkle', '#171512', '#24201B', '#0E0D0B', '#F8F1E3', '#BFB39D', '#E5A93B', '#F7D37C', '#453D32', 'Lora', 'slideshow', 'kim-tuyen', '35mm Film Memory', 'Cuộn Phim Kỷ Niệm', 'Màu phim nhựa 35mm cổ điển đi kèm trình chiếu Ken-Burns cực nghệ.', 8, true],
  ['ky-uc-thanh-xuan-polaroid', 'Ký Ức Thanh Xuân — Scrapbook Polaroid', 'concept', 'basic', 'pink', 'polaroid-story', 'heart', '#FFF6F9', '#FFFFFF', '#B54B6B', '#3B1924', '#855A67', '#CC5679', '#F5C2D3', '#F0D3DD', 'Be Vietnam Pro', 'polaroid', 'trai-tim', 'Scrapbook Memories', 'Mở Sổ Ký Ức', 'Nhật ký ảnh dán Polaroid lật tay từng trang siêu dễ thương.', 3],
  ['ban-do-hanh-trinh-yeu', 'Bản Đồ Hành Trình Yêu — Travel Atlas', 'concept', 'pro', 'blue', 'split-modern', 'sparkle', '#F1F6FA', '#FFFFFF', '#1E4769', '#152E42', '#56728A', '#265B87', '#BAD6EC', '#D2E2F0', 'Be Vietnam Pro', 'polaroid', 'tuyet-roi', 'Love Journey Atlas', 'Khám Phá Hành Trình', 'Hành trình từ lần đầu gặp gỡ đến điểm dừng chân hạnh phúc.', 5],
  ['cuon-sach-chuyen-tinh', 'Cuốn Sách Chuyện Tình — Chapter One', 'concept', 'basic', 'white', 'magazine-editorial', 'heart', '#FBF9F4', '#FFFFFF', '#4A3E35', '#29221D', '#756960', '#7D634E', '#DFCDBA', '#E8E0D5', 'Lora', 'editorial', 'la-thu', 'Chapter One: Forever', 'Mở Chương Đầu Tiên', 'Mở ra chương mới của cuốn tiểu thuyết tình yêu đẹp nhất đời bạn.', 2],
  ['da-khuc-violin-dem', 'Dạ Khúc Violin Đêm — Nocturne Symphony', 'concept', 'pro', 'dark', 'gala-dark', 'sparkle', '#110D1C', '#1C162E', '#090710', '#F4F0FF', '#B5A8D4', '#A855F7', '#E9D5FF', '#352A54', 'Cormorant Garamond', 'slideshow', 'kim-tuyen', 'Midnight Nocturne', 'Nghe Dạ Khúc Cưới', 'Giai điệu giao hưởng tím huyền bí cho cặp đôi yêu âm nhạc cổ điển.', 11, true],
  ['sao-bang-nguyen-uoc', 'Sao Băng Nguyện Ước — Shooting Star', 'concept', 'pro', 'dark', 'gala-dark', 'sparkle', '#091224', '#12203D', '#050B17', '#F0F6FF', '#9FB5D6', '#38BDF8', '#FDE047', '#233A66', 'Playfair Display', 'slideshow', 'tuyet-roi', 'Wish Upon A Star', 'Mở Điều Ước Sao Băng', 'Đêm sao băng lấp lánh mang theo lời nguyện ước trăm năm.', 10, true],
  ['song-ngu-hoang-gia-vi-en', 'Song Ngữ Hoàng Gia — Royal Bilingual VI/EN', 'traditional', 'pro', 'gold', 'royal-frame', 'crown', '#FBF8F1', '#FFFFFF', '#6E141B', '#2E1A18', '#786058', '#8C1B24', '#DFBA6E', '#E3D1AE', 'Cormorant Garamond', 'editorial', 'hoa-mai', 'Royal Bilingual VI • EN', 'Mở Thiệp / Open Card', 'Thiệp cưới hoàng gia đỏ vàng tích hợp nút đổi Song ngữ Việt – Anh tức thì.', 6, false, true],
];

const ARCHETYPE_ALBUM_MODES: Record<DynamicLayoutArchetype, GalleryViewMode[]> = {
  'gate-heritage': ['flipbook', 'accordion'],
  'envelope-luxury': ['coverflow', 'flipbook', 'heart-mosaic'],
  'gala-dark': ['marquee', 'coverflow', 'slideshow'],
  'arch-botanical': ['heart-mosaic', 'accordion', 'coverflow'],
  'royal-frame': ['flipbook', 'coverflow', 'accordion'],
  'magazine-editorial': ['accordion', 'marquee', 'editorial'],
  'polaroid-story': ['polaroid', 'heart-mosaic', 'flipbook'],
  'split-modern': ['coverflow', 'marquee', 'accordion'],
};

const DYNAMIC_77: MasterTemplateEntry[] = DYNAMIC_77_SPECS.map((s, idx) => {
  const [
    code,
    name,
    category,
    tier,
    colorTag,
    layout,
    ornament,
    pageBg,
    cardBg,
    heroBg,
    textColor,
    mutedText,
    primaryColor,
    secondaryColor,
    borderColor,
    fontFamily,
    _baseAlbumMode,
    effect,
    badgeText,
    openButtonText,
    description,
    photoIdx,
    isDark,
    bilingual,
  ] = s;

  const archetypeModes = ARCHETYPE_ALBUM_MODES[layout];
  const albumMode: GalleryViewMode = archetypeModes[idx % archetypeModes.length] || _baseAlbumMode;

  return {
    id: 24 + idx,
    code,
    name,
    shortTitle: name.split('—')[0].trim(),
    category,
    categoryLabel: CAT_LABELS[category],
    tier,
    priceVnd: tier === 'free' ? 0 : tier === 'basic' ? 199000 : 349000,
    colorTag,
    previewSlug: `demo-${code}`,
    thumbnailUrl: PHOTOS[photoIdx % PHOTOS.length],
    description,
    isCustomReact: false,
    theme: {
      layout,
      ornament,
      pageBg,
      cardBg,
      heroBg,
      textColor,
      mutedText,
      primaryColor,
      secondaryColor,
      borderColor,
      isDark: Boolean(isDark),
      fontFamily,
      albumMode,
      effect,
      bilingual: Boolean(bilingual),
      badgeText,
      openButtonText,
    },
  };
});

export const ALL_100_TEMPLATES: MasterTemplateEntry[] = [...CUSTOM_23, ...DYNAMIC_77];

export const TEMPLATE_BY_CODE: Record<string, MasterTemplateEntry> = Object.fromEntries(
  ALL_100_TEMPLATES.map((t) => [t.code, t])
);

export const TEMPLATE_BY_PREVIEW_SLUG: Record<string, MasterTemplateEntry> = Object.fromEntries(
  ALL_100_TEMPLATES.map((t) => [t.previewSlug, t])
);

export const COLOR_FILTER_OPTIONS: Array<{
  key: 'all' | TemplateColorTag;
  label: string;
  swatch: string;
}> = [
  { key: 'all', label: 'Tất cả màu', swatch: 'linear-gradient(135deg,#8B1E24,#D4A359,#2B4C6F)' },
  { key: 'red', label: 'Đỏ / Son', swatch: '#8B1E24' },
  { key: 'gold', label: 'Vàng / Kem', swatch: '#C99B3B' },
  { key: 'pink', label: 'Hồng / Tím', swatch: '#C9547A' },
  { key: 'green', label: 'Xanh lá / Ngọc', swatch: '#1F6350' },
  { key: 'blue', label: 'Xanh dương', swatch: '#2B5B84' },
  { key: 'brown', label: 'Nâu / Be', swatch: '#704C35' },
  { key: 'white', label: 'Trắng / Tối giản', swatch: '#E7E5E4' },
  { key: 'dark', label: 'Đêm / Gala', swatch: '#18181B' },
];
