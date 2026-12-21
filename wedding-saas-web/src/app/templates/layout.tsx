import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Kho 17 Mẫu Thiệp Cưới Online 2026',
  description:
    'Khám phá và lọc 17 mẫu thiệp cưới online & concept độc lạ 2026: Dấu sáp đỏ, Cửa Song Hỷ, Cổ phục Nhật Bình, Spotify, Báo Hỷ, Vé Concert, Hộ chiếu Passport.',
  alternates: { canonical: `${SITE_URL}/templates` },
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
