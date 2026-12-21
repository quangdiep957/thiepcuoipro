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
  | 'gala-dark'
  | 'stamp-vintage'
  | 'diagonal-editorial'
  | 'triptych-film'
  | 'scroll-oriental'
  | 'heart-cutout'
  | 'gallery-museum'
  | 'overlap-collage'
  | 'ribbon-glass';

export type CoupleLayoutVariant =
  | 'editorial-rows'
  | 'polaroid-taped'
  | 'song-than-plaque'
  | 'botanical-arch'
  | 'museum-mat'
  | 'classic-crest';

export type StoryLayoutVariant =
  | 'chapters-scroll'
  | 'scrapbook-pins'
  | 'cinema-acts'
  | 'zigzag-photos'
  | 'minimal-index';

export type ScheduleLayoutVariant =
  | 'ticket-stubs'
  | 'swiss-timetable'
  | 'ceremonial-cards'
  | 'glass-ribbon';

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

export interface DemoPersona {
  groomShort: string;
  groomFull: string;
  brideShort: string;
  brideFull: string;
  dateDisplay: string;
  isoDate: string;
}

export interface DynamicThemePreset {
  layout: DynamicLayoutArchetype;
  coupleLayout: CoupleLayoutVariant;
  storyLayout: StoryLayoutVariant;
  scheduleLayout: ScheduleLayoutVariant;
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
  secondaryThumbUrl: string;
  tertiaryThumbUrl: string;
  description: string;
  demoPersona: DemoPersona;
  isCustomReact?: boolean;
  isLimited?: boolean;
  theme?: DynamicThemePreset;
}

// 43 Verified HTTP-200 High-Aesthetic Wedding Photography Pool (Unsplash CDN)
export const VERIFIED_WEDDING_PHOTOS = [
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
  'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1519657337289-077653f724ed?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1482575832494-771f74bf6857?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1524824267900-2fa9cbf7a506?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1522057306606-8d84daa75e87?auto=format&fit=crop&w=1000&q=80',
];

const PHOTOS = VERIFIED_WEDDING_PHOTOS;

// 24 Authentic Vietnamese Demo Couples so no two adjacent cards repeat "Minh Tuấn & Thu Hà"
const DEMO_PERSONAS: DemoPersona[] = [
  { groomShort: 'Minh Tuấn', groomFull: 'Nguyễn Minh Tuấn', brideShort: 'Thu Hà', brideFull: 'Trần Thu Hà', dateDisplay: '28.12.2026', isoDate: '2026-12-28T17:30:00+07:00' },
  { groomShort: 'Quốc Bảo', groomFull: 'Lê Quốc Bảo', brideShort: 'Khánh Linh', brideFull: 'Phạm Khánh Linh', dateDisplay: '15.11.2026', isoDate: '2026-11-15T18:00:00+07:00' },
  { groomShort: 'Gia Huy', groomFull: 'Hoàng Gia Huy', brideShort: 'Ngọc Hân', brideFull: 'Đặng Ngọc Hân', dateDisplay: '20.10.2026', isoDate: '2026-10-20T11:30:00+07:00' },
  { groomShort: 'Đức Anh', groomFull: 'Bùi Đức Anh', brideShort: 'Thảo Vy', brideFull: 'Nguyễn Thảo Vy', dateDisplay: '08.11.2026', isoDate: '2026-11-08T17:30:00+07:00' },
  { groomShort: 'Hoàng Nam', groomFull: 'Vũ Hoàng Nam', brideShort: 'Phương Thảo', brideFull: 'Trịnh Phương Thảo', dateDisplay: '22.11.2026', isoDate: '2026-11-22T18:00:00+07:00' },
  { groomShort: 'Thanh Tùng', groomFull: 'Đỗ Thanh Tùng', brideShort: 'Bảo Ngọc', brideFull: 'Lý Bảo Ngọc', dateDisplay: '06.12.2026', isoDate: '2026-12-06T17:00:00+07:00' },
  { groomShort: 'Minh Khôi', groomFull: 'Trần Minh Khôi', brideShort: 'Lan Anh', brideFull: 'Phan Lan Anh', dateDisplay: '12.12.2026', isoDate: '2026-12-12T18:00:00+07:00' },
  { groomShort: 'Trung Kiên', groomFull: 'Ngô Trung Kiên', brideShort: 'Mai Phương', brideFull: 'Võ Mai Phương', dateDisplay: '19.12.2026', isoDate: '2026-12-19T11:00:00+07:00' },
  { groomShort: 'Hải Đăng', groomFull: 'Phạm Hải Đăng', brideShort: 'Quỳnh Anh', brideFull: 'Dương Quỳnh Anh', dateDisplay: '26.12.2026', isoDate: '2026-12-26T17:30:00+07:00' },
  { groomShort: 'Anh Khoa', groomFull: 'Nguyễn Anh Khoa', brideShort: 'Minh Thư', brideFull: 'Huỳnh Minh Thư', dateDisplay: '09.01.2027', isoDate: '2027-01-09T18:00:00+07:00' },
  { groomShort: 'Tuấn Kiệt', groomFull: 'Tạ Tuấn Kiệt', brideShort: 'Thanh Trúc', brideFull: 'Cao Thanh Trúc', dateDisplay: '16.01.2027', isoDate: '2027-01-16T11:30:00+07:00' },
  { groomShort: 'Nhật Minh', groomFull: 'Đinh Nhật Minh', brideShort: 'Yến Nhi', brideFull: 'Lương Yến Nhi', dateDisplay: '24.01.2027', isoDate: '2027-01-24T17:30:00+07:00' },
  { groomShort: 'Việt Hoàng', groomFull: 'Trương Việt Hoàng', brideShort: 'Hà My', brideFull: 'Nguyễn Hà My', dateDisplay: '14.02.2027', isoDate: '2027-02-14T18:00:00+07:00' },
  { groomShort: 'Khánh Duy', groomFull: 'Mai Khánh Duy', brideShort: 'Tú Anh', brideFull: 'Đào Tú Anh', dateDisplay: '21.02.2027', isoDate: '2027-02-21T17:00:00+07:00' },
  { groomShort: 'Quang Huy', groomFull: 'Bùi Quang Huy', brideShort: 'Ngọc Diệp', brideFull: 'Trần Ngọc Diệp', dateDisplay: '07.03.2027', isoDate: '2027-03-07T11:30:00+07:00' },
  { groomShort: 'Thái Sơn', groomFull: 'Lê Thái Sơn', brideShort: 'Huyền Trang', brideFull: 'Nguyễn Huyền Trang', dateDisplay: '14.03.2027', isoDate: '2027-03-14T17:30:00+07:00' },
  { groomShort: 'Tiến Đạt', groomFull: 'Nguyễn Tiến Đạt', brideShort: 'Kiều Oanh', brideFull: 'Phạm Kiều Oanh', dateDisplay: '28.03.2027', isoDate: '2027-03-28T18:00:00+07:00' },
  { groomShort: 'Bảo Long', groomFull: 'Hoàng Bảo Long', brideShort: 'Ánh Dương', brideFull: 'Lê Ánh Dương', dateDisplay: '11.04.2027', isoDate: '2027-04-11T17:30:00+07:00' },
  { groomShort: 'Xuân Bách', groomFull: 'Vũ Xuân Bách', brideShort: 'Thùy Chi', brideFull: 'Đoàn Thùy Chi', dateDisplay: '18.04.2027', isoDate: '2027-04-18T11:30:00+07:00' },
  { groomShort: 'Nam Phong', groomFull: 'Đặng Nam Phong', brideShort: 'Tường Vy', brideFull: 'Hồ Tường Vy', dateDisplay: '02.05.2027', isoDate: '2027-05-02T17:30:00+07:00' },
  { groomShort: 'Thành Đạt', groomFull: 'Châu Thành Đạt', brideShort: 'Kim Ngân', brideFull: 'Nguyễn Kim Ngân', dateDisplay: '16.05.2027', isoDate: '2027-05-16T18:00:00+07:00' },
  { groomShort: 'Hữu Phước', groomFull: 'Lâm Hữu Phước', brideShort: 'Bích Ngọc', brideFull: 'Tô Bích Ngọc', dateDisplay: '23.05.2027', isoDate: '2027-05-23T17:00:00+07:00' },
  { groomShort: 'David Trần', groomFull: 'David Trần Minh', brideShort: 'Sophia Lê', brideFull: 'Sophia Lê Hân', dateDisplay: '30.05.2027', isoDate: '2027-05-30T18:00:00+07:00' },
  { groomShort: 'Mạnh Quân', groomFull: 'Nguyễn Mạnh Quân', brideShort: 'An Nhiên', brideFull: 'Phùng An Nhiên', dateDisplay: '06.06.2027', isoDate: '2027-06-06T17:30:00+07:00' },
];

const CAT_LABELS: Record<MasterTemplateEntry['category'], string> = {
  interactive: 'Hiệu ứng mở thiệp',
  traditional: 'Truyền thống VN',
  modern: 'Hiện đại / Hàn Quốc',
  concept: 'Concept độc lạ',
};

const photoAt = (i: number) => PHOTOS[((i % PHOTOS.length) + PHOTOS.length) % PHOTOS.length];

