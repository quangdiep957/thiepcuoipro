import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Kho 100 Mẫu Thiệp Cưới Online 2026',
  description:
    'Khám phá và lọc 100 mẫu thiệp cưới online & concept độc lạ 2026 theo màu sắc & phong cách: Truyền thống, Cổ phục Nhật Bình, Hàn Quốc, Đà Lạt, Phong bì, Song ngữ VI/EN, Spotify, Báo Hỷ.',
  alternates: { canonical: `${SITE_URL}/templates` },
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
