import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Crown,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  MessageSquareHeart,
  Music2,
  QrCode,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { API_URL } from '@/lib/api';
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareAppJsonLd,
  buildWebSiteJsonLd,
  HOME_FAQS,
} from '@/lib/seo';
import { ALL_100_TEMPLATES } from '@/lib/templateCatalog100';
import { TemplateItem } from '@/lib/types';

async function getTemplates(): Promise<TemplateItem[]> {
  // Show 18 flagship templates on Home for lightning-fast Core Web Vitals; /templates has all 100!
  const featured = ALL_100_TEMPLATES.slice(0, 18).map((t) => ({
    id: t.id,
    code: t.code,
    name: t.name,
    category: t.category,
    tier: t.tier,
    description: t.description,
    thumbnailUrl: t.thumbnailUrl,
    previewSlug: t.previewSlug,
    isActive: true,
    sortOrder: t.id,
  }));
  return featured;
}

const CATEGORY_LABELS: Record<string, string> = {
  interactive: 'Hiệu ứng mở thiệp',
  traditional: 'Truyền thống VN',
  modern: 'Hiện đại / Hàn Quốc',
  concept: 'Concept độc lạ',
};

export default async function HomePage() {
  const templates = await getTemplates();

  const features = [
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: 'Tối ưu siêu mượt Zalo & Mobile',
      desc: 'Tự động nén ảnh cưới sang WebP, dùng khung 100dvh không bị che nút dưới thanh địa chỉ Zalo / Facebook WebView.',
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: 'Cá nhân hóa tên từng khách mời (?g=)',
      desc: 'Tạo link riêng cho từng khách mời và copy sẵn lời mời gửi Zalo. Mỗi người mở thiệp đều thấy tên mình trân trọng.',
    },
    {
      icon: <MessageSquareHeart className="h-5 w-5" />,
      title: 'Xác nhận RSVP & Xuất Excel',
      desc: 'Khách xác nhận số người đi cùng & viết lời chúc ngay trên thiệp. Tự động thống kê mâm cỗ và xuất file .xlsx.',
    },
    {
      icon: <QrCode className="h-5 w-5" />,
      title: 'Hộp mừng cưới VietQR & Thanh toán tự động',
      desc: 'Hỗ trợ VietQR mừng cưới riêng cho Cô Dâu & Chú Rể. Thanh toán thuê gói tự động kích hoạt 24/7 qua SePay.',
    },
    {
      icon: <Music2 className="h-5 w-5" />,
      title: 'Màn mở thiệp & Nhạc nền chuẩn iOS',
      desc: 'Hiệu ứng chạm dấu sáp / mở cửa Song Hỷ giúp phát nhạc nền hợp lệ 100% trên iPhone Safari & Android.',
    },
    {
      icon: <ImageIcon className="h-5 w-5" />,
      title: 'Trình tạo thiệp Live 2 cột trực quan',
      desc: 'Nhập thông tin bên trái, xem trước giao diện điện thoại bên phải theo thời gian thực. Đổi mẫu không mất dữ liệu.',
    },
  ];

  const pricing = [
    {
      name: 'Miễn phí (Trial)',
      price: '0đ',
      sub: 'Dùng thử không giới hạn',
      cta: 'Tạo nháp miễn phí',
      href: '/login?mode=register',
      items: [
        'Xem trước & chỉnh sửa toàn bộ 100 mẫu',
        'Lưu nháp và chia sẻ link thử nghiệm',
        'Hiển thị watermark nền tảng',
      ],
    },
    {
      name: 'Cơ bản (Basic)',
      price: '199.000đ',
      sub: 'Thanh toán 1 lần • Lưu trữ 6 tháng',
      cta: 'Chọn gói Basic',
      href: '/login?mode=register',
      items: [
        'Mở khóa mẫu phổ thông & cổ điển',
        'Gỡ hoàn toàn watermark nền tảng',
        'RSVP, Sổ lời chúc & xuất Excel',
        'Hộp mừng cưới VietQR Cô Dâu & Chú Rể',
      ],
    },
    {
      name: 'Nâng cao (Pro)',
      price: '349.000đ',
      sub: 'Thanh toán 1 lần • Lưu trữ 12 tháng',
      recommended: true,
      cta: 'Chọn gói Pro (Hot)',
      href: '/login?mode=register',
      items: [
        'Mở khóa toàn bộ mẫu Hot Trend & Hiệu ứng mở phong bì / cửa Song Hỷ',
        'Cá nhân hóa tên khách mời không giới hạn (?g=)',
        'Nhạc nền MP3 riêng & album ảnh WebP không giới hạn',
        'Hỗ trợ ưu tiên & OG ảnh bìa chuẩn Zalo/Messenger',
      ],
    },
    {
      name: 'Đại lý / Studio',
      price: 'Chiết khấu 30%',
      sub: 'Dành cho Studio & Wedding Planner',
      cta: 'Đăng ký đối tác Studio',
      href: '/login?mode=register',
      items: [
        'Tạo & quản lý hàng loạt thiệp cho khách',
        'Chiết khấu 20–30% trên mỗi đơn hàng',
        'Tùy chọn White-label theo thương hiệu Studio',
      ],
    },
  ];

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebSiteJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSoftwareAppJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd()) }}
      />
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-[#fffaf6] via-[#faf7f5] to-[#f4ece6] px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B1E24]/20 bg-[#8B1E24]/5 px-4 py-1.5 text-xs font-semibold text-[#8B1E24]">
              <Sparkles className="h-3.5 w-3.5" />
              Xu hướng thiệp cưới online 2026 • Tối ưu Zalo & Mobile
            </span>
            <h1 className="mt-5 font-serif-luxury text-4xl font-bold leading-[1.15] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Tạo Thiệp Cưới Online{' '}
              <span className="text-[#8B1E24]">Đẳng Cấp</span> Chỉ Trong 3 Phút
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Mở phong bì dấu sáp, khai màn Song Hỷ, cá nhân hóa tên từng khách mời qua Zalo,
              quản lý RSVP xuất Excel và hộp mừng cưới VietQR — tất cả trong một nền tảng duy nhất.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/login?mode=register"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B1E24]/20 hover:bg-[#70161b] transition"
              >
                Tạo thiệp miễn phí ngay
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo-wax-seal-red?g=hoang-nam"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 hover:bg-stone-50 transition"
              >
                <ExternalLink className="h-4 w-4 text-[#8B1E24]" />
                Xem Demo Dấu Sáp
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-stone-500">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Dùng thử miễn phí 100%
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Kích hoạt VietQR tự động 24/7
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Không cần biết thiết kế
              </span>
            </div>
          </div>

          {/* Showcase Mockup */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[330px] rounded-[2.6rem] border-[9px] border-stone-900 bg-[#5A1116] p-5 text-center text-[#F9EEDB] shadow-2xl">
              <div className="mx-auto h-4 w-24 rounded-full bg-stone-900" />
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#D4AF37]/40">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                  alt="Preview thiệp cưới"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#E6C596]">
                Trân Trọng Kính Mời
              </p>
              <p className="mt-1 font-script-wedding text-3xl text-[#F5D79E]">
                Minh Tuấn & Thu Hà
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-4 py-1.5 text-[11px] font-semibold text-[#F5D79E]">
                <Heart className="h-3 w-3 fill-current" />
                Kính gửi: Anh Hoàng Nam
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLATES GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
              Bộ Sưu Tập Hot Trend 2026
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
              100 Mẫu Thiệp Cưới &amp; Concept Độc Lạ 2026
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Hiển thị 18 mẫu nổi bật nhất — bấm xem toàn bộ 100 mẫu có lọc theo màu sắc &amp; phong cách.
            </p>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
          >
            Khám phá đủ 100 mẫu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((tpl) => (
            <div
              key={tpl.code}
              className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                {tpl.thumbnailUrl && (
                  <img
                    src={tpl.thumbnailUrl}
                    alt={tpl.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute left-3.5 top-3.5 flex gap-1.5">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur-xs">
                    {CATEGORY_LABELS[tpl.category] || tpl.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                      tpl.tier === 'pro'
                        ? 'bg-amber-400 text-stone-950'
                        : tpl.tier === 'free'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-stone-900 text-white'
                    }`}
                  >
                    {tpl.tier}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <Link href={`/mau-thiep/${tpl.code}`} className="group/title">
                  <h3 className="font-serif-luxury text-lg font-bold text-stone-900 group-hover/title:text-[#8B1E24] transition">
                    {tpl.name}
                  </h3>
                </Link>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-500">
                  {tpl.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/${tpl.previewSlug || 'demo-wax-seal-red'}?g=hoang-nam`}
                    target="_blank"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 px-3 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Xem Demo
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#8B1E24] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#70161b] transition"
                  >
                    Dùng mẫu này
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="tinh-nang" className="border-y border-stone-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
              Tính Năng Vượt Trội
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
              Mọi Công Cụ Cho Đám Cưới Hiện Đại
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-stone-200/80 bg-[#faf7f5]/70 p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B1E24]/10 text-[#8B1E24]">
                  {f.icon}
                </span>
                <h3 className="mt-4 font-serif-luxury text-lg font-bold text-stone-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="bang-gia" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Bảng Giá Minh Bạch
          </span>
          <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
            Dùng Thử Miễn Phí — Chỉ Trả Phí Khi Ưng Ý
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl border p-6 ${
                p.recommended
                  ? 'border-[#8B1E24] bg-[#4D0F14] text-white shadow-xl'
                  : 'border-stone-200 bg-white text-stone-900'
              }`}
            >
              {p.recommended && (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-stone-950">
                  <Crown className="h-3 w-3" /> Được chọn nhiều nhất
                </span>
              )}
              <h3 className="font-serif-luxury text-xl font-bold">{p.name}</h3>
              <p className={`mt-1 text-xs ${p.recommended ? 'text-rose-200' : 'text-stone-500'}`}>
                {p.sub}
              </p>
              <p className="mt-5 font-serif-luxury text-3xl font-bold">{p.price}</p>

              <ul className="mt-6 flex-1 space-y-2.5 text-xs">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        p.recommended ? 'text-amber-300' : 'text-emerald-600'
                      }`}
                    />
                    <span className={p.recommended ? 'text-rose-100' : 'text-stone-600'}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={p.href}
                className={`mt-7 block rounded-xl py-3 text-center text-xs font-bold transition ${
                  p.recommended
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-stone-900 text-white hover:bg-stone-800'
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION (SEO Rich Snippets) */}
      <section id="faq" className="border-t border-stone-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
              Câu Hỏi Thường Gặp
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
              Giải Đáp Về Thiệp Cưới Online
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {HOME_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-stone-200 bg-[#faf7f5]/60 p-5 open:bg-white open:shadow-xs"
              >
                <summary className="cursor-pointer list-none font-serif-luxury text-base font-bold text-stone-900 flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="text-[#8B1E24] transition group-open:rotate-45 text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/huong-dan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E24] hover:underline"
            >
              Xem cẩm nang hướng dẫn tạo thiệp cưới online 2026 từ A–Z
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
