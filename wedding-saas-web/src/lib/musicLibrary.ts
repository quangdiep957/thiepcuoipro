export interface WeddingTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  url: string;
}

export const WEDDING_MUSIC_LIBRARY: WeddingTrack[] = [
  {
    id: 'ngay-dau-tien',
    title: 'Ngày Đầu Tiên',
    artist: 'Đức Phúc',
    mood: 'Lễ cưới / Lãng mạn',
    url: 'https://www.youtube.com/watch?v=rIXhXaQ8tiM',
  },
  {
    id: 'em-dong-y-i-do',
    title: 'Em Đồng Ý (I Do)',
    artist: 'Đức Phúc x 911 x Khắc Hưng',
    mood: 'Cầu hôn / Quốc dân',
    url: 'https://www.youtube.com/watch?v=IOe0tNoUGv8',
  },
  {
    id: 'hon-ca-yeu',
    title: 'Hơn Cả Yêu',
    artist: 'Đức Phúc',
    mood: 'Ngọt ngào / Ấm áp',
    url: 'https://www.youtube.com/watch?v=__kGJZ-kPno',
  },
  {
    id: 'cuoi-nhau-di',
    title: 'Cưới Nhau Đi (Yes I Do)',
    artist: 'Bùi Anh Tuấn & Hiền Hồ',
    mood: 'Tưng bừng / Rước dâu',
    url: 'https://www.youtube.com/watch?v=o_lN37OAJ9U',
  },
  {
    id: 'le-duong',
    title: 'Lễ Đường',
    artist: 'Kai Đinh',
    mood: 'Lễ đường / Hiện đại',
    url: 'https://www.youtube.com/watch?v=XqgyD0yadH0',
  },
  {
    id: 'anh-nang-cua-anh',
    title: 'Ánh Nắng Của Anh',
    artist: 'Đức Phúc',
    mood: 'Ballad / Dịu êm',
    url: 'https://www.youtube.com/watch?v=ds_U7Ifvsx4',
  },
  {
    id: 'mot-nha',
    title: 'Một Nhà',
    artist: 'Da LAB',
    mood: 'Vui tươi / Gen Z',
    url: 'https://www.youtube.com/watch?v=TKlXc3iywoM',
  },
  {
    id: 'ta-la-cua-nhau',
    title: 'Ta Là Của Nhau',
    artist: 'Đông Nhi & Ông Cao Thắng',
    mood: 'Hạnh phúc / Rộn ràng',
    url: 'https://www.youtube.com/watch?v=XO9Gqz32ceE',
  },
  {
    id: 'noi-nay-co-anh',
    title: 'Nơi Này Có Anh',
    artist: 'Sơn Tùng M-TP',
    mood: 'Trẻ trung / Ngọt ngào',
    url: 'https://www.youtube.com/watch?v=FN7ALfpGxiI',
  },
];

export const DEFAULT_WEDDING_MUSIC_URL = WEDDING_MUSIC_LIBRARY[0].url;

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
