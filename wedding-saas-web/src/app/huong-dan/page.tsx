import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BRAND_NAME, SITE_URL } from '@/lib/api';

export const metadata: Metadata = {
  title: `Hướng Dẫn Tạo Thiệp Cưới Online 2026 Từ A–Z | ${BRAND_NAME}`,
  description:
    'Hướng dẫn chi tiết cách tạo thiệp cưới online đẹp trong 3 phút: chọn mẫu hot trend, tạo link cá nhân hóa tên khách mời gửi Zalo, tích hợp VietQR mừng cưới và xuất Excel RSVP.',
  keywords: [
    'cách tạo thiệp cưới online',
    'hướng dẫn làm thiệp cưới điện tử',
    'gửi thiệp cưới online qua zalo hiện tên khách',
    'tạo qr mừng cưới',
    'thiệp cưới online 2026',
  ],
  alternates: { canonical: `${SITE_URL}/huong-dan` },
};

const STEPS = [
  {
    num: '01',
    step: 'Bước 1',
    title: 'Chọn 1 trong 100 mẫu thiệp cưới & concept độc lạ 2026',
    content:
      'Khám phá kho mẫu đa dạng từ Phong bì dấu sáp, Cửa mở Song Hỷ, Cổ phục Nhật Bình Hoàng Cung đến các concept Gen Z như Spotify Playlist, Báo Hỷ The Wedding Times, Vé Concert, Hộ Chiếu Passport hay 3 phiên bản Limited 3D. Bạn có thể đổi mẫu bất cứ lúc nào mà không mất dữ liệu đã nhập.',
  },
  {
    num: '02',
    step: 'Bước 2',
    title: 'Tùy chỉnh thông tin Cô Dâu, Chú Rể, ảnh cưới & nhạc nền theo thời gian thực',
    content:
      'Trong trình tạo thiệp 2 cột Live Builder, bạn điền họ tên, thông tin song thân hai họ, lịch trình lễ cưới (kèm ngày âm lịch và link Google Maps), tải ảnh cưới trực tiếp (hệ thống tự nén sang WebP siêu nhẹ cho Zalo) và xem ngay giao diện trên khung điện thoại bên phải.',
  },
  {
    num: '03',
    step: 'Bước 3',
    title: 'Thêm danh sách khách mời & copy lời mời Zalo cá nhân hóa (?g=)',
    content:
      'Dán danh sách khách mời để hệ thống tự sinh link riêng (ví dụ: thiephy.vn/minh-tuan-thu-ha?g=anh-hoang-nam). Khi gửi qua Zalo hoặc Messenger, ảnh bìa cùng tiêu đề sẽ hiện sắc nét và trang thiệp chào đích danh từng vị khách.',
  },
  {
    num: '04',
    step: 'Bước 4',
    title: 'Kích hoạt VietQR tự động 24/7 & theo dõi RSVP xuất file Excel',
    content:
      'Quét mã VietQR để gỡ hoàn toàn watermark và kích hoạt lưu trữ 6–12 tháng tự động chỉ sau vài giây. Theo dõi số lượng khách xác nhận tham dự, đọc lời chúc phúc và tải danh sách Excel (.xlsx) để chốt bàn tiệc chính xác.',
  },
];

export default function GuidePage() {
  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cách tạo thiệp cưới online đẹp & gửi Zalo cá nhân hóa năm 2026',
    description:
      '4 bước đơn giản tạo website thiệp cưới online có nhạc nền MP3 bản quyền, VietQR mừng cưới và quản lý RSVP xuất Excel tại Thiệp Hỷ.',
    totalTime: 'PT3M',
    step: STEPS.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      text: s.content,
    })),
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <article className="atelier-card rounded-[2rem] p-6 sm:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B1E24]/20 bg-[#FDF6F6] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Cẩm Nang Cưới 2026
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Hoàn thiện chỉ trong 3 phút
            </span>
          </div>

          <h1 className="mt-4 font-serif-luxury text-3xl font-bold leading-tight text-[#141110] sm:text-4xl">
            Hướng Dẫn Tạo Thiệp Cưới Online Đẹp Trong 3 Phút: Gửi Zalo Hiện Tên Khách &amp; Quản Lý
            RSVP
          </h1>
          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#44403C]">
            Thiệp cưới online đang trở thành xu hướng tất yếu của các cặp đôi hiện đại năm 2026:
            tiết kiệm chi phí in ấn, gửi mời nhanh tới bạn bè ở xa qua Zalo/Messenger, tích hợp chỉ
            đường Google Maps, mã VietQR mừng cưới tinh tế và tự động thống kê số khách tham dự.
          </p>

          {/* 4 Editorial Steps */}
          <ol className="mt-10 space-y-5">
            {STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-4 rounded-2xl border border-[#E5DDD4] bg-[#FAF7F3] p-5 sm:flex-row sm:items-start sm:p-6"
              >
                <span className="tabular-nums inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B1E24] font-display-heritage text-xl font-bold text-white shadow-xs">
                  {item.num}
                </span>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
                    {item.step}
                  </span>
                  <h2 className="mt-1 font-serif-luxury text-xl font-bold text-[#141110]">
                    {item.title}
                  </h2>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#44403C]">
                    {item.content}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Pro Tips Box */}
          <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6">
            <h2 className="font-serif-luxury text-xl font-bold text-emerald-950">
              Mẹo giúp thiệp cưới online tải siêu nhanh &amp; hiển thị đẹp trên Zalo
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-emerald-950/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                  aria-hidden="true"
                />
                <span>
                  Chọn ảnh bìa tỷ lệ dọc (3:4 hoặc 4:5) rõ mặt hai bạn để khi gửi link Zalo hiện ảnh
                  thu nhỏ sắc nét.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                  aria-hidden="true"
                />
                <span>
                  Tải ảnh trực tiếp qua trình tạo thiệp của {BRAND_NAME} để ảnh tự động nén sang
                  định dạng WebP nhẹ hơn 70%.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                  aria-hidden="true"
                />
                <span>
                  Dùng tính năng nhập nhanh danh sách khách mời để tạo link ?g= riêng — tỷ lệ khách
                  bấm RSVP tăng gấp 3 lần.
                </span>
              </li>
            </ul>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 border-t border-[#EFE8E0] pt-8">
            <Link
              href="/login?mode=register"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#8B1E24] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Bắt đầu tạo thiệp miễn phí
            </Link>
            <Link
              href="/templates"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D4C8BC] bg-white px-6 py-3 text-sm font-semibold text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9]"
            >
              <span>Xem đủ 100 mẫu thiệp 2026</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