// 24 Hand-Crafted Flagship Custom React Templates — starting with #00 LIMITED EDITION 3D Nature!
const CUSTOM_23_BASE: Array<
  Omit<MasterTemplateEntry, 'secondaryThumbUrl' | 'tertiaryThumbUrl' | 'demoPersona'>
> = [
  { id: 0, code: 'forest-wildlife-3d', name: 'Sơn Lâm Kỳ Cảnh 3D — Bản Limited Thiên Nhiên Núi Rừng', shortTitle: 'Sơn Lâm 3D Limited', category: 'interactive', categoryLabel: 'Limited 3D Độc Quyền', tier: 'pro', priceVnd: 499000, colorTag: 'green', previewSlug: 'demo-forest-wildlife-3d', thumbnailUrl: photoAt(4), description: 'Phiên bản Limited thực cảnh 100% ảnh thật: 5 khung cảnh núi rừng, bồ câu trắng bay mở ảnh 3D, bướm thật vỗ cánh & hộp quà rừng xanh.', isCustomReact: true, isLimited: true },
  { id: 101, code: 'christmas-santa-3d', name: 'Giáng Sinh An Lành 3D — Bản Limited Ông Già Noel & Tuần Lộc', shortTitle: 'Giáng Sinh 3D Limited', category: 'interactive', categoryLabel: 'Limited Noel 3D', tier: 'pro', priceVnd: 499000, colorTag: 'red', previewSlug: 'demo-christmas-santa-3d', thumbnailUrl: photoAt(17), description: 'Phiên bản Limited Giáng Sinh 3D xuyên suốt toàn trang: bắt Ông Già Noel cưỡi tuần lộc thả quà, dây 5 tất đỏ rút ảnh bí mật, tuần lộc lật ảnh 3D & tuyết rơi.', isCustomReact: true, isLimited: true },
  { id: 102, code: 'royal-wedding-3d', name: 'Lễ Đường Hoàng Gia 3D — Bản Limited Chuẩn Đám Cưới Sang Trọng', shortTitle: 'Lễ Đường 3D Limited', category: 'interactive', categoryLabel: 'Limited Đám Cưới 3D', tier: 'pro', priceVnd: 499000, colorTag: 'gold', previewSlug: 'demo-royal-wedding-3d', thumbnailUrl: photoAt(0), description: 'Phiên bản Limited chuẩn đám cưới 3D xuyên suốt toàn trang: 4 sảnh lễ đường thực cảnh 5 sao, bồ câu trắng mang tin hỷ, 5 kỷ vật cưới rút ảnh bí mật, hộp Song Hỷ bốc quẻ & 4 dạng hiển thị.', isCustomReact: true, isLimited: true },
  { id: 1, code: 'wax-seal-red', name: 'Wax Seal Red — Phong Bì Dấu Sáp Đỏ', shortTitle: 'Phong Bì Dấu Sáp Đỏ', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-wax-seal-red', thumbnailUrl: photoAt(0), description: 'Chạm dấu sáp đỏ mở phong bì hoàng gia cùng nhạc nền tự động.', isCustomReact: true },
  { id: 2, code: 'song-hy-curtain', name: 'Song Hỷ Khai Màn — Cửa Nhung Đỏ', shortTitle: 'Cửa Mở Song Hỷ', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-song-hy-curtain', thumbnailUrl: photoAt(1), description: 'Đôi cánh cửa Song Hỷ ánh kim mở ra lễ đường sang trọng.', isCustomReact: true },
  { id: 3, code: 'traditional-heritage', name: 'Triện Son Giấy Dó — Cổ Điển Việt Nam', shortTitle: 'Triện Son Giấy Dó', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'basic', priceVnd: 199000, colorTag: 'red', previewSlug: 'demo-traditional-heritage', thumbnailUrl: photoAt(2), description: 'Tông đỏ trầm và giấy dó truyền thống, đầy đủ lễ nghi Song Thân.', isCustomReact: true },
  { id: 4, code: 'korean-minimalist', name: 'Korean Soft Tone — Tối Giản Tạp Chí', shortTitle: 'Tối Giản Hàn Quốc', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'free', priceVnd: 0, colorTag: 'white', previewSlug: 'demo-korean-minimalist', thumbnailUrl: photoAt(3), description: 'Tạp chí cưới Hàn Quốc tối giản, nền trắng kem thanh lịch.', isCustomReact: true },
  { id: 5, code: 'greenery-watercolor', name: 'Greenery Botanical — Hoa Lá Sân Vườn', shortTitle: 'Greenery Sân Vườn', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'green', previewSlug: 'demo-greenery-watercolor', thumbnailUrl: photoAt(4), description: 'Tông xanh ô-liu & pastel dịu mát cho tiệc cưới ngoài trời.', isCustomReact: true },
  { id: 6, code: 'boarding-pass', name: 'Wedding Boarding Pass — Vé Máy Bay', shortTitle: 'Vé Máy Bay Tình Yêu', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'blue', previewSlug: 'demo-boarding-pass', thumbnailUrl: photoAt(5), description: 'Vé máy bay Flight LOVE2026 từ Single → Married độc lạ.', isCustomReact: true },
  { id: 7, code: 'jade-song-hy', name: 'Cơi Trầu Song Hỷ Xanh Ngọc — Tân Cổ Điển', shortTitle: 'Song Hỷ Xanh Ngọc', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'green', previewSlug: 'demo-jade-song-hy', thumbnailUrl: photoAt(6), description: 'Tông Xanh Ngọc Hoàng Gia phối vàng champagne, mở Ấn Ngọc Song Hỷ.', isCustomReact: true },
  { id: 8, code: 'vietnam-newspaper', name: 'The Wedding Times — Báo Hỷ Số Đặc Biệt', shortTitle: 'Báo Hỷ Đặc Biệt', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'white', previewSlug: 'demo-vietnam-newspaper', thumbnailUrl: photoAt(7), description: 'Trang nhất báo giấy cổ điển đưa tin chấn động về chung một nhà.', isCustomReact: true },
  { id: 9, code: 'vintage-cinema', name: 'Vintage Cinema — Poster Phim & Vé Rạp', shortTitle: 'Poster Phim Điện Ảnh', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-vintage-cinema', thumbnailUrl: photoAt(8), description: 'Xé vé ADMIT ONE vào rạp công chiếu bộ phim tình yêu cổ điển.', isCustomReact: true },
  { id: 10, code: 'it-git-merge', name: 'Concept IT: Git Merge Forever — IDE', shortTitle: 'Thiệp Cưới Dân IT', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-it-git-merge', thumbnailUrl: photoAt(9), description: 'Terminal chạy lệnh git merge --forever và git log chuyện tình.', isCustomReact: true },
  { id: 11, code: 'happy-prescription', name: 'Concept Y Tế: Đơn Thuốc Hạnh Phúc (Rx)', shortTitle: 'Đơn Thuốc Hạnh Phúc', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'green', previewSlug: 'demo-happy-prescription', thumbnailUrl: photoAt(17), description: 'Đơn thuốc kê liều yêu thương trọn đời kèm dấu mộc đỏ duyệt hạnh phúc.', isCustomReact: true },
  { id: 12, code: 'lifetime-task', name: 'Concept Văn Phòng: Task Chung Thân', shortTitle: 'Task Chung Thân', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'basic', priceVnd: 199000, colorTag: 'blue', previewSlug: 'demo-lifetime-task', thumbnailUrl: photoAt(18), description: 'Giao Task P0 Notion/Jira "Dự án Về Chung Một Nhà — No Rollback".', isCustomReact: true },
  { id: 13, code: 'concert-festival', name: 'Love Fest — Vé Concert / Festival VIP', shortTitle: 'Vé Concert VIP', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-concert-festival', thumbnailUrl: photoAt(10), description: 'Thẻ VIP Backstage Neon rực rỡ quét vé vào show ca nhạc của hai Headliner.', isCustomReact: true },
  { id: 14, code: 'spotify-playlist', name: 'Spotify Playlist Tình Yêu — Forever Mix', shortTitle: 'Spotify Playlist', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'dark', previewSlug: 'demo-spotify-playlist', thumbnailUrl: photoAt(11), description: 'Spotify Dark Mode bấm Play phát nhạc, thẻ Lyrics & Tracklist tình yêu.', isCustomReact: true },
  { id: 15, code: 'love-passport', name: 'Hộ Chiếu Tình Yêu — Marriage Passport', shortTitle: 'Hộ Chiếu Tình Yêu', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'pro', priceVnd: 349000, colorTag: 'blue', previewSlug: 'demo-love-passport', thumbnailUrl: photoAt(12), description: 'Bìa hộ chiếu xanh navy dập nhũ vàng, mã MRZ và trang đóng dấu Visa.', isCustomReact: true },
  { id: 16, code: 'social-feed', name: 'Wedstagram — Mạng Xã Hội Instagram', shortTitle: 'Instagram Feed', category: 'concept', categoryLabel: CAT_LABELS.concept, tier: 'basic', priceVnd: 199000, colorTag: 'pink', previewSlug: 'demo-social-feed', thumbnailUrl: photoAt(19), description: 'Bài đăng Instagram & Story gắn thẻ tên khách mời, thả tim tương tác.', isCustomReact: true },
  { id: 17, code: 'nhat-binh-royal', name: 'Cổ Phục Nhật Bình — Hoàng Cung Huế', shortTitle: 'Cổ Phục Nhật Bình', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-nhat-binh-royal', thumbnailUrl: photoAt(20), description: 'Dải Ngũ Sắc áo Nhật Bình Triều Nguyễn & hiệu ứng Khai Ấn Phụng Thư.', isCustomReact: true },
  { id: 18, code: 'crimson-envelope-luxury', name: 'Phong Bì Đỏ Trầm & Lịch Trái Tim', shortTitle: 'Phong Bì Đỏ Trầm', category: 'interactive', categoryLabel: CAT_LABELS.interactive, tier: 'pro', priceVnd: 349000, colorTag: 'red', previewSlug: 'demo-crimson-envelope-luxury', thumbnailUrl: photoAt(13), description: 'Phong bì rút thiệp kem đỏ trầm chuẩn boutique kèm Lịch Trái Tim.', isCustomReact: true },
  { id: 19, code: 'mocha-brown-editorial', name: 'Nâu Trầm Cổ Điển — Mocha Retro', shortTitle: 'Nâu Trầm Mocha', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'pro', priceVnd: 349000, colorTag: 'brown', previewSlug: 'demo-mocha-brown-editorial', thumbnailUrl: photoAt(21), description: 'Tông Nâu Espresso & Kem Latte ấm áp, Lịch Trái Tim đậm chất Đà Lạt.', isCustomReact: true },
  { id: 20, code: 'ocean-blue-elegance', name: 'Xanh Dương Thanh Lịch — Dusty Blue', shortTitle: 'Xanh Dương Thanh Lịch', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'blue', previewSlug: 'demo-ocean-blue-elegance', thumbnailUrl: photoAt(22), description: 'Tông xanh pastel Something Blue thanh thoát cùng Lịch Trái Tim.', isCustomReact: true },
  { id: 21, code: 'golden-marble-luxury', name: 'Vàng Cẩm Thạch Hoàng Gia — Gold Marble', shortTitle: 'Vàng Cẩm Thạch', category: 'traditional', categoryLabel: CAT_LABELS.traditional, tier: 'pro', priceVnd: 349000, colorTag: 'gold', previewSlug: 'demo-golden-marble-luxury', thumbnailUrl: photoAt(23), description: 'Vân cẩm thạch trắng viền đôi vàng champagne đẳng cấp khách sạn 5 sao.', isCustomReact: true },
  { id: 22, code: 'blush-pink-romance', name: 'Hồng Phấn Ngọt Ngào — Blush Rose', shortTitle: 'Hồng Phấn Ngọt Ngào', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'basic', priceVnd: 199000, colorTag: 'pink', previewSlug: 'demo-blush-pink-romance', thumbnailUrl: photoAt(24), description: 'Sắc hồng phấn pastel ngọt ngào chuẩn công chúa hiện đại & Lịch Trái Tim.', isCustomReact: true },
  { id: 23, code: 'bilingual-vi-en', name: 'Song Ngữ Việt – Anh Cao Cấp (VI | EN)', shortTitle: 'Song Ngữ Việt – Anh', category: 'modern', categoryLabel: CAT_LABELS.modern, tier: 'pro', priceVnd: 349000, colorTag: 'white', previewSlug: 'demo-bilingual-vi-en', thumbnailUrl: photoAt(25), description: 'Chuyển đổi ngôn ngữ Tiếng Việt / English 1 chạm cho khách quốc tế.', isCustomReact: true },
];

const CUSTOM_23: MasterTemplateEntry[] = CUSTOM_23_BASE.map((t, i) => ({
  ...t,
  secondaryThumbUrl: photoAt(i + 11),
  tertiaryThumbUrl: photoAt(i + 23),
  demoPersona:
    t.code === 'forest-wildlife-3d' ||
    t.code === 'christmas-santa-3d' ||
    t.code === 'royal-wedding-3d'
      ? {
          groomShort: 'Quang Điệp',
          groomFull: 'Bùi Quang Điệp',
          brideShort: 'Minh Anh',
          brideFull: 'Nguyễn Minh Anh',
          dateDisplay: t.code === 'christmas-santa-3d' ? '24.12.2026' : '28.12.2026',
          isoDate:
            t.code === 'christmas-santa-3d'
              ? '2026-12-24T18:00:00+07:00'
              : '2026-12-28T17:30:00+07:00',
        }
      : DEMO_PERSONAS[i % DEMO_PERSONAS.length],
}));

// 77 Curated Dynamic-Engine Themes Distributed Evenly Across 16 Truly Distinct Hero & Page Architectures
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
  ['long-phung-trinh-tuong', 'Long Phụng Trình Tường — Đỏ Vàng Son', 'traditional', 'pro', 'red', 'gate-heritage', 'song-hy', '#FAF1E4', '#FFFBF4', '#6E1117', '#381514', '#7C5848', '#8C161D', '#E3B964', '#DFC29B', 'Cormorant Garamond', 'flipbook', 'hoa-dao', 'Long Phụng Hòa Minh', 'Khai Cửa Song Hỷ', 'Họa tiết Long Phụng đỏ vàng son uy nghi, Lịch Trái Tim và lịch âm dương trang trọng.', 26],
  ['phuong-hoang-lua', 'Phượng Hoàng Lửa — Lụa Đỏ Hoàng Kim', 'traditional', 'pro', 'red', 'scroll-oriental', 'crown', '#FBF3E8', '#FFFDF8', '#5E0C12', '#331214', '#755346', '#9B1B22', '#EAC370', '#E2C697', 'Cormorant Garamond', 'accordion', 'hoa-mai', 'Phượng Hoàng Cát Tường', 'Mở Cuộn Lụa Đỏ', 'Cuộn tranh lụa son đỏ hoàng kim mang dấu ấn lễ cưới cung đình vương giả.', 27],
  ['gam-do-hoang-gia', 'Gấm Đỏ Hoàng Gia — Dạ Tiệc Cung Đình', 'traditional', 'pro', 'red', 'gala-dark', 'song-hy', '#28070B', '#380C12', '#1F0508', '#FBF0DC', '#DFC4A0', '#D9A74A', '#F5D89B', '#6E2A30', 'Cormorant Garamond', 'marquee', 'hoa-mai', 'Hoàng Gia Phú Quý', 'Mở Ấn Gấm Đỏ', 'Nền gấm đỏ trầm huyền bí kết hợp chữ vàng ánh kim sang trọng bậc nhất.', 28, true],
  ['lua-dao-kinh-bac', 'Lụa Đào Kinh Bắc — Duyên Quan Họ', 'traditional', 'basic', 'pink', 'heart-cutout', 'floral', '#FFF4F5', '#FFFFFF', '#A9324C', '#3F1822', '#825560', '#B83351', '#F4B8C4', '#F1CDD5', 'Playfair Display', 'heart-mosaic', 'hoa-dao', 'Duyên Thắm Kinh Bắc', 'Mở Thiệp Lụa Đào', 'Cửa sổ trái tim lụa đào mộc mạc duyên dáng đậm nét Quan Họ Bắc Bộ.', 29],
  ['hoa-sen-ngoc-bich', 'Hoa Sen Ngọc Bích — Thanh Tao Cổ Điển', 'traditional', 'pro', 'green', 'gallery-museum', 'botanical', '#EFF7F4', '#FFFFFF', '#0D4B3E', '#12312B', '#52736B', '#0F5C4C', '#DEC07C', '#C4DFD6', 'Cormorant Garamond', 'coverflow', 'hoa-mai', 'Liên Hoa Cát Tường', 'Mở Thiệp Sen Ngọc', 'Khung tranh bảo tàng hoa sen thuần khiết trên nền xanh ngọc bích ánh kim.', 30],
  ['ao-tac-co-do', 'Áo Tấc Cố Đô — Trầm Ấm Kinh Kỳ', 'traditional', 'pro', 'red', 'scroll-oriental', 'crown', '#F7EEE3', '#FFFBF5', '#4D1216', '#331715', '#735449', '#781A20', '#D9AD5C', '#D8C0A2', 'Cormorant Garamond', 'flipbook', 'hoa-dao', 'Cổ Phục Việt Nam', 'Mở Cuộn Cố Đô', 'Cuộn tranh thư pháp dọc dành riêng cho ảnh cưới Áo Tấc & Việt Phục cố đô.', 31],
  ['chu-hy-phu-vang', 'Chữ Hỷ Phủ Vàng — Tân Hôn Rạng Rỡ', 'traditional', 'basic', 'gold', 'royal-frame', 'song-hy', '#FCF8EE', '#FFFFFF', '#8D641C', '#362712', '#7E6B4B', '#B07D24', '#F1D48A', '#E6D4AA', 'Playfair Display', 'accordion', 'hoa-mai', 'Song Hỷ Lâm Môn', 'Mở Thiệp Chữ Hỷ', 'Tông vàng hoàng kim rạng rỡ mang ý nghĩa phú quý, viên mãn cho đôi uyên ương.', 32],
  ['may-troi-dai-noi', 'Mây Trời Đại Nội — Lam Ngọc Hoàng Thành', 'traditional', 'pro', 'blue', 'gate-heritage', 'crown', '#EEF4F8', '#FFFFFF', '#163B59', '#142A3D', '#567085', '#1B4D75', '#DFBA6E', '#C3D7E6', 'Cormorant Garamond', 'coverflow', 'hoa-mai', 'Lam Ngọc Cung Đình', 'Mở Chiếu Chỉ Lam Ngọc', 'Sắc xanh lam đại nội phối nhũ vàng cổ điển cực kỳ độc đáo và quyền quý.', 33],
  ['trau-cau-son-son', 'Trầu Cau Sơn Son — Thiếp Vàng Cổ Điển', 'traditional', 'basic', 'red', 'envelope-luxury', 'song-hy', '#FAF3EB', '#FFFDF9', '#7D171E', '#351618', '#7C5D58', '#8F1C23', '#E4BE72', '#E5D1BE', 'Playfair Display', 'flipbook', 'hoa-dao', 'Miếng Trầu Nên Duyên', 'Mở Thiệp Trầu Cau', 'Rút thiệp kem từ phong bì sơn son thiếp vàng đậm hồn lễ cưới Việt.', 34],
  ['hy-su-bach-ngoc', 'Hỷ Sự Bạch Ngọc — Trắng Sứ Ánh Kim', 'traditional', 'basic', 'white', 'ribbon-glass', 'song-hy', '#F9F8F5', '#FFFFFF', '#4A433B', '#2B2621', '#756D64', '#9A7837', '#DFC486', '#E5DFD3', 'Cormorant Garamond', 'coverflow', 'kim-tuyen', 'Bạch Ngọc Giao Duyên', 'Mở Thiệp Bạch Ngọc', 'Thẻ kính mờ trắng sứ thanh khiết kết hợp chữ Hỷ vàng đồng tinh tế.', 35],
  ['den-long-hoi-an', 'Đèn Lồng Hội An — Phố Cổ Trăng Vàng', 'traditional', 'pro', 'gold', 'triptych-film', 'floral', '#21150E', '#2F1F15', '#180E08', '#FAF0DC', '#D8BF98', '#D98A2B', '#F5CF7B', '#61422A', 'Lora', 'marquee', 'kim-tuyen', 'Đêm Phố Cổ Hội An', 'Thắp Đèn Mở Thiệp', '3 khung ảnh điện ảnh đêm phố cổ hổ phách ấm áp lãng mạn đầy cảm xúc.', 36, true],
  ['to-hong-duyen-tham', 'Tơ Hồng Duyên Thắm — Nguyệt Lão Se Duyên', 'traditional', 'basic', 'red', 'overlap-collage', 'heart', '#FDF6F4', '#FFFFFF', '#981F29', '#381518', '#7D585B', '#A8222D', '#F2B8BE', '#ECD2D0', 'Lora', 'heart-mosaic', 'hoa-dao', 'Se Duyên Tơ Hồng', 'Mở Thiệp Tơ Hồng', 'Ảnh xếp lớp bất đối xứng điểm sợi chỉ đỏ tơ hồng cho lễ Vu Quy – Thành Hôn.', 37],
  ['cam-tu-cau-do', 'Cẩm Tú Cầu Đỏ — Hoa Tươi Sang Trọng', 'traditional', 'pro', 'red', 'diagonal-editorial', 'floral', '#FBF4F3', '#FFFFFF', '#7B1624', '#331218', '#765359', '#941B2D', '#E8B8BE', '#E5CACD', 'Playfair Display', 'accordion', 'hoa-dao', 'Hoa Hồng Nhung Đỏ', 'Mở Thiệp Nhung Đỏ', 'Bìa cắt chéo hiện đại phối đỏ rượu chát sang trọng và nổi bật.', 38],
  ['lua-vang-hoang-hau', 'Lụa Vàng Hoàng Hậu — Tân Nương Quý Phái', 'traditional', 'pro', 'gold', 'envelope-luxury', 'crown', '#FBF7EE', '#FFFDF9', '#8A6320', '#332510', '#7D6A49', '#A87A28', '#F0D388', '#E5D5B3', 'Cormorant Garamond', 'flipbook', 'hoa-mai', 'Hoàng Kim Duyên Phận', 'Mở Phong Bì Vàng Kim', 'Phong bì ánh kim lụa vàng cực bắt mắt, tôn vinh vẻ đẹp rạng rỡ của cô dâu.', 39],
  ['tranh-dong-ho-tan-thoi', 'Đông Hồ Tân Thời — Đám Cưới Việt Độc Đáo', 'traditional', 'pro', 'brown', 'stamp-vintage', 'song-hy', '#F5ECD9', '#FBF6EB', '#6E3A1E', '#331E12', '#735845', '#8C3B1F', '#DFB164', '#DBC8A5', 'Lora', 'polaroid', 'la-thu', 'Hồn Việt Đương Đại', 'Mở Tem Đám Cưới', 'Tem thư răng cưa giấy điệp vàng ấm kết hợp tông nâu đất và đỏ son độc đáo.', 40],
  ['sen-hong-thuy-mac', 'Sen Hồng Thủy Mặc — Nét Bút Thanh Tao', 'traditional', 'basic', 'pink', 'scroll-oriental', 'floral', '#FDF7F7', '#FFFFFF', '#8D3B4C', '#341D22', '#7A5B62', '#A84459', '#EBB9C3', '#EAD5D8', 'Cormorant Garamond', 'heart-mosaic', 'hoa-dao', 'Thủy Mặc Liên Hoa', 'Mở Tranh Thủy Mặc', 'Cuộn tranh thủy mặc sen hồng thanh tao, nhẹ nhàng và đậm chất thơ Á Đông.', 41],
  ['gam-xanh-lam-hue', 'Gấm Xanh Lam Huế — Hoàng Thành Mộng Mơ', 'traditional', 'pro', 'blue', 'royal-frame', 'crown', '#EFF4F8', '#FFFFFF', '#183C5C', '#142B40', '#587187', '#1E4F7A', '#DFBC74', '#C6D8E8', 'Cormorant Garamond', 'slideshow', 'tuyet-roi', 'Cố Đô Lam Ngọc', 'Mở Thiệp Lam Huế', 'Tông lam gấm cố đô kết hợp khung vàng cung đình, rất hợp ảnh áo dài xanh.', 42],
  ['thu-phap-do-son', 'Thư Pháp Đỏ Son — Bách Niên Giai Lão', 'traditional', 'free', 'red', 'split-modern', 'song-hy', '#FAF5F0', '#FFFFFF', '#8B1E24', '#2E1718', '#755B5C', '#8B1E24', '#E0B873', '#E4D3C8', 'Cormorant Garamond', 'editorial', 'hoa-dao', 'Bách Niên Giai Lão', 'Mở Thiệp Thư Pháp', 'Mẫu truyền thống miễn phí: chia đôi 50/50 sắc nét, dễ đọc cho mọi gia đình.', 14],

  // === GROUP 2: SANG TRỌNG & KHÁCH SẠN 5 SAO (15 mẫu: #42 - #56) ===
  ['champagne-gala-night', 'Champagne Gala Night — Tiệc Đêm 5 Sao', 'interactive', 'pro', 'dark', 'gala-dark', 'sparkle', '#12100E', '#1E1A16', '#0A0908', '#FBF3E4', '#C9B89D', '#D6AF62', '#F4DB9E', '#3D3428', 'Playfair Display', 'marquee', 'kim-tuyen', 'Black Tie Gala', 'Bước Vào Dạ Tiệc', 'Đêm tiệc champagne đen tuyền và ánh vàng kim lấp lánh chuẩn khách sạn 5 sao.', 15, true],
  ['dem-tiec-sao-vang', 'Đêm Tiệc Sao Vàng — Starry Midnight', 'interactive', 'pro', 'dark', 'ribbon-glass', 'sparkle', '#0B1020', '#141C33', '#070B17', '#F2F6FF', '#A7B6D6', '#E5C158', '#93C5FD', '#28365A', 'Cormorant Garamond', 'coverflow', 'kim-tuyen', 'Starry Night Wedding', 'Mở Bầu Trời Sao', 'Thẻ thủy tinh mờ nổi giữa bầu trời sao đêm xanh thẳm cực kỳ lãng mạn.', 16, true],
  ['ngoc-trai-den-quyen-quy', 'Ngọc Trai Đen — Black Pearl Couture', 'modern', 'pro', 'dark', 'triptych-film', 'crown', '#141416', '#202024', '#0B0B0D', '#F5F5F7', '#A8A8B3', '#E0C080', '#D4D4D8', '#34343B', 'Playfair Display', 'accordion', 'tuyet-roi', 'Haute Couture', 'Mở Thiệp Ngọc Trai', '3 khung ảnh couture đen tuyền – bạch kim tối giản mà quyền lực.', 17, true],
  ['pha-le-tuyet-trang', 'Pha Lê Tuyết Trắng — Crystal Winter', 'modern', 'pro', 'white', 'ribbon-glass', 'sparkle', '#F6F9FC', '#FFFFFF', '#354F6B', '#1C2D40', '#647C94', '#3B648E', '#BFD8F2', '#D9E6F2', 'Playfair Display', 'coverflow', 'tuyet-roi', 'Winter Crystal Gala', 'Mở Thiệp Pha Lê', 'Khung kính pha lê trong trẻo cùng hiệu ứng bông tuyết rơi tinh khôi.', 18],
  ['nhung-do-burgundy', 'Nhung Đỏ Burgundy — Đẳng Cấp Ballroom', 'interactive', 'pro', 'red', 'envelope-luxury', 'crown', '#F8F2F1', '#FFFFFF', '#590F1A', '#2B1014', '#705156', '#6B1320', '#E0B974', '#E0CDCE', 'Cormorant Garamond', 'flipbook', 'hoa-dao', 'Burgundy Velvet', 'Mở Phong Bì Nhung', 'Sắc đỏ burgundy trầm sâu cực sang cho tiệc ballroom lung linh ánh đèn.', 19],
  ['da-cam-thach-xanh', 'Cẩm Thạch Xanh Lục — Emerald Marble', 'modern', 'pro', 'green', 'gallery-museum', 'crown', '#F1F7F4', '#FFFFFF', '#134A3C', '#142E27', '#537369', '#165E4C', '#D8B36A', '#CBE0D7', 'Playfair Display', 'accordion', 'kim-tuyen', 'Emerald Luxury', 'Mở Thiệp Lục Bảo', 'Khung triển lãm xanh lục bảo quý phái phối biển tên vàng đồng sang trọng.', 20],
  ['hoang-hon-pha-le', 'Hoàng Hôn Pha Lê — Rose Gold Sunset', 'modern', 'pro', 'pink', 'diagonal-editorial', 'sparkle', '#FDF6F3', '#FFFFFF', '#9E5358', '#3B2022', '#826163', '#B86268', '#F2C7B8', '#ECD6D2', 'Playfair Display', 'coverflow', 'kim-tuyen', 'Rose Gold Elegance', 'Mở Thiệp Rose Gold', 'Bìa cắt chéo tông vàng hồng Rose Gold ngọt ngào pha nét sang trọng hiện đại.', 21],
  ['kim-cuong-anh-bac', 'Kim Cương Ánh Bạc — Platinum Diamond', 'modern', 'basic', 'white', 'gallery-museum', 'sparkle', '#F7F8FA', '#FFFFFF', '#3B4252', '#1F2430', '#667085', '#475467', '#CBD5E1', '#E2E8F0', 'Playfair Display', 'editorial', 'tuyet-roi', 'Platinum Edition', 'Mở Thiệp Bạch Kim', 'Sắc trắng bạc tinh khôi trong khung Fine Art bảo tàng thanh lịch.', 22],
  ['lau-dai-co-tich', 'Lâu Đài Cổ Tích — Fairytale Castle', 'interactive', 'pro', 'pink', 'heart-cutout', 'crown', '#FCF5F8', '#FFFFFF', '#7E3757', '#381B29', '#7C5A6A', '#9E426C', '#EBC1D4', '#EDD2DF', 'Cormorant Garamond', 'heart-mosaic', 'trai-tim', 'Once Upon A Time', 'Mở Cổ Tích Tình Yêu', 'Khung trái tim ruy-băng mộng mơ như bước ra từ câu chuyện cổ tích lãng mạn.', 23],
  ['da-tiec-paris', 'Dạ Tiệc Paris — Champs-Élysées Chic', 'modern', 'pro', 'gold', 'magazine-editorial', 'sparkle', '#FAF7F2', '#FFFFFF', '#3D3226', '#262019', '#706354', '#9A743B', '#E3C58D', '#E6DCCD', 'Playfair Display', 'accordion', 'kim-tuyen', 'Parisian Chic', 'Mở Thiệp Paris', 'Bìa tạp chí tiểu thư Paris thanh lịch với chữ serif mảnh và tông sâm panh.', 24],
  ['tham-do-long-lay', 'Thảm Đỏ Lộng Lẫy — Red Carpet Premiere', 'interactive', 'pro', 'red', 'diagonal-editorial', 'crown', '#1C090C', '#2B0F14', '#130507', '#FAF0E6', '#D4B7B0', '#C92A38', '#F0C875', '#5C222A', 'Playfair Display', 'marquee', 'kim-tuyen', 'VIP Red Carpet', 'Mở Thiệp Thảm Đỏ', 'Bìa cắt chéo ánh đèn thảm đỏ rực rỡ dành cho tiệc cưới quy mô lớn.', 25, true],
  ['anh-nen-hoang-gia', 'Ánh Nến Hoàng Gia — Candlelight Dinner', 'modern', 'pro', 'brown', 'overlap-collage', 'sparkle', '#1C1510', '#292018', '#140E0A', '#FBF2E6', '#CCB9A1', '#D49B54', '#F3D49C', '#4A392B', 'Lora', 'slideshow', 'kim-tuyen', 'Candlelight Romance', 'Thắp Nến Chung Đôi', 'Ảnh xếp lớp ánh nến vàng ấm áp cho tiệc cưới thân mật sang trọng buổi tối.', 26, true],
  ['bach-kim-toi-gian', 'Bạch Kim Tối Giản — Quiet Luxury', 'modern', 'pro', 'white', 'gallery-museum', 'minimal', '#FAF9F7', '#FFFFFF', '#262626', '#171717', '#666666', '#404040', '#D4D4D4', '#E5E5E5', 'Playfair Display', 'coverflow', 'tuyet-roi', 'Quiet Luxury', 'Mở Thiệp Quiet Luxury', 'Sang trọng thầm lặng chuẩn phong cách bảo tàng nghệ thuật thượng lưu châu Âu.', 27],
  ['khuc-nhac-ballroom', 'Khúc Nhạc Ballroom — Golden Waltz', 'interactive', 'pro', 'gold', 'gate-heritage', 'crown', '#FBF8F1', '#FFFFFF', '#5C441E', '#2E2210', '#786548', '#A67C2E', '#E9CB82', '#E5D6B5', 'Cormorant Garamond', 'flipbook', 'kim-tuyen', 'Golden Waltz', 'Mở Cửa Ballroom', 'Hiệu ứng mở đôi cánh cửa bước vào điệu van hoàng kim lộng lẫy.', 28],
  ['huyen-bi-emerald-night', 'Huyền Bí Emerald Night — Đêm Lục Bảo', 'modern', 'pro', 'green', 'gala-dark', 'sparkle', '#081C17', '#102B24', '#05130F', '#ECF7F3', '#9EC4B8', '#22A07B', '#E5C484', '#1F4B3E', 'Cormorant Garamond', 'marquee', 'kim-tuyen', 'Emerald Night', 'Mở Đêm Lục Bảo', 'Sắc xanh lục bảo đêm sâu huyền bí phối ánh vàng cực kỳ cuốn hút.', 29, true],

  // === GROUP 3: HIỆN ĐẠI, HÀN QUỐC & TỐI GIẢN (16 mẫu: #57 - #72) ===
  ['seoul-morning-ivory', 'Seoul Morning Ivory — Tinh Khôi Sáng Sớm', 'modern', 'free', 'white', 'overlap-collage', 'minimal', '#FDFCFA', '#FFFFFF', '#4D453F', '#292522', '#78716C', '#6E5E53', '#D6CEC7', '#EAE5DF', 'Playfair Display', 'coverflow', 'tuyet-roi', 'Seoul Edition', 'Mở Thiệp Seoul', 'Ảnh xếp lớp phong cách studio Seoul: trắng ngà tinh khôi, ảnh lớn sắc nét.', 30],
  ['jeju-sunset-pastel', 'Jeju Sunset Pastel — Hoàng Hôn Đảo Ngọc', 'modern', 'basic', 'pink', 'ribbon-glass', 'floral', '#FFF7F4', '#FFFFFF', '#B56357', '#3D2420', '#856560', '#C96D5E', '#F5C4B8', '#F0D9D2', 'Lora', 'heart-mosaic', 'hoa-dao', 'Jeju Sunset', 'Mở Thiệp Jeju', 'Thẻ kính mờ cam đào pastel nhẹ nhàng như chiều hoàng hôn đảo Jeju.', 31],
  ['minimalist-sand-beige', 'Minimalist Sand Beige — Cát Mịn Tối Giản', 'modern', 'basic', 'brown', 'split-modern', 'minimal', '#F6F2EC', '#FCFBF8', '#6B5A49', '#2E261E', '#7C6E60', '#876F58', '#D9C8B6', '#E5DDD2', 'Be Vietnam Pro', 'accordion', 'la-thu', 'Sand Beige', 'Mở Thiệp Beige', 'Bảng màu cát be tối giản chia đôi 50/50 đang dẫn đầu xu hướng 2026.', 32],
  ['tap-chi-vogue-trang', 'Tạp Chí Vogue Trắng — Editorial Issue', 'modern', 'pro', 'white', 'magazine-editorial', 'minimal', '#FFFFFF', '#FAFAFA', '#18181B', '#09090B', '#52525B', '#18181B', '#A1A1AA', '#E4E4E7', 'Playfair Display', 'marquee', 'kim-tuyen', 'Wedding Vogue Issue', 'Đọc Ấn Bản Cưới', 'Trình bày như bìa tạp chí thời trang Vogue siêu thời thượng.', 33],
  ['kem-sua-vanilla', 'Kem Sữa Vanilla — Ngọt Ngào Thanh Khiết', 'modern', 'free', 'gold', 'heart-cutout', 'heart', '#FCF9F2', '#FFFFFF', '#8D7355', '#362C22', '#7D7062', '#9C7E58', '#E5D3B8', '#EAE0D0', 'Lora', 'polaroid', 'hoa-dao', 'Vanilla Cream', 'Mở Thiệp Kem Sữa', 'Khung trái tim kem sữa dịu mắt, ngọt ngào ấm áp và rất dễ đọc.', 34],
  ['xam-khoi-thanh-lich', 'Xám Khói Thanh Lịch — Misty Grey Modern', 'modern', 'basic', 'white', 'diagonal-editorial', 'minimal', '#F4F5F7', '#FFFFFF', '#3F4756', '#1F242D', '#667085', '#4B5565', '#CBD5E1', '#DFE3EA', 'Be Vietnam Pro', 'coverflow', 'tuyet-roi', 'Misty Grey', 'Mở Thiệp Hiện Đại', 'Bìa cắt chéo xám khói chuẩn kiến trúc hiện đại cực kỳ gọn gàng.', 35],
  ['linen-moc-mac', 'Linen Mộc Mạc — Vải Lanh Tự Nhiên', 'modern', 'basic', 'brown', 'stamp-vintage', 'botanical', '#F5F0E8', '#FBF8F3', '#6D5D4B', '#332B23', '#7A6E61', '#7A6650', '#D7C7B2', '#E3D9CA', 'Lora', 'polaroid', 'la-thu', 'Natural Linen', 'Mở Thiệp Vải Lanh', 'Tem thư mộc mạc chất liệu vải lanh tự nhiên, gần gũi và tinh tế.', 36],
  ['monochrome-den-trang', 'Monochrome Đen Trắng — Nghệ Thuật Timeless', 'modern', 'pro', 'dark', 'triptych-film', 'minimal', '#F8F8F8', '#FFFFFF', '#111111', '#111111', '#595959', '#171717', '#A3A3A3', '#DCDCDC', 'Playfair Display', 'marquee', 'tuyet-roi', 'Timeless Monochrome', 'Mở Thiệp Đen Trắng', '3 khung phim đen trắng nghệ thuật không bao giờ lỗi mốt.', 37],
  ['anh-sang-binh-minh', 'Ánh Sáng Bình Minh — Sunrise Glow', 'modern', 'basic', 'gold', 'ribbon-glass', 'sparkle', '#FFFBF2', '#FFFFFF', '#B0722A', '#3B2814', '#856B4E', '#C47D2C', '#F6D69B', '#EFE0C4', 'Playfair Display', 'coverflow', 'kim-tuyen', 'Morning Sunrise', 'Đón Bình Minh', 'Thẻ thủy tinh mờ ánh nắng mai dịu ngọt cho khởi đầu mới rạng rỡ.', 38],
  ['nang-mai-studio', 'Nắng Mai Studio — Korean Light Tone', 'modern', 'free', 'white', 'polaroid-story', 'heart', '#FCFBF8', '#FFFFFF', '#7B6859', '#2E2722', '#7D7269', '#8E735E', '#E3D4C6', '#EAE3DC', 'Lora', 'polaroid', 'hoa-dao', 'Korean Light Studio', 'Mở Album Nắng Mai', 'Phong cách 3 tấm Polaroid Hàn Quốc dán băng keo nhẹ nhàng, ngọt ngào.', 39],
  ['cafe-sua-sai-gon', 'Cà Phê Sữa Sài Gòn — Ấm Áp Hiện Đại', 'modern', 'basic', 'brown', 'overlap-collage', 'heart', '#F6EFE8', '#FFFDFB', '#6B442A', '#301E13', '#785E4E', '#7D4E2D', '#DFBEA1', '#E5D4C5', 'Be Vietnam Pro', 'flipbook', 'la-thu', 'Saigon Latte', 'Mở Thiệp Cà Phê Sữa', 'Bố cục xếp lớp tông cà phê sữa thân quen, hiện đại cho cặp đôi thành thị.', 40],
  ['lua-trang-tinh-khoi', 'Lụa Trắng Tinh Khôi — Pure Silk Ivory', 'modern', 'basic', 'white', 'gallery-museum', 'heart', '#FAFAFA', '#FFFFFF', '#59514B', '#262320', '#736C66', '#8A7360', '#DDD3CA', '#E8E3DE', 'Cormorant Garamond', 'accordion', 'tuyet-roi', 'Pure White Silk', 'Mở Thiệp Lụa Trắng', 'Khung Fine Art tinh khôi như tà váy cưới lụa trắng với đường viền tinh xảo.', 41],
  ['khoi-lam-chieu', 'Khói Lam Chiều — Slate Blue Minimal', 'modern', 'basic', 'blue', 'split-modern', 'minimal', '#F2F5F8', '#FFFFFF', '#354F6B', '#1D2B3A', '#5E7287', '#3E5E80', '#BACFE3', '#D9E3ED', 'Be Vietnam Pro', 'coverflow', 'tuyet-roi', 'Slate Minimal', 'Mở Thiệp Lam Chiều', 'Sắc xanh khói hiện đại chia đôi 50/50 mạch lạc trên mọi điện thoại.', 42],
  ['caramel-am-ap', 'Caramel Ấm Áp — Warm Honey Editorial', 'modern', 'pro', 'brown', 'diagonal-editorial', 'sparkle', '#FAF3EC', '#FFFFFF', '#874D28', '#331E11', '#7A5D4B', '#A35C2E', '#ECC39E', '#E8D5C5', 'Playfair Display', 'accordion', 'la-thu', 'Warm Caramel', 'Mở Thiệp Caramel', 'Bìa cắt chéo gam caramel mật ong cực sang cho ảnh cưới ngoại cảnh chiều tà.', 0],
  ['gom-su-trang-nga', 'Gốm Sứ Trắng Ngà — Ceramic Artisan', 'modern', 'basic', 'white', 'arch-botanical', 'minimal', '#F7F5F0', '#FFFFFF', '#5C544B', '#2B2723', '#756E66', '#736558', '#D9CFC4', '#E5DFD7', 'Lora', 'heart-mosaic', 'hoa-dao', 'Artisan Ceramic', 'Mở Thiệp Gốm Sứ', 'Nét đẹp thủ công tối giản tông trắng ngà và 3 khung vòm thanh thoát.', 1],
  ['thanh-xuan-trong-veo', 'Thanh Xuân Trong Veo — Pastel Sky', 'modern', 'free', 'blue', 'heart-cutout', 'heart', '#F3F8FD', '#FFFFFF', '#3A6EA5', '#1C334D', '#5F7C9B', '#3B82C4', '#B9D8F7', '#D6E6F7', 'Be Vietnam Pro', 'polaroid', 'trai-tim', 'Youthful Sky', 'Mở Thiệp Thanh Xuân', 'Khung trái tim xanh trời trong veo tươi trẻ, miễn phí tạo nhanh cho Gen Z.', 2],

  // === GROUP 4: HOA LÁ, ĐÀ LẠT & SÂN VƯỜN (14 mẫu: #73 - #86) ===
  ['rung-thong-da-lat', 'Rừng Thông Đà Lạt — Pine Forest Mist', 'modern', 'pro', 'green', 'arch-botanical', 'botanical', '#EFF5F0', '#FFFFFF', '#264734', '#1A3024', '#567363', '#2E5940', '#BBD6C4', '#CFE0D4', 'Lora', 'heart-mosaic', 'la-thu', 'Dalat Pine Forest', 'Mở Thiệp Đà Lạt', '3 khung vòm xanh rừng thông sương sớm Đà Lạt cực thơ cho đám cưới ngoại cảnh.', 3],
  ['cam-tu-cau-xanh', 'Cẩm Tú Cầu Xanh — Hydrangea Garden', 'modern', 'pro', 'blue', 'overlap-collage', 'floral', '#F0F6FC', '#FFFFFF', '#3B6491', '#1D334A', '#5D7996', '#4674A8', '#BED6F2', '#D4E4F5', 'Playfair Display', 'coverflow', 'hoa-dao', 'Blue Hydrangea', 'Mở Vườn Cẩm Tú Cầu', 'Ảnh xếp lớp sắc hoa cẩm tú cầu xanh dịu ngọt, tươi mát và mộng mơ.', 4],
  ['oai-huong-lavender', 'Oải Hương Lavender — Cánh Đồng Tím', 'modern', 'pro', 'pink', 'ribbon-glass', 'floral', '#F7F3FB', '#FFFFFF', '#5E3B82', '#2D1C40', '#705A8A', '#734AA1', '#D5BFEF', '#E2D4F2', 'Playfair Display', 'accordion', 'hoa-dao', 'Lavender Dream', 'Mở Thiệp Oải Hương', 'Thẻ kính mờ sắc tím oải hương Provence lãng mạn, thủy chung và khác biệt.', 5],
  ['vuon-hong-anh-quoc', 'Vườn Hồng Anh Quốc — English Rose Garden', 'modern', 'pro', 'pink', 'royal-frame', 'floral', '#FDF4F6', '#FFFFFF', '#8F314C', '#3A1822', '#7E5461', '#AD3B5B', '#F0BAC8', '#EDD0D8', 'Cormorant Garamond', 'flipbook', 'hoa-dao', 'English Rose', 'Mở Vườn Hồng', 'Cảm hứng tiệc trà vườn hồng quý tộc Anh với khung Baroque hoa tinh tế.', 6],
  ['hoa-baby-trang-muot', 'Hoa Baby Trắng Muốt — Baby Breath Pure', 'modern', 'basic', 'white', 'gallery-museum', 'floral', '#FAFBF9', '#FFFFFF', '#5C6B5E', '#263028', '#6B7A6D', '#6D8270', '#D0DDD2', '#E2EAE3', 'Lora', 'coverflow', 'tuyet-roi', 'Baby Breath', 'Mở Thiệp Hoa Baby', 'Khung Fine Art nhẹ nhàng, trong trẻo như bó hoa baby trắng tinh khôi.', 7],
  ['la-o-liu-dia-trung-hai', 'Lá Ô-Liu Địa Trung Hải — Olive Grove', 'modern', 'basic', 'green', 'stamp-vintage', 'botanical', '#F4F7F1', '#FFFFFF', '#465C3B', '#24301E', '#627359', '#536E46', '#C8D9BD', '#DAE5D2', 'Playfair Display', 'heart-mosaic', 'la-thu', 'Mediterranean Olive', 'Mở Tem Ô-Liu', 'Tem bưu thiếp xanh ô-liu Địa Trung Hải thanh tao cho tiệc ngoài trời.', 8],
  ['hoang-hon-bien-phu-quoc', 'Hoàng Hôn Biển Phú Quốc — Sunset Beach', 'modern', 'pro', 'gold', 'triptych-film', 'sparkle', '#FFF7F0', '#FFFFFF', '#B55B34', '#3B2014', '#856050', '#D16A3D', '#F7C9A6', '#F2DAC9', 'Playfair Display', 'marquee', 'kim-tuyen', 'Beach Sunset Wedding', 'Mở Hoàng Hôn Biển', '3 khung phim hoàng hôn biển đảo ấm nồng cho destination wedding rực rỡ.', 9],
  ['cat-trang-bien-xanh', 'Cát Trắng Biển Xanh — Coastal Breeze', 'modern', 'basic', 'blue', 'diagonal-editorial', 'botanical', '#F0F9FA', '#FFFFFF', '#1E6478', '#153842', '#527B87', '#207C96', '#B3E2ED', '#D0ECF2', 'Be Vietnam Pro', 'coverflow', 'tuyet-roi', 'Coastal Wedding', 'Mở Thiệp Biển Xanh', 'Bìa cắt chéo gió biển xanh ngọc bích tươi mát cho tiệc cưới bãi biển.', 10],
  ['hoa-huong-duong-ruc-ro', 'Hoa Hướng Dương — Sunflower Sunshine', 'modern', 'basic', 'gold', 'arch-botanical', 'floral', '#FFFDF2', '#FFFFFF', '#B57B14', '#3B290A', '#826C44', '#D49117', '#FBE08C', '#F2E4B6', 'Be Vietnam Pro', 'polaroid', 'hoa-mai', 'Sunflower Joy', 'Mở Thiệp Hướng Dương', 'Sắc vàng hướng dương rạng ngời tràn đầy năng lượng tích cực.', 11],
  ['vuon-xuan-sakura', 'Vườn Xuân Sakura — Hoa Anh Đào Nhật Bản', 'interactive', 'pro', 'pink', 'scroll-oriental', 'floral', '#FFF5F8', '#FFFFFF', '#B84A6E', '#3D1925', '#875867', '#D1567F', '#F9C5D7', '#F4D5DF', 'Playfair Display', 'accordion', 'hoa-dao', 'Sakura Blossom', 'Mở Cuộn Hoa Anh Đào', 'Cuộn tranh hoa anh đào Nhật Bản cùng hiệu ứng cánh đào rơi thơ mộng.', 12],
  ['hoa-mau-don-phan', 'Hoa Mẫu Đơn Phấn — Peony Elegance', 'modern', 'pro', 'pink', 'heart-cutout', 'floral', '#FCF4F6', '#FFFFFF', '#9E3E5B', '#3B1924', '#825664', '#BA496B', '#F2BDD0', '#EED1DA', 'Cormorant Garamond', 'flipbook', 'hoa-dao', 'Royal Peony', 'Mở Thiệp Mẫu Đơn', 'Khung trái tim hoa mẫu đơn tượng trưng cho hạnh phúc viên mãn kiêu sa.', 13],
  ['doi-co-hong-mong-mo', 'Đồi Cỏ Hồng Mộng Mơ — Dreamy Meadow', 'modern', 'basic', 'pink', 'polaroid-story', 'heart', '#FDF6F8', '#FFFFFF', '#9C4E68', '#381C26', '#7F5C68', '#B85D7B', '#F0C4D4', '#EDD5DE', 'Lora', 'polaroid', 'hoa-dao', 'Pink Meadow', 'Mở Đồi Cỏ Hồng', '3 tấm Polaroid lãng mạn như đồi cỏ hồng Đà Lạt trong buổi sớm tinh mơ.', 14],
  ['mua-thu-ha-noi', 'Mùa Thu Hà Nội — Nắng Vàng Hoa Sữa', 'modern', 'pro', 'brown', 'stamp-vintage', 'botanical', '#FAF4EA', '#FFFFFF', '#8F4D22', '#362012', '#7D604D', '#AD5E2A', '#ECC49B', '#E8D8C3', 'Lora', 'flipbook', 'la-thu', 'Hanoi Autumn', 'Mở Tem Thu Hà Nội', 'Tem thư mùa thu Hà Nội sâu lắng với lá vàng rơi nhẹ đầy trữ tình.', 15],
  ['suong-som-sapa', 'Sương Sớm Sapa — Mây Trắng Núi Rừng', 'modern', 'basic', 'green', 'magazine-editorial', 'botanical', '#F2F6F4', '#FFFFFF', '#2F5246', '#1B2E28', '#5B736B', '#3A6657', '#BFD6CE', '#D4E3DD', 'Playfair Display', 'accordion', 'tuyet-roi', 'Misty Sapa', 'Mở Thiệp Sapa', 'Bìa tạp chí xanh sương mù tinh khôi hòa cùng tuyết nhẹ lãng mạn.', 16],

  // === GROUP 5: HIỆU ỨNG MỞ THIỆP & CONCEPT SÁNG TẠO (14 mẫu: #87 - #100) ===
  ['phong-bi-tim-oai-huong', 'Phong Bì Tím Oải Hương — Violet Seal', 'interactive', 'pro', 'pink', 'envelope-luxury', 'heart', '#F8F4FC', '#FFFFFF', '#643B8A', '#2B193D', '#70588A', '#7B49A8', '#D9C2F2', '#E4D5F5', 'Playfair Display', 'coverflow', 'hoa-dao', 'Violet Envelope', 'Mở Phong Bì Tím', 'Phong bì rút thiệp màu tím oải hương dịu dàng đầy chất thơ.', 17],
  ['phong-bi-xanh-bac-ha', 'Phong Bì Xanh Bạc Hà — Mint Fresh Seal', 'interactive', 'basic', 'green', 'envelope-luxury', 'botanical', '#F0FAF7', '#FFFFFF', '#1E6B5C', '#143831', '#517A71', '#23826F', '#B6E6DA', '#D0EDE6', 'Be Vietnam Pro', 'heart-mosaic', 'hoa-dao', 'Mint Envelope', 'Mở Phong Bì Bạc Hà', 'Phong bì xanh bạc hà tươi mát, trẻ trung và cực kỳ nổi bật.', 18],
  ['phong-bi-vang-dong', 'Phong Bì Vàng Đồng — Antique Brass Seal', 'interactive', 'pro', 'gold', 'envelope-luxury', 'crown', '#FAF5EB', '#FFFDF8', '#785622', '#302310', '#786549', '#996D2B', '#E8CB8B', '#E5D5B5', 'Cormorant Garamond', 'flipbook', 'kim-tuyen', 'Antique Brass', 'Mở Phong Bì Vàng Đồng', 'Tông vàng đồng cổ điển tinh xảo như thiệp mời quý tộc châu Âu.', 19],
  ['rem-nhung-xanh-navy', 'Rèm Nhung Xanh Navy — Midnight Velvet Gate', 'interactive', 'pro', 'blue', 'gate-heritage', 'sparkle', '#EFF3F8', '#FFFFFF', '#142642', '#122036', '#566982', '#1C355E', '#E3C27A', '#C8D4E6', 'Playfair Display', 'accordion', 'kim-tuyen', 'Midnight Velvet', 'Khai Màn Xanh Navy', 'Mở cánh cửa nhung xanh navy ánh kim đầy sang trọng và huyền bí.', 20],
  ['cua-vom-chau-au', 'Cửa Vòm Châu Âu — European Arch Gate', 'interactive', 'pro', 'white', 'arch-botanical', 'crown', '#F8F6F2', '#FFFFFF', '#4D4238', '#29231E', '#756A60', '#8C7051', '#DEC9AD', '#E5DDD2', 'Cormorant Garamond', 'coverflow', 'hoa-dao', 'European Arch', 'Mở Cửa Vòm Cổ Điển', 'Kiến trúc 3 vòm cổ điển châu Âu thanh lịch cho đám cưới phong cách Tây.', 21],
  ['thu-tay-co-dien-1990', 'Thư Tay Cổ Điển 1990 — Love Letter', 'concept', 'basic', 'brown', 'stamp-vintage', 'heart', '#F7F0E4', '#FFFDF7', '#734B2D', '#332215', '#78604E', '#8F5B36', '#E3C4A3', '#E3D4BE', 'Lora', 'polaroid', 'la-thu', 'Love Letter 1990', 'Mở Bức Thư Tình', 'Tem bưu điện & lá thư tình viết tay thập niên 90 đầy hoài niệm ấm áp.', 22],
  ['buu-thiep-paris-postcard', 'Bưu Thiếp Paris — Vintage Postcard', 'concept', 'pro', 'gold', 'stamp-vintage', 'sparkle', '#FAF5EC', '#FFFDF8', '#705136', '#2E2218', '#756252', '#9C6D44', '#E6C69E', '#E3D5C1', 'Playfair Display', 'flipbook', 'la-thu', 'Postcard From Paris', 'Mở Bưu Thiếp Paris', 'Tem bưu thiếp răng cưa gửi từ kinh đô ánh sáng Paris kèm dấu bưu điện.', 23],
  ['album-phim-35mm-kodak', 'Album Phim 35mm — Kodak Film Roll', 'concept', 'pro', 'dark', 'triptych-film', 'sparkle', '#171512', '#24201B', '#0E0D0B', '#F8F1E3', '#BFB39D', '#E5A93B', '#F7D37C', '#453D32', 'Lora', 'marquee', 'kim-tuyen', '35mm Film Memory', 'Cuộn Phim Kỷ Niệm', '3 khung phim nhựa 35mm cổ điển đi kèm dải phim chạy 2 chiều cực nghệ.', 24, true],
  ['ky-uc-thanh-xuan-polaroid', 'Ký Ức Thanh Xuân — Scrapbook Polaroid', 'concept', 'basic', 'pink', 'polaroid-story', 'heart', '#FFF6F9', '#FFFFFF', '#B54B6B', '#3B1924', '#855A67', '#CC5679', '#F5C2D3', '#F0D3DD', 'Be Vietnam Pro', 'polaroid', 'trai-tim', 'Scrapbook Memories', 'Mở Sổ Ký Ức', 'Nhật ký 3 ảnh Polaroid dán băng keo kèm đếm ngày yêu siêu dễ thương.', 25],
  ['ban-do-hanh-trinh-yeu', 'Bản Đồ Hành Trình Yêu — Travel Atlas', 'concept', 'pro', 'blue', 'overlap-collage', 'sparkle', '#F1F6FA', '#FFFFFF', '#1E4769', '#152E42', '#56728A', '#265B87', '#BAD6EC', '#D2E2F0', 'Be Vietnam Pro', 'coverflow', 'tuyet-roi', 'Love Journey Atlas', 'Khám Phá Hành Trình', 'Hành trình ảnh xếp lớp từ lần đầu gặp gỡ đến điểm dừng chân hạnh phúc.', 26],
  ['cuon-sach-chuyen-tinh', 'Cuốn Sách Chuyện Tình — Chapter One', 'concept', 'basic', 'white', 'magazine-editorial', 'heart', '#FBF9F4', '#FFFFFF', '#4A3E35', '#29221D', '#756960', '#7D634E', '#DFCDBA', '#E8E0D5', 'Lora', 'flipbook', 'la-thu', 'Chapter One: Forever', 'Mở Chương Đầu Tiên', 'Mở ra chương mới của cuốn tiểu thuyết tình yêu đẹp nhất đời bạn.', 27],
  ['da-khuc-violin-dem', 'Dạ Khúc Violin Đêm — Nocturne Symphony', 'concept', 'pro', 'dark', 'ribbon-glass', 'sparkle', '#110D1C', '#1C162E', '#090710', '#F4F0FF', '#B5A8D4', '#A855F7', '#E9D5FF', '#352A54', 'Cormorant Garamond', 'marquee', 'kim-tuyen', 'Midnight Nocturne', 'Nghe Dạ Khúc Cưới', 'Thẻ kính tím dạ khúc huyền bí cho cặp đôi yêu âm nhạc giao hưởng.', 28, true],
  ['sao-bang-nguyen-uoc', 'Sao Băng Nguyện Ước — Shooting Star', 'concept', 'pro', 'dark', 'gala-dark', 'sparkle', '#091224', '#12203D', '#050B17', '#F0F6FF', '#9FB5D6', '#38BDF8', '#FDE047', '#233A66', 'Playfair Display', 'coverflow', 'tuyet-roi', 'Wish Upon A Star', 'Mở Điều Ước Sao Băng', 'Đêm sao băng lấp lánh mang theo lời nguyện ước trăm năm.', 29, true],
  ['song-ngu-hoang-gia-vi-en', 'Song Ngữ Hoàng Gia — Royal Bilingual VI/EN', 'traditional', 'pro', 'gold', 'royal-frame', 'crown', '#FBF8F1', '#FFFFFF', '#6E141B', '#2E1A18', '#786058', '#8C1B24', '#DFBA6E', '#E3D1AE', 'Cormorant Garamond', 'flipbook', 'hoa-mai', 'Royal Bilingual VI • EN', 'Mở Thiệp / Open Card', 'Thiệp cưới hoàng gia đỏ vàng tích hợp nút đổi Song ngữ Việt – Anh tức thì.', 30, false, true],
];

const COUPLE_POOL: CoupleLayoutVariant[] = [
  'editorial-rows',
  'polaroid-taped',
  'song-than-plaque',
  'botanical-arch',
  'museum-mat',
  'classic-crest',
];

const STORY_POOL: StoryLayoutVariant[] = [
  'chapters-scroll',
  'scrapbook-pins',
  'cinema-acts',
  'zigzag-photos',
  'minimal-index',
];

const SCHEDULE_POOL: ScheduleLayoutVariant[] = [
  'ticket-stubs',
  'swiss-timetable',
  'ceremonial-cards',
  'glass-ribbon',
];

function resolveCoupleLayout(layout: DynamicLayoutArchetype, idx: number): CoupleLayoutVariant {
  if (layout === 'gate-heritage' || layout === 'scroll-oriental') return 'song-than-plaque';
  if (layout === 'polaroid-story' || layout === 'stamp-vintage') return 'polaroid-taped';
  if (layout === 'magazine-editorial' || layout === 'diagonal-editorial') return 'editorial-rows';
  if (layout === 'arch-botanical' || layout === 'heart-cutout') return 'botanical-arch';
  if (layout === 'gallery-museum' || layout === 'overlap-collage') return 'museum-mat';
  return COUPLE_POOL[idx % COUPLE_POOL.length];
}

function resolveStoryLayout(layout: DynamicLayoutArchetype, idx: number): StoryLayoutVariant {
  if (layout === 'gala-dark' || layout === 'triptych-film') return 'cinema-acts';
  if (layout === 'polaroid-story' || layout === 'stamp-vintage') return 'scrapbook-pins';
  if (layout === 'magazine-editorial' || layout === 'split-modern') return 'chapters-scroll';
  if (layout === 'gallery-museum' || layout === 'diagonal-editorial') return 'minimal-index';
  return STORY_POOL[idx % STORY_POOL.length];
}

function resolveScheduleLayout(layout: DynamicLayoutArchetype, idx: number): ScheduleLayoutVariant {
  if (layout === 'envelope-luxury' || layout === 'polaroid-story' || layout === 'stamp-vintage' || layout === 'gala-dark') {
    return 'ticket-stubs';
  }
  if (layout === 'split-modern' || layout === 'magazine-editorial' || layout === 'diagonal-editorial' || layout === 'gallery-museum') {
    return 'swiss-timetable';
  }
  if (layout === 'ribbon-glass' || layout === 'overlap-collage' || layout === 'triptych-film') {
    return 'glass-ribbon';
  }
  return SCHEDULE_POOL[idx % SCHEDULE_POOL.length];
}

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
    albumMode,
    effect,
    badgeText,
    openButtonText,
    description,
    photoIdx,
    isDark,
    bilingual,
  ] = s;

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
    thumbnailUrl: photoAt(photoIdx),
    secondaryThumbUrl: photoAt(photoIdx + 11),
    tertiaryThumbUrl: photoAt(photoIdx + 23),
    description,
    demoPersona: DEMO_PERSONAS[(idx + 5) % DEMO_PERSONAS.length],
    isCustomReact: false,
    theme: {
      layout,
      coupleLayout: resolveCoupleLayout(layout, idx),
      storyLayout: resolveStoryLayout(layout, idx),
      scheduleLayout: resolveScheduleLayout(layout, idx),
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
