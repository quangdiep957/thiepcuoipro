import Link from 'next/link';
import { Heart, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/api';
import { SiteAmbientControl } from '@/components/effects/AmbientEffectsOverlay';

const OWNER_NAME = 'Bùi Quang Điệp';
const OWNER_PHONE_RAW = '0911067145';
const OWNER_PHONE_DISPLAY = '0911 067 145';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B1E24] text-white">
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="font-serif-luxury text-lg font-bold text-white">{BRAND_NAME}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">
              Thương hiệu thiệp cưới online hàng đầu 2026 với 100 mẫu thiết kế độc bản, 8 hiệu ứng
              Album 3D/Lật sách, cá nhân hóa tên khách mời Zalo, RSVP xuất Excel và hộp mừng cưới
              VietQR tự động.
            </p>
            <p className="mt-3 text-xs text-stone-300">
              Chủ sở hữu &amp; Chịu trách nhiệm nội dung:{' '}
              <strong className="text-white">{OWNER_NAME}</strong>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Khám phá</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              <li>
                <Link href="/templates" className="hover:text-white transition">
                  Kho 100 mẫu thiệp 2026
                </Link>
              </li>
              <li>
                <Link href="/#ve-chung-toi" className="hover:text-white transition">
                  Về thương hiệu {BRAND_NAME}
                </Link>
              </li>
              <li>
                <Link href="/#feedback" className="hover:text-white transition">
                  Feedback cặp đôi &amp; Studio
                </Link>
              </li>
              <li>
                <Link href="/#bang-gia" className="hover:text-white transition">
                  Bảng giá dịch vụ
                </Link>
              </li>
              <li>
                <Link href="/huong-dan" className="hover:text-white transition">
                  Hướng dẫn tạo thiệp A–Z
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Liên hệ &amp; Hỗ trợ
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-stone-300">
              <li>
                Chủ sở hữu: <strong className="text-white">{OWNER_NAME}</strong>
              </li>
              <li>
                Hotline / Zalo:{' '}
                <a
                  href={`tel:${OWNER_PHONE_RAW}`}
                  className="font-mono font-bold text-amber-300 hover:underline"
                >
                  {OWNER_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`https://zalo.me/${OWNER_PHONE_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-300 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Nhắn Zalo tư vấn ngay
                </a>
              </li>
              <li>Email: support@{BRAND_DOMAIN}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 text-center text-xs text-stone-300">
          © {new Date().getFullYear()} {BRAND_NAME} ({BRAND_DOMAIN}) — Chủ sở hữu: {OWNER_NAME} •
          Hotline/Zalo: {OWNER_PHONE_DISPLAY}. Mọi quyền được bảo lưu.
        </div>
      </div>

      {/* Floating Quick Zalo + Call Action Buttons (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <a
          href={`https://zalo.me/${OWNER_PHONE_RAW}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Nhắn Zalo tư vấn ${OWNER_NAME} (${OWNER_PHONE_DISPLAY})`}
          title={`Nhắn Zalo ${OWNER_NAME} (${OWNER_PHONE_DISPLAY})`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0057D9] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-700/30 hover:scale-105 transition"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Zalo tư vấn</span>
        </a>
        <a
          href={`tel:${OWNER_PHONE_RAW}`}
          aria-label={`Gọi Hotline ${OWNER_PHONE_DISPLAY}`}
          title={`Gọi Hotline ${OWNER_PHONE_DISPLAY}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E24] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#8B1E24]/30 hover:scale-105 transition"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{OWNER_PHONE_DISPLAY}</span>
        </a>
      </div>

      <SiteAmbientControl defaultEffect="hoa-dao" />
    </footer>
  );
}
