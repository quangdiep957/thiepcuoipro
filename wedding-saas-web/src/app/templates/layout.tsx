import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Kho 23 Mẫu Thiệp Cưới Online 2026',
  description:
    'Khám phá và lọc 23 mẫu thiệp cưới online & concept độc lạ 2026: Phong bì đỏ trầm, Nâu Mocha, Xanh Dương, Vàng Cẩm Thạch, Hồng Phấn, Song Ngữ VI/EN, Nhật Bình, Spotify, Báo Hỷ.',
  alternates: { canonical: `${SITE_URL}/templates` },
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
