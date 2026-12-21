export interface LimitedOptionItem {
  key: string;
  label: string;
  short?: string;
  desc?: string;
}

export interface LimitedTemplatePresetConfig {
  code: 'forest-wildlife-3d' | 'christmas-santa-3d' | 'royal-wedding-3d';
  title: string;
  badge: string;
  defaultScene: string;
  defaultDisplayMode: string;
  defaultEffectMode: string;
  scenes: LimitedOptionItem[];
  displayModes: LimitedOptionItem[];
  effectModes: LimitedOptionItem[];
}

export const LIMITED_TEMPLATE_CONFIGS: Record<string, LimitedTemplatePresetConfig> = {
  'forest-wildlife-3d': {
    code: 'forest-wildlife-3d',
    title: 'Cấu Hình Bản Limited — Sơn Lâm Kỳ Cảnh 3D',
    badge: 'Sơn Lâm 3D',
    defaultScene: 'pine-dawn',
    defaultDisplayMode: 'diorama-3d',
    defaultEffectMode: 'wildlife-3d',
    scenes: [
      { key: 'pine-dawn', label: 'Rừng Thông Sương Sớm', short: 'Rừng Thông' },
      { key: 'jade-waterfall', label: 'Thác Nước Ngọc Bích', short: 'Thác Nước' },
      { key: 'stag-forest', label: 'Rừng Hươu Nắng Chiều', short: 'Rừng Hươu' },
      { key: 'sunset-valley', label: 'Thung Lũng Hoàng Hôn', short: 'Thung Lũng' },
      { key: 'starry-peak', label: 'Đỉnh Núi Đêm Sao', short: 'Đêm Sao' },
    ],
    displayModes: [
      { key: 'diorama-3d', label: 'Rạp 3D Toàn Cảnh' },
      { key: 'natgeo-editorial', label: 'Tạp Chí Thiên Nhiên' },
      { key: 'woodland-book', label: 'Sách Cổ Tích Mở Đôi' },
      { key: 'split-panorama', label: 'Chia Đôi Toàn Cảnh' },
      { key: 'triptych-cinema', label: '3 Khung Phim Điện Ảnh' },
    ],
    effectModes: [
      { key: 'wildlife-3d', label: 'Bồ Câu Trắng & Bướm 3D' },
      { key: 'fireflies', label: 'Đom Đóm Rừng Đêm' },
      { key: 'sunbeams', label: 'Nắng Xuyên Tán & Bướm' },
      { key: 'forest-rain', label: 'Mưa Rừng & Sương Mù' },
      { key: 'alpine-snow', label: 'Tuyết Rừng Thông' },
    ],
  },
  'christmas-santa-3d': {
    code: 'christmas-santa-3d',
    title: 'Cấu Hình Bản Limited — Giáng Sinh An Lành 3D',
    badge: 'Giáng Sinh 3D',
    defaultScene: 'pine-lights',
    defaultDisplayMode: 'xmas-diorama',
    defaultEffectMode: 'snow-sleigh',
    scenes: [
      { key: 'pine-lights', label: 'Đêm Thông Ánh Đèn', short: 'Thông Đêm' },
      { key: 'velvet-stockings', label: 'Tất Nhung & Quả Châu Đỏ', short: 'Tất Nhung Đỏ' },
      { key: 'golden-bauble', label: 'Lò Sưởi & Quả Châu Vàng', short: 'Quả Châu Vàng' },
      { key: 'gift-night', label: 'Đêm Quà Tặng Giáng Sinh', short: 'Đêm Quà Noel' },
    ],
    displayModes: [
      { key: 'xmas-diorama', label: 'Thiệp Tuyết 3D' },
      { key: 'north-pole-letter', label: 'Thư Bắc Cực Mở Đôi' },
      { key: 'xmas-vogue', label: 'Tạp Chí Noel' },
      { key: 'winter-triptych', label: '3 Khung Phim Đông' },
    ],
    effectModes: [
      { key: 'snow-sleigh', label: 'Tuyết Rơi & Xe Tuần Lộc' },
      { key: 'crystal-blizzard', label: 'Bão Tuyết Pha Lê 3D' },
      { key: 'golden-lights', label: 'Ánh Kim & Đèn Lễ Hội' },
      { key: 'silent-night', label: 'Đêm An Lành Lấp Lánh' },
    ],
  },
  'royal-wedding-3d': {
    code: 'royal-wedding-3d',
    title: 'Cấu Hình Bản Limited — Lễ Đường Hoàng Gia 3D',
    badge: 'Lễ Đường 3D',
    defaultScene: 'crimson-ballroom',
    defaultDisplayMode: 'grand-arch-3d',
    defaultEffectMode: 'petals-doves',
    scenes: [
      { key: 'crimson-ballroom', label: 'Lễ Đường Hoa Hồng & Ánh Nến', short: 'Hoa Hồng Đỏ' },
      { key: 'ivory-cathedral', label: 'Thánh Đường Hoa Lan Trắng', short: 'Thánh Đường' },
      { key: 'blush-garden', label: 'Vườn Hoa Hồng Hoàng Hôn', short: 'Vườn Hoa Hồng' },
      { key: 'starlight-gala', label: 'Dạ Tiệc Pha Lê Đêm Sao', short: 'Dạ Tiệc 5 Sao' },
    ],
    displayModes: [
      { key: 'grand-arch-3d', label: 'Cổng Hoa 3D Toàn Cảnh' },
      { key: 'royal-book', label: 'Thiệp Gấp Đôi Hoàng Gia' },
      { key: 'vogue-editorial', label: 'Tạp Chí Cưới 5 Sao' },
      { key: 'cinema-triptych', label: '3 Khung Phim Lễ Đường' },
    ],
    effectModes: [
      { key: 'petals-doves', label: 'Cánh Hoa Hồng & Bồ Câu 3D' },
      { key: 'champagne-gold', label: 'Mưa Kim Tuyến Vàng Champagne' },
      { key: 'romantic-hearts', label: 'Hoa Đào & Trái Tim Rơi' },
      { key: 'candlelight-glow', label: 'Ánh Nến Lung Linh Đêm Tiệc' },
    ],
  },
};

export function isLimitedTemplateCode(code: string): boolean {
  return Boolean(LIMITED_TEMPLATE_CONFIGS[code]);
}

export function resolveLimitedOption<T extends string>(
  raw: string | undefined,
  allowed: readonly T[],
  fallback: T
): T {
  if (raw && (allowed as readonly string[]).includes(raw)) {
    return raw as T;
  }
  return fallback;
}
