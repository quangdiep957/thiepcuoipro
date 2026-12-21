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
import { TemplateItem } from '@/lib/types';

async function getTemplates(): Promise<TemplateItem[]> {
  try {
    const res = await fetch(`${API_URL}/api/templates`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = (await res.json()) as { templates: TemplateItem[] };
    return data.templates || [];
  } catch {
    return [];
  }
}

const FALLBACK_TEMPLATES: TemplateItem[] = [
  {
    id: 1,
    code: 'wax-seal-red',
    name: 'Wax Seal Red — Phong Bì Dấu Sáp',
    category: 'interactive',
    tier: 'pro',
    description: 'Chạm dấu sáp đỏ mở phong bì hoàng gia cùng nhạc nền tự động.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-wax-seal-red',
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    code: 'song-hy-curtain',
    name: 'Song Hỷ Khai Màn — Cửa Nhung Đỏ',
    category: 'interactive',
    tier: 'pro',
    description: 'Đôi cánh cửa Song Hỷ ánh kim mở ra lễ đường sang trọng.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-song-hy-curtain',
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    code: 'traditional-heritage',
    name: 'Triện Son Giấy Dó — Cổ Điển Việt Nam',
    category: 'traditional',
    tier: 'basic',
    description: 'Tông đỏ trầm & giấy dó truyền thống, trang trọng đúng lễ nghi.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-traditional-heritage',
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 4,
    code: 'korean-minimalist',
    name: 'Korean Soft Tone — Tối Giản Tạp Chí',
    category: 'modern',
    tier: 'free',
    description: 'Phong cách tạp chí cưới Hàn Quốc tinh tế cho cặp đôi Gen Z.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-korean-minimalist',
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 5,
    code: 'greenery-watercolor',
    name: 'Greenery Botanical — Hoa Lá Màu Nước',
    category: 'modern',
    tier: 'basic',
    description: 'Tông xanh ô-liu & pastel nhẹ nhàng cho tiệc cưới sân vườn.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-greenery-watercolor',
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 6,
    code: 'boarding-pass',
    name: 'Wedding Boarding Pass — Vé Máy Bay',
    category: 'concept',
    tier: 'pro',
    description: 'Ý tưởng vé máy bay độc lạ đưa khách mời tới điểm đến hạnh phúc.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-boarding-pass',
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 7,
    code: 'jade-song-hy',
    name: 'Cơi Trầu Song Hỷ Xanh Ngọc — Tân Cổ Điển',
    category: 'traditional',
    tier: 'pro',
    description: 'Tông Xanh Ngọc Hoàng Gia phối ánh kim, hiệu ứng mở ấn Ngọc Song Hỷ sang trọng.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-jade-song-hy',
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 8,
    code: 'vietnam-newspaper',
    name: 'The Wedding Times — Báo Hỷ Số Đặc Biệt',
    category: 'concept',
    tier: 'pro',
    description: 'Trang nhất tờ báo cổ điển công bố tin chấn động "Chính thức về chung một nhà!".',
    thumbnailUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-vietnam-newspaper',
    isActive: true,
    sortOrder: 8,
  },
  {
    id: 9,
    code: 'vintage-cinema',
    name: 'Vintage Cinema — Poster Phim & Vé Công Chiếu',
    category: 'concept',
    tier: 'pro',
    description: 'Xé vé vào rạp công chiếu bộ phim tình yêu mang đậm hơi thở điện ảnh cổ điển.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-vintage-cinema',
    isActive: true,
    sortOrder: 9,
  },
  {
    id: 10,
    code: 'it-git-merge',
    name: 'Concept IT: Git Merge Forever — IDE & Terminal',
    category: 'concept',
    tier: 'pro',
    description: 'Chạy lệnh "git merge --forever" trên Terminal để mở thiệp, xem git log chuyện tình.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-it-git-merge',
    isActive: true,
    sortOrder: 10,
  },
  {
    id: 11,
    code: 'happy-prescription',
    name: 'Concept Y Tế: Đơn Thuốc Hạnh Phúc (Rx)',
    category: 'concept',
    tier: 'pro',
    description: 'Đơn thuốc kê liều yêu thương trọn đời kèm dấu mộc đỏ "ĐÃ DUYỆT HẠNH PHÚC".',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-happy-prescription',
    isActive: true,
    sortOrder: 11,
  },
  {
    id: 12,
    code: 'lifetime-task',
    name: 'Concept Văn Phòng: Task Chung Thân (Notion/Jira)',
    category: 'concept',
    tier: 'basic',
    description: 'Giao Task P0 "Dự án Về Chung Một Nhà — No Cancel, No Rollback" cực duyên.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-lifetime-task',
    isActive: true,
    sortOrder: 12,
  },
  {
    id: 13,
    code: 'concert-festival',
    name: 'Love Fest — Vé Concert / Music Festival VIP Pass',
    category: 'concept',
    tier: 'pro',
    description: 'Thẻ VIP Backstage Neon rực rỡ quét vé vào show ca nhạc của hai Headliner.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-concert-festival',
    isActive: true,
    sortOrder: 13,
  },
  {
    id: 14,
    code: 'spotify-playlist',
    name: 'Spotify Playlist Tình Yêu — Our Forever Mix',
    category: 'concept',
    tier: 'pro',
    description: 'Giao diện Spotify Dark Mode: bấm Play phát nhạc mở thiệp & duyệt Tracklist tình yêu.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-spotify-playlist',
    isActive: true,
    sortOrder: 14,
  },
  {
    id: 15,
    code: 'love-passport',
    name: 'Hộ Chiếu Tình Yêu — Official Marriage Passport',
    category: 'concept',
    tier: 'pro',
    description: 'Bìa hộ chiếu dập nhũ vàng mở trang nhân thân MRZ và trang đóng dấu Visa lễ cưới.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-love-passport',
    isActive: true,
    sortOrder: 15,
  },
  {
    id: 16,
    code: 'social-feed',
    name: 'Wedstagram — Mạng Xã Hội Instagram / Feed',
    category: 'concept',
    tier: 'basic',
    description: 'Bài đăng Instagram & Story gắn thẻ tên khách mời, thả tim tương tác cực cuốn.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-social-feed',
    isActive: true,
    sortOrder: 16,
  },
  {
    id: 17,
    code: 'nhat-binh-royal',
    name: 'Cổ Phục Nhật Bình — Áo Dài Hoàng Cung Huế',
    category: 'traditional',
    tier: 'pro',
    description: 'Dải Ngũ Sắc áo Nhật Bình Triều Nguyễn cùng hiệu ứng khai ấn Phụng Thư Hoàng Cung.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-nhat-binh-royal',
    isActive: true,
    sortOrder: 17,
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  interactive: 'Hiệu ứng mở thiệp',
  traditional: 'Truyền thống VN',
  modern: 'Hiện đại / Hàn Quốc',
  concept: 'Concept độc lạ',
};

export default async function HomePage() {
  const fetched = await getTemplates();
  const templates = fetched.length > 0 ? fetched : FALLBACK_TEMPLATES;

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
        'Xem trước & chỉnh sửa toàn bộ 17 mẫu',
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
              17 Mẫu Thiệp Cưới &amp; Concept Độc Lạ Nhất
            </h2>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E24] hover:underline"
          >
            Xem & lọc kho mẫu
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
