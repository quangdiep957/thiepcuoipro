export interface WeddingTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  license: string;
  url: string;
}

/**
 * 9 Licensed (Public Domain / Creative Commons) Real-Instrument Wedding MP3 Tracks
 * Self-hosted on Edge CDN (/music/*.mp3) for <200ms instant playback on Zalo & iOS Safari,
 * zero YouTube scripts, and zero third-party cookies.
 */
export const WEDDING_MUSIC_LIBRARY: WeddingTrack[] = [
  {
    id: 'canon-in-d-strings',
    title: 'Canon in D (Hòa Tấu Hoàng Gia)',
    artist: 'Johann Pachelbel • Kevin MacLeod',
    mood: 'Lễ đường / Kinh điển',
    license: 'CC BY 3.0',
    url: '/music/canon-in-d-strings.mp3',
  },
  {
    id: 'canon-in-d-piano',
    title: 'Canon in D (Độc Tấu Piano)',
    artist: 'Johann Pachelbel • Lee Galloway',
    mood: 'Piano dịu êm / Lãng mạn',
    license: 'CC BY-SA 3.0',
    url: '/music/canon-in-d-piano.mp3',
  },
  {
    id: 'canon-in-d-guitar',
    title: 'Canon in D (Acoustic Guitar)',
    artist: 'Johann Pachelbel • Aitua',
    mood: 'Sân vườn / Ngọt ngào',
    license: 'CC BY-SA 4.0',
    url: '/music/canon-in-d-guitar.mp3',
  },
  {
    id: 'wedding-march',
    title: 'Hành Khúc Hôn Lễ (Wedding March)',
    artist: 'Felix Mendelssohn • Giao hưởng',
    mood: 'Nghi lễ / Tiến vào lễ đường',
    license: 'Public Domain',
    url: '/music/wedding-march.mp3',
  },
  {
    id: 'clair-de-lune',
    title: 'Ánh Trăng Tình Yêu (Clair de Lune)',
    artist: 'Claude Debussy • Piano',
    mood: 'Tối giản Hàn Quốc / Tinh tế',
    license: 'Public Domain',
    url: '/music/clair-de-lune.mp3',
  },
  {
    id: 'chopin-nocturne',
    title: 'Dạ Khúc Hạnh Phúc (Nocturne Op.9)',
    artist: 'Frédéric Chopin • Piano',
    mood: 'Dạ tiệc / Sang trọng',
    license: 'Public Domain',
    url: '/music/chopin-nocturne.mp3',
  },
  {
    id: 'gymnopedie-no1',
    title: 'Chiều Thu Đà Lạt (Gymnopédie No.1)',
    artist: 'Erik Satie • Kevin MacLeod',
    mood: 'Thiên nhiên / Sơn Lâm 3D',
    license: 'CC BY 3.0',
    url: '/music/gymnopedie-no1.mp3',
  },
  {
    id: 'liebestraum-no3',
    title: 'Giấc Mơ Tình Yêu (Liebestraum)',
    artist: 'Franz Liszt • Piano',
    mood: 'Cổ điển / Xúc động',
    license: 'CC BY-SA 2.0',
    url: '/music/liebestraum-no3.mp3',
  },
  {
    id: 'christmas-merry',
    title: 'Giáng Sinh An Lành (Merry Christmas)',
    artist: 'U.S. Air Force Band',
    mood: 'Mùa đông / Giáng Sinh 3D',
    license: 'Public Domain',
    url: '/music/christmas-merry.mp3',
  },
];

export const DEFAULT_WEDDING_MUSIC_URL = WEDDING_MUSIC_LIBRARY[0].url;

export function resolveDefaultMusicForTemplate(templateCode?: string): string {
  switch (templateCode) {
    case 'christmas-santa-3d':
      return '/music/christmas-merry.mp3';
    case 'forest-wildlife-3d':
    case 'rung-thong-da-lat':
    case 'greenery-watercolor':
      return '/music/gymnopedie-no1.mp3';
    case 'royal-wedding-3d':
    case 'golden-marble-luxury':
      return '/music/wedding-march.mp3';
    case 'korean-minimalist':
    case 'ocean-blue-elegance':
      return '/music/clair-de-lune.mp3';
    case 'vintage-cinema':
    case 'album-phim-35mm-kodak':
      return '/music/chopin-nocturne.mp3';
    default:
      return DEFAULT_WEDDING_MUSIC_URL;
  }
}

export function extractYouTubeVideoId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match?.[1]) return match[1];
  }
  return null;
}

export interface WeddingFontOption {
  id: string;
  label: string;
  styleNote: string;
  cssVar: string;
}

export const WEDDING_FONT_OPTIONS: WeddingFontOption[] = [
  {
    id: 'Playfair Display',
    label: 'Playfair Display',
    styleNote: 'Sang trọng chuẩn tạp chí cưới',
    cssVar: 'var(--font-playfair), Georgia, serif',
  },
  {
    id: 'Cormorant Garamond',
    label: 'Cormorant Garamond',
    styleNote: 'Cổ điển, quý phái hoàng gia',
    cssVar: 'var(--font-cormorant), Georgia, serif',
  },
  {
    id: 'Lora',
    label: 'Lora Editorial',
    styleNote: 'Mềm mại, dễ đọc cho mọi lứa tuổi',
    cssVar: 'var(--font-lora), Georgia, serif',
  },
  {
    id: 'Be Vietnam Pro',
    label: 'Be Vietnam Pro',
    styleNote: 'Hiện đại, trẻ trung Gen Z',
    cssVar: 'var(--font-be-vietnam), ui-sans-serif, sans-serif',
  },
];
