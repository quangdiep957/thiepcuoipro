import Link from 'next/link';
import { Heart } from 'lucide-react';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/api';
import { SiteAmbientControl } from '@/components/effects/AmbientEffectsOverlay';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B1E24] text-white">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <span className="font-serif-luxury text-lg font-bold text-white">{BRAND_NAME}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-400">
              Nền tảng SaaS tạo thiệp cưới online chuẩn xu hướng 2026 — tối ưu hiển thị siêu mượt
              trên Zalo, Facebook Messenger, tích hợp cá nhân hóa tên khách mời, RSVP xuất Excel và
              VietQR mừng cưới tự động.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Khám phá</h4>
            <ul className="mt-3 space-y-2 text-sm text-stone-400">
              <li>
                <Link href="/templates" className="hover:text-white transition">
                  Kho 100 mẫu thiệp 2026
                </Link>
              </li>
              <li>
                <Link href="/huong-dan" className="hover:text-white transition">
                  Hướng dẫn tạo thiệp A–Z
                </Link>
              </li>
              <li>
                <Link href="/mau-thiep/wax-seal-red" className="hover:text-white transition">
                  Mẫu Phong Bì Dấu Sáp
                </Link>
              </li>
              <li>
                <Link href="/mau-thiep/nhat-binh-royal" className="hover:text-white transition">
                  Mẫu Cổ Phục Nhật Bình
                </Link>
              </li>
              <li>
                <Link href="/mau-thiep/spotify-playlist" className="hover:text-white transition">
                  Mẫu Spotify Playlist
                </Link>
              </li>
              <li>
                <Link href="/#bang-gia" className="hover:text-white transition">
                  Bảng giá dịch vụ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Hỗ trợ</h4>
            <ul className="mt-3 space-y-2 text-sm text-stone-400">
              <li>Hotline / Zalo: 0988 123 456</li>
              <li>Email: support@{BRAND_DOMAIN}</li>
              <li>Chính sách Studio & Đại lý</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} {BRAND_NAME} ({BRAND_DOMAIN}). Mọi quyền được bảo lưu.
        </div>
      </div>
      <SiteAmbientControl defaultEffect="hoa-dao" />
    </footer>
  );
}
