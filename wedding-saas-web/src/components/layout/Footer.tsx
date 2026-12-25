import Link from 'next/link';
import { ArrowUpRight, Clock, Mail, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/api';
import { SiteAmbientControl } from '@/components/effects/AmbientEffectsOverlay';

const OWNER_NAME = 'Bùi Quang Điệp';
const OWNER_PHONE_RAW = '0911067145';
const OWNER_PHONE_DISPLAY = '0911 067 145';

export function Footer() {
  return (
    <footer className="border-t border-[#2C2523] bg-[#161211] text-[#E7E2DC]">
      {/* Subtle gold hairline accent */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C89B3C]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo variant="dark" size="md" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C7BFB7]">
              Nền tảng thiệp cưới online đẳng cấp tạp chí với 100 mẫu thiết kế độc bản, 8 hiệu ứng
              Album 3D / Lật sách, cá nhân hóa tên khách mời Zalo, xác nhận RSVP xuất Excel và hộp
              mừng cưới VietQR tự động 24/7.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-[#E7E2DC]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E8C56E]" aria-hidden="true" />
              <span>
                Chủ sở hữu &amp; Chịu trách nhiệm: <strong className="text-white">{OWNER_NAME}</strong>
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C56E]">
              Khám phá
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4CCC4]">
              {[
                { href: '/templates', label: 'Kho 100 mẫu thiệp 2026' },
                { href: '/#ve-chung-toi', label: `Về thương hiệu ${BRAND_NAME}` },
                { href: '/#feedback', label: 'Đánh giá cặp đôi & Studio' },
                { href: '/#bang-gia', label: 'Bảng giá dịch vụ' },
                { href: '/huong-dan', label: 'Hướng dẫn tạo thiệp A–Z' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 py-0.5 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C56E]">
              Liên hệ &amp; Tư vấn 1–1
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#D4CCC4]">
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#E8C56E]" aria-hidden="true" />
                <span>
                  Hotline / Zalo:{' '}
                  <a
                    href={`tel:${OWNER_PHONE_RAW}`}
                    className="tabular-nums font-bold text-white transition-colors hover:text-[#E8C56E]"
                  >
                    {OWNER_PHONE_DISPLAY}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E8C56E]" aria-hidden="true" />
                <span>support@{BRAND_DOMAIN}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#E8C56E]" aria-hidden="true" />
                <span>08:00 – 23:00 mỗi ngày (Cả T7 &amp; CN)</span>
              </li>
              <li className="pt-1">
                <a
                  href={`https://zalo.me/${OWNER_PHONE_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Nhắn Zalo tư vấn ngay</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A89F96] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} ({BRAND_DOMAIN}) — Chủ sở hữu: {OWNER_NAME}.
          </p>
          <p className="tabular-nums">Hotline / Zalo: {OWNER_PHONE_DISPLAY} • Mọi quyền được bảo lưu.</p>
        </div>
      </div>

      {/* Compact, non-obstructive Quick Contact Dock (Bottom-Right) */}
      <div
        aria-label="Liên hệ nhanh"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-[#E5DDD4]/80 bg-white/95 p-1.5 shadow-[0_12px_32px_-8px_rgba(20,17,16,0.25)] backdrop-blur-md"
      >
        <a
          href={`https://zalo.me/${OWNER_PHONE_RAW}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Nhắn Zalo tư vấn ${OWNER_NAME} (${OWNER_PHONE_DISPLAY})`}
          title={`Nhắn Zalo ${OWNER_NAME}`}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0057D9] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#0046B3]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Zalo</span>
        </a>
        <a
          href={`tel:${OWNER_PHONE_RAW}`}
          aria-label={`Gọi Hotline ${OWNER_PHONE_DISPLAY}`}
          title={`Gọi Hotline ${OWNER_PHONE_DISPLAY}`}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#8B1E24] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#6E151B]"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">{OWNER_PHONE_DISPLAY}</span>
        </a>
      </div>

      <SiteAmbientControl defaultEffect="hoa-dao" />
    </footer>
  );
}
