export interface WeddingTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  url: string;
}

export const WEDDING_MUSIC_LIBRARY: WeddingTrack[] = [
  {
    id: 'canon-in-d',
    title: 'Canon in D Major',
    artist: 'Pachelbel — Giao hưởng kinh điển',
    mood: 'Kinh điển',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Canon%20in%20D%20Major.mp3',
  },
  {
    id: 'touching-moments',
    title: 'Touching Moments (Piano)',
    artist: 'Piano & Strings lãng mạn',
    mood: 'Lãng mạn',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Touching%20Moments%20Two%20-%20Higher.mp3',
  },
  {
    id: 'gymnopedie',
    title: 'Gymnopédie No. 1',
    artist: 'Erik Satie — Piano Pháp dịu êm',
    mood: 'Hàn Quốc / Tối giản',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No%201.mp3',
  },
  {
    id: 'heartwarming',
    title: 'Heartwarming',
    artist: 'Acoustic ngọt ngào & ấm áp',
    mood: 'Ấm áp',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3',
  },
  {
    id: 'sovereign',
    title: 'Sovereign Royal',
    artist: 'Hòa tấu cung đình trang trọng',
    mood: 'Hoàng gia / Cổ phục',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Sovereign.mp3',
  },
  {
    id: 'carefree',
    title: 'Carefree Ukulele',
    artist: 'Vui tươi, trẻ trung cho tiệc ngoài trời',
    mood: 'Sân vườn / Gen Z',
    url: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3',
  },
];

export const DEFAULT_WEDDING_MUSIC_URL = WEDDING_MUSIC_LIBRARY[0].url;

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
