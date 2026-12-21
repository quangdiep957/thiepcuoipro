import type { MetadataRoute } from 'next';
import { BRAND_NAME } from '@/lib/api';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} — Tạo Thiệp Cưới Online Cao Cấp`,
    short_name: BRAND_NAME,
    description:
      'Nền tảng tạo thiệp cưới online 2026 với 100 mẫu độc lạ, cá nhân hóa tên khách mời Zalo, RSVP xuất Excel & VietQR mừng cưới.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf7f5',
    theme_color: '#8B1E24',
    lang: 'vi',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
