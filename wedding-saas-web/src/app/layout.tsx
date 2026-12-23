import type { Metadata, Viewport } from 'next';
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Dancing_Script,
  Lora,
  Playfair_Display,
} from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { BRAND_NAME, SITE_URL } from '@/lib/api';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ['vietnamese', 'latin'],
  weight: ['600', '700'],
  style: ['normal'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ['vietnamese', 'latin'],
  weight: ['600', '700'],
  style: ['normal'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: false,
});

const dancingScript = Dancing_Script({
  subsets: ['vietnamese', 'latin'],
  weight: ['600'],
  variable: '--font-dancing-script',
  display: 'swap',
  preload: true,
});

const lora = Lora({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Tạo Thiệp Cưới Online Cao Cấp 2026 | 100 Mẫu Độc Lạ & VietQR`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    'Nền tảng tạo thiệp cưới online chuẩn xu hướng 2026 với 100 mẫu thiệp & concept độc lạ: phong bì đỏ trầm lịch trái tim, cổ phục Nhật Bình, song ngữ Việt-Anh, Spotify, Báo Hỷ, cá nhân hóa Zalo, RSVP xuất Excel & VietQR.',
  keywords: [
    'thiệp hỷ',
    'thiệp hỷ online',
    'tạo thiệp cưới online',
    'thiệp cưới online',
    'thiệp cưới điện tử',
    'mẫu thiệp cưới online đẹp 2026',
    'thiệp cưới online miễn phí',
    'thiệp cưới dấu sáp online',
    'thiệp cưới gửi zalo hiện tên khách',
    'thiệp cưới có mã qr mừng cưới',
    'thiephy',
  ],
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Tạo Thiệp Cưới Online Đẳng Cấp Trong 3 Phút`,
    description:
      '100 mẫu thiệp cưới & concept độc lạ 2026, 8 hiệu ứng Album 3D/Lật sách, tối ưu hiển thị Zalo/Mobile, cá nhân hóa tên khách mời ?g=, xác nhận RSVP xuất Excel & VietQR tự động.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} — Tạo Thiệp Cưới Online 2026`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_NAME} — Tạo Thiệp Cưới Online Cao Cấp 2026`,
    description:
      'Tạo thiệp cưới online đẹp trong 3 phút với 100 mẫu độc lạ, 8 hiệu ứng Album, cá nhân hóa Zalo, RSVP & VietQR.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#8B1E24',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${playfair.variable} ${cormorant.variable} ${dancingScript.variable} ${lora.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-dvh-safe font-sans antialiased selection:bg-rose-200 selection:text-rose-950">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
