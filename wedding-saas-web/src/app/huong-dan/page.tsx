import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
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
    step: 'Bước 1',
    title: 'Chọn 1 trong 100 mẫu thiệp cưới & concept độc lạ 2026',
    content:
      'Khám phá kho mẫu đa dạng từ Phong bì dấu sáp, Cửa mở Song Hỷ, Cổ phục Nhật Bình Hoàng Cung đến các concept Gen Z như Spotify Playlist, Báo Hỷ The Wedding Times, Vé Concert, Hộ Chiếu Passport hay Concept IT / Y Tế / Văn Phòng. Bạn có thể đổi mẫu bất cứ lúc nào mà không mất dữ liệu đã nhập.',
  },
  {
    step: 'Bước 2',
    title: 'Tùy chỉnh thông tin Cô Dâu, Chú Rể, ảnh cưới & nhạc nền theo thời gian thực',
    content:
      'Trong trình tạo thiệp 2 cột Live Builder, bạn điền họ tên, thông tin song thân hai họ, lịch trình lễ cưới (kèm ngày âm lịch và link Google Maps), tải ảnh cưới trực tiếp (hệ thống tự nén sang WebP siêu nhẹ cho Zalo) và xem ngay giao diện trên khung điện thoại bên phải.',
  },
  {
    step: 'Bước 3',
    title: 'Thêm danh sách khách mời & copy lời mời Zalo cá nhân hóa (?g=)',
    content:
      'Dán danh sách khách mời để hệ thống tự sinh link riêng (ví dụ: thiephy.vn/minh-tuan-thu-ha?g=anh-hoang-nam). Khi gửi qua Zalo hoặc Messenger, ảnh bìa cùng tiêu đề sẽ hiện sắc nét và trang thiệp chào đích danh từng vị khách.',
  },
  {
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
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <article className="rounded-3xl border border-stone-200 bg-white p-7 shadow-xs sm:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Cẩm Nang Cưới 2026
          </span>
          <h1 className="mt-3 font-serif-luxury text-3xl font-bold leading-tight text-stone-950 sm:text-4xl">
            Hướng Dẫn Tạo Thiệp Cưới Online Đẹp Trong 3 Phút: Gửi Zalo Hiện Tên Khách &amp; Quản Lý RSVP
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-600">
            Thiệp cưới online đang trở thành xu hướng tất yếu của các cặp đôi hiện đại năm 2026:
            tiết kiệm chi phí in ấn, gửi mời nhanh tới bạn bè ở xa qua Zalo/Messenger, tích hợp chỉ
            đường Google Maps, mã VietQR mừng cưới tinh tế và tự động thống kê số khách tham dự.
          </p>

          <div className="mt-10 space-y-6">
            {STEPS.map((item) => (
              <section
                key={item.step}
                className="rounded-2xl border border-stone-200/80 bg-[#faf7f5]/80 p-6"
              >
                <span className="inline-block rounded-full bg-[#8B1E24] px-3 py-0.5 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h2 className="mt-3 font-serif-luxury text-xl font-bold text-stone-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.content}</p>
              </section>
            ))}
          </div>

          <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
            <h2 className="font-serif-luxury text-xl font-bold text-emerald-950">
              Mẹo giúp thiệp cưới online tải siêu nhanh &amp; hiển thị đẹp trên Zalo
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-emerald-900">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Chọn ảnh bìa tỷ lệ dọc (3:4 hoặc 4:5) rõ mặt hai bạn để khi gửi link Zalo hiện ảnh thu nhỏ sắc nét.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Tải ảnh trực tiếp qua trình tạo thiệp của {BRAND_NAME} để ảnh tự động nén sang định dạng WebP nhẹ hơn 70%.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Dùng tính năng nhập nhanh danh sách khách mời để tạo link ?g= riêng — tỷ lệ khách bấm RSVP tăng gấp 3 lần!</span>
              </li>
            </ul>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-stone-100 pt-8">
            <Link
              href="/login?mode=register"
              className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#70161b]"
            >
              <Sparkles className="h-4 w-4" />
              Bắt đầu tạo thiệp miễn phí
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
            >
              Xem đủ 100 mẫu thiệp 2026
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
