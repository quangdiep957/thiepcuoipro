import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Crown,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Layers,
  Mail,
  MessageCircle,
  MessageSquareHeart,
  Music2,
  PhoneCall,
  QrCode,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import { BrandContactForm } from '@/components/brand/BrandContactForm';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { TemplateMiniPreview } from '@/components/templates/TemplateMiniCard';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/api';
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareAppJsonLd,
  buildWebSiteJsonLd,
  HOME_FAQS,
} from '@/lib/seo';
import { TEMPLATE_BY_CODE } from '@/lib/templateCatalog100';

const OWNER_NAME = 'Bùi Quang Điệp';
const OWNER_PHONE_RAW = '0911067145';
const OWNER_PHONE_DISPLAY = '0911 067 145';

const STYLE_COLLECTIONS = [
  {
    code: 'wax-seal-red',
    title: 'Phong Bì & Dấu Sáp Hoàng Gia',
    count: '16 mẫu',
    tagline: 'Chạm dấu sáp mở phong bì, phát nhạc tự động chuẩn iPhone & Zalo.',
    filterHref: '/templates',
  },
  {
    code: 'phuong-hoang-lua',
    title: 'Cuộn Tranh Á Đông & Cổ Phục',
    count: '20 mẫu',
    tagline: 'Cuộn tranh lụa dọc, Cửa mở Song Hỷ, Nhật Bình Ngũ Sắc & Bảng Gia Phả.',
    filterHref: '/templates',
  },
  {
    code: 'khoi-lam-chieu',
    title: 'Tối Giản Hàn Quốc 50/50',
    count: '18 mẫu',
    tagline: 'Bố cục chia đôi hiện đại, bìa cắt chéo & khung triển lãm bảo tàng.',
    filterHref: '/templates',
  },
  {
    code: 'rung-thong-da-lat',
    title: 'Sân Vườn, Cổng Vòm & Tem Thư',
    count: '16 mẫu',
    tagline: '3 khung vòm nhà thờ, khung trái tim & tem bưu điện răng cưa cổ điển.',
    filterHref: '/templates',
  },
  {
    code: 'album-phim-35mm-kodak',
    title: 'Phim 35mm, Vogue & Dạ Tiệc Đêm',
    count: '14 mẫu',
    tagline: '3 khung phim 35mm song song, bìa tạp chí Vogue & thẻ thủy tinh mờ.',
    filterHref: '/templates',
  },
  {
    code: 'spotify-playlist',
    title: 'Concept Độc Lạ Gen Z',
    count: '16 mẫu',
    tagline: 'Spotify Playlist, Vé Concert VIP, Hộ Chiếu, Báo Hỷ, Instagram & IT.',
    filterHref: '/templates',
  },
];

const FEEDBACKS = [
  {
    couple: 'Minh Khôi & Lan Anh',
    location: 'Hà Nội • Gói Pro',
    rating: 5,
    templateUsed: 'Phong Bì Dấu Sáp Đỏ',
    comment:
      'Gửi link qua Zalo mà cả họ hàng lẫn bạn bè đều khen đẹp quá trời! Mở phong bì có tên riêng từng người, nhạc phát êm trên iPhone, lại còn lật album ảnh như sách thật. Anh Điệp hỗ trợ chỉnh sửa siêu nhiệt tình lúc 11h đêm.',
    avatar:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
  {
    couple: 'Quốc Bảo & Thảo Nguyên',
    location: 'TP. Hồ Chí Minh • Gói Pro',
    rating: 5,
    templateUsed: 'Spotify Playlist & Rèm Ảnh Bung',
    comment:
      'Mình chọn mẫu Spotify độc lạ cho hội bạn trẻ, còn bên gia đình mình đổi sang mẫu Cổng Song Hỷ — chỉ cần đổi mẫu 1 click không phải nhập lại ảnh. Phần xuất danh sách RSVP ra Excel giúp hai đứa chốt mâm cỗ cực chuẩn.',
    avatar:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
  {
    couple: 'Hoàng Long & Ngọc Diệp',
    location: 'Đà Nẵng • Gói Pro',
    rating: 5,
    templateUsed: 'Rừng Thông Đà Lạt',
    comment:
      'Điểm ưng nhất là phần Album ảnh có tới 8 hiệu ứng Sân Khấu 3D và Dải Phim Chạy cực kỳ nghệ, gửi link cho người nhà ở nước ngoài xem mượt ru. Tiền mừng cưới VietQR hiện gọn gàng, tinh tế chứ không bị phô.',
    avatar:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
  {
    couple: 'Đức Mạnh & Phương Linh',
    location: 'Hải Phòng • Gói Basic',
    rating: 5,
    templateUsed: 'Cổ Phục Nhật Bình',
    comment:
      'Tụi mình chụp ảnh cưới áo Nhật Bình nên tìm mãi mới thấy bên ThiepCuoiPro có mẫu chuẩn dải Ngũ Sắc Huế. Bố mẹ hai bên xem trên điện thoại chữ to rõ, có đủ ngày âm lịch nên rất hài lòng.',
    avatar:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
  {
    couple: 'Lamour Bridal Studio',
    location: 'Đối tác Studio • Hà Nội',
    rating: 5,
    templateUsed: 'Gói Đại Lý / Studio',
    comment:
      'Studio bên mình hợp tác với anh Bùi Quang Điệp hơn 40 đám cưới mùa vừa rồi. Khách chọn mẫu nào cũng có trong kho 100 mẫu, tự động nén ảnh WebP cực nhẹ, kích hoạt VietQR 5 giây là xong. Chiết khấu rất tốt!',
    avatar:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
  {
    couple: 'David & Minh Thư',
    location: 'Việt Kiều Úc • Gói Pro',
    rating: 5,
    templateUsed: 'Song Ngữ Hoàng Gia VI/EN',
    comment:
      'Đám cưới có cả khách Việt Nam và bạn bè bên Úc nên mẫu Song Ngữ bấm đổi VI/EN tức thì tiện vô cùng. Tư vấn qua Zalo 0911 067 145 phản hồi nhanh và chu đáo từng chi tiết nhỏ.',
    avatar:
      'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=120&fm=webp&q=75',
  },
];

export default function BrandLandingPage() {
  const features = [
    {
      icon: <Layers className="h-5 w-5" />,
      title: '100 Mẫu Thiệp & 8 Hiệu Ứng Album Độc Quyền',
      desc: 'Tích hợp 8 phong cách trình chiếu ảnh cưới: Sân Khấu 3D, Lật Trang Sách Photobook, Dải Phim 2 chiều, Rèm Ảnh Bung, Tường Kỷ Niệm...',
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: 'Cá Nhân Hóa Tên Từng Khách Mời (?g=)',
      desc: 'Tạo đường link riêng cho từng vị khách kèm câu mời copy nhanh gửi Zalo. Ai bấm mở cũng thấy tên mình trang trọng trên bìa thiệp.',
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: 'Tối Ưu 100% Zalo WebView & iPhone Safari',
      desc: 'Ảnh tự động nén WebP siêu nét mà tải chưa tới 1 giây. Hiệu ứng mở phong bì kích hoạt nhạc nền hợp lệ trên mọi dòng điện thoại.',
    },
    {
      icon: <MessageSquareHeart className="h-5 w-5" />,
      title: 'Xác Nhận Tham Dự RSVP & Xuất Excel',
      desc: 'Khách bấm xác nhận số người tham dự & gửi lời chúc trực tiếp trên thiệp. Cô dâu chú rể xuất danh sách ra file .xlsx chốt cỗ trong 1 chạm.',
    },
    {
      icon: <QrCode className="h-5 w-5" />,
      title: 'Hộp Mừng Cưới VietQR & Kích Hoạt 24/7',
      desc: 'Gắn sẵn mã QR ngân hàng riêng cho nhà trai – nhà gái. Nâng cấp gỡ watermark tự động kích hoạt chỉ sau 5–15 giây chuyển khoản.',
    },
    {
      icon: <ImageIcon className="h-5 w-5" />,
      title: 'Đổi Mẫu Không Mất Dữ Liệu — Live 2 Cột',
      desc: 'Nhập thông tin 1 lần, thử qua lại cả 100 mẫu và 6 hiệu ứng hoa đào, tuyết rơi, kim tuyến theo thời gian thực ngay trên màn hình.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Chọn phong cách yêu thích',
      desc: 'Duyệt nhanh kho 100 mẫu chia theo 9 bố cục & 8 gam màu chủ đạo. Hoặc nhắn Zalo 0911 067 145 để được tư vấn mẫu hợp album ảnh cưới.',
    },
    {
      num: '02',
      title: 'Tải ảnh, chọn nhạc & hiệu ứng',
      desc: 'Tải ảnh cưới tự nén WebP, chọn 1 trong 8 kiểu Album ảnh 3D/Lật sách, chọn bản nhạc nền lãng mạn và hiệu ứng rơi.',
    },
    {
      num: '03',
      title: 'Tạo link riêng cho từng khách',
      desc: 'Nhập tên khách mời hoặc danh sách bạn bè, hệ thống sinh sẵn đường link cá nhân hóa và nội dung lời mời gửi Zalo 1 chạm.',
    },
    {
      num: '04',
      title: 'Gửi thiệp & theo dõi RSVP',
      desc: 'Nhận lời chúc phúc, thống kê số lượng khách tham dự theo thời gian thực và xuất file Excel đặt bàn tiệc chính xác.',
    },
  ];

  const pricing = [
    {
      name: 'Trải Nghiệm (Trial)',
      price: '0đ',
      sub: 'Dùng thử miễn phí 100%',
      cta: 'Tạo thử miễn phí',
      href: '/login?mode=register',
      items: [
        'Thử thoải mái toàn bộ 100 mẫu thiệp',
        'Xem trước Live 8 hiệu ứng Album & nhạc nền',
        'Lưu nháp & gửi link xem thử cho người thân',
      ],
    },
    {
      name: 'Tiêu Chuẩn (Basic)',
      price: '199.000đ',
      sub: 'Thanh toán 1 lần • Lưu trữ 6 tháng',
      cta: 'Chọn gói Basic',
      href: '/login?mode=register',
      items: [
        'Gỡ hoàn toàn watermark nền tảng',
        'Mở khóa toàn bộ mẫu truyền thống & hiện đại',
        'Xác nhận RSVP, sổ lời chúc & xuất Excel',
        'Hộp mừng cưới VietQR nhà trai & nhà gái',
      ],
    },
    {
      name: 'Cao Cấp (Pro)',
      price: '349.000đ',
      sub: 'Thanh toán 1 lần • Lưu trữ 12 tháng',
      recommended: true,
      cta: 'Chọn gói Pro (Bán chạy nhất)',
      href: '/login?mode=register',
      items: [
        'Mở khóa 100% kho mẫu VIP, mở phong bì & 9 bố cục',
        'Cá nhân hóa tên khách mời không giới hạn (?g=)',
        '8 hiệu ứng Album 3D/Lật sách & nhạc MP3 riêng',
        'Hỗ trợ 1-1 ưu tiên qua Zalo 0911 067 145',
      ],
    },
    {
      name: 'Studio / Đại Lý',
      price: 'Chiết khấu 30%',
      sub: 'Dành cho Studio & Wedding Planner',
      cta: 'Liên hệ hợp tác ngay',
      href: '#lien-he',
      items: [
        'Tạo & quản lý hàng loạt thiệp cho khách hàng',
        'Chính sách chiết khấu 20–30% cực hấp dẫn',
        'Hỗ trợ thiết kế concept độc quyền theo Studio',
        'Làm việc trực tiếp với chủ sở hữu Bùi Quang Điệp',
      ],
    },
  ];

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5] text-stone-900">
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

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#8B1E24] focus:px-4 focus:py-2 focus:text-xs font-bold focus:text-white focus:shadow-lg"
      >
        Chuyển tới nội dung chính
      </a>

      <Navbar />

      <main id="main-content">
      {/* =================================================================
          1. BRAND HERO SECTION (STORYTELLING + TRUST + CONVERSION)
      ================================================================== */}
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-[#fffaf6] via-[#faf7f5] to-[#f2e8e1] px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#8B1E24]/8 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#8B1E24]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#8B1E24] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Thương hiệu Thiệp Cưới Online hàng đầu 2026</span>
              <span className="hidden text-stone-300 sm:inline">•</span>
              <span className="hidden text-stone-600 sm:inline">Bùi Quang Điệp</span>
            </div>

            <h1 className="mt-5 font-serif-luxury text-4xl font-bold leading-[1.12] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Nâng Tầm Ngày Chung Đôi Với{' '}
              <span className="text-[#8B1E24]">Thiệp Cưới Online</span> Đẳng Cấp Tạp Chí
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Không chỉ là tấm thiệp báo hỷ — <strong>{BRAND_NAME}</strong> biến câu chuyện tình yêu
              của hai bạn thành một không gian nghệ thuật tương tác với{' '}
              <strong>100 mẫu thiết kế độc bản</strong>, <strong>8 hiệu ứng Album 3D/Lật sách</strong>,
              cá nhân hóa tên từng khách mời Zalo &amp; quản lý RSVP thông minh.
            </p>

            {/* Primary Brand CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#8B1E24]/25 hover:bg-[#70161b] transition"
              >
                Khám phá 100 mẫu thiệp
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login?mode=register"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-bold text-stone-900 shadow-xs hover:bg-stone-50 transition"
              >
                Tạo thiệp miễn phí ngay
              </Link>
              <a
                href={`tel:${OWNER_PHONE_RAW}`}
                className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-bold text-amber-950 hover:bg-amber-100 transition"
              >
                <PhoneCall className="h-4 w-4 text-[#8B1E24]" />
                {OWNER_PHONE_DISPLAY}
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-stone-600">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Dùng thử 0đ không giới hạn
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Hỗ trợ làm giúp 1-1 qua Zalo
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" /> Tiết kiệm 80% so với in giấy
              </span>
            </div>
          </div>

          {/* Right Brand Showcase Composition */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[340px]">
              {/* Main iPhone Wedding Mockup */}
              <div className="relative rounded-[2.6rem] border-[9px] border-stone-900 bg-[#5A1116] p-5 text-center text-[#F9EEDB] shadow-2xl">
                <div className="mx-auto h-4 w-24 rounded-full bg-stone-900" />
                <div className="mt-4 overflow-hidden rounded-t-[7rem] rounded-b-2xl border-2 border-[#D4AF37]/60">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&fm=webp&q=80"
                    alt="Thiệp cưới online ThiepCuoiPro"
                    width={300}
                    height={375}
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#E6C596]">
                  Trân Trọng Kính Mời
                </p>
                <p className="mt-1 font-script-wedding text-3xl text-[#F5D79E]">
                  Minh Tuấn &amp; Thu Hà
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-4 py-1.5 text-[11px] font-semibold text-[#F5D79E]">
                  <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
                  Kính gửi: Anh Hoàng Nam
                </div>
                <Link
                  href="/demo-wax-seal-red?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F5D79E] py-2.5 text-xs font-extrabold text-[#4D0F14] shadow-md hover:bg-amber-200 transition"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Mở Thử Thiệp Thực Tế
                </Link>
              </div>

              {/* Floating Rating Pill */}
              <div className="absolute -left-6 top-14 hidden rounded-2xl border border-stone-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
                <div className="flex items-center gap-1 text-amber-500" role="img" aria-label="Đánh giá 5 trên 5 sao">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-bold text-stone-900">4.9 / 5.0 Hài lòng</p>
                <p className="text-[11px] text-stone-600">1.280+ đánh giá cặp đôi</p>
              </div>

              {/* Floating RSVP Notification */}
              <div className="absolute -bottom-4 -right-5 hidden rounded-2xl border border-emerald-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
                <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <Check className="h-4 w-4 rounded-full bg-emerald-100 p-0.5" aria-hidden="true" />
                  Chị Ngọc Lan vừa xác nhận
                </p>
                <p className="mt-0.5 text-[11px] text-stone-600">
                  “Tham dự 2 người • Chúc hai bạn trăm năm!”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BRAND IMPACT STATS BAR
      ================================================================== */}
      <section className="border-b border-stone-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-stone-100 px-4 py-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {[
            { value: '12.800+', label: 'Cặp đôi đã tin chọn' },
            { value: '100+', label: 'Mẫu thiệp & 9 bố cục riêng' },
            { value: '8 Kiểu', label: 'Hiệu ứng Album 3D / Lật sách' },
            { value: '4.9 / 5 ★', label: 'Đánh giá dịch vụ & hỗ trợ' },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-3 text-center">
              <p className="font-serif-luxury text-3xl font-bold text-[#8B1E24] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-stone-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          3. BRAND STORY & FOUNDER SECTION (BÙI QUANG ĐIỆP)
      ================================================================== */}
      <section id="ve-chung-toi" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-[2.2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#5A1116] p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5D79E] font-serif-luxury text-2xl font-bold text-[#4D0F14] shadow-md">
                  Đ
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-200">
                    Chủ sở hữu &amp; Nhà sáng lập
                  </p>
                  <p className="font-serif-luxury text-2xl font-bold text-white">{OWNER_NAME}</p>
                </div>
              </div>

              <blockquote className="mt-5 border-l-2 border-amber-300/70 pl-4 font-lora-editorial text-sm italic leading-relaxed text-rose-100">
                “Mỗi đám cưới chỉ có một lần trong đời. Tôi xây dựng {BRAND_NAME} với mong muốn mọi
                cặp đôi Việt Nam đều sở hữu một tấm thiệp cưới online tinh tế như tạp chí, mở lên
                trên Zalo là chạm ngay cảm xúc của từng vị khách quý — với chi phí tiết kiệm nhất.”
              </blockquote>

              <div className="mt-6 space-y-2 rounded-2xl bg-black/25 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-rose-200">Hotline / Zalo trực tiếp:</span>
                  <a
                    href={`tel:${OWNER_PHONE_RAW}`}
                    className="font-mono text-sm font-bold text-amber-300 hover:underline"
                  >
                    {OWNER_PHONE_DISPLAY}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-rose-200">Thương hiệu:</span>
                  <span className="font-semibold text-white">
                    {BRAND_NAME} ({BRAND_DOMAIN})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-rose-200">Thời gian hỗ trợ:</span>
                  <span className="font-semibold text-emerald-300">08:00 – 23:00 (Cả T7 &amp; CN)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
              Về Thương Hiệu {BRAND_NAME}
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
              Vì Sao Hàng Nghìn Cặp Đôi &amp; Studio Lựa Chọn Chúng Tôi?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              Khác với những trang ghép ảnh rập khuôn, {BRAND_NAME} đầu tư bài bản vào trải nghiệm
              thị giác, phông chữ Việt hóa sắc nét, tốc độ tải siêu nhanh trên mạng 4G và dịch vụ
              đồng hành 1-1 tận tâm từ đội ngũ của <strong>{OWNER_NAME}</strong>.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: <Award className="h-5 w-5" />,
                  title: 'Chuẩn Thẩm Mỹ Cao',
                  desc: '9 kiến trúc bố cục riêng biệt từ Cổ điển Việt Nam đến Vogue & Gen Z.',
                },
                {
                  icon: <UserCheck className="h-5 w-5" />,
                  title: 'Hỗ Trợ 1-1 Tận Tâm',
                  desc: 'Cần hỗ trợ nhập liệu, cắt ảnh hay chọn nhạc? Nhắn Zalo 0911 067 145 có mặt ngay.',
                },
                {
                  icon: <ShieldCheck className="h-5 w-5" />,
                  title: 'Ổn Định & Minh Bạch',
                  desc: 'Dùng thử miễn phí trước khi trả tiền, không phát sinh phí ẩn, lưu trữ bền lâu.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200/80 bg-[#faf7f5] p-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B1E24]/10 text-[#8B1E24]">
                    {item.icon}
                  </span>
                  <h3 className="mt-3 font-serif-luxury text-base font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. 6 SIGNATURE STYLE COLLECTIONS TEASER (LINKS TO /templates)
      ================================================================== */}
      <section className="border-y border-stone-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
                Bộ Sưu Tập Phong Cách 2026
              </span>
              <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
                Đa Dạng Từ Nghi Lễ Truyền Thống Đến Concept Độc Lạ
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Mỗi bộ sưu tập sở hữu ngôn ngữ thiết kế, hiệu ứng mở thiệp và kiểu trình chiếu album
                ảnh cưới hoàn toàn khác biệt.
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#70161b] transition"
            >
              Xem trọn bộ 100 mẫu thiệp
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* LIMITED EDITION SPOTLIGHT TRIO (SƠN LÂM 3D + GIÁNG SINH 3D + LỄ ĐƯỜNG HOÀNG GIA 3D) */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* Limited #1: Forest 3D */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-emerald-700/35 bg-gradient-to-br from-[#09291E] via-[#124432] to-[#0B2E22] p-6 text-white shadow-2xl">
              <div>
                <Link
                  href="/demo-forest-wildlife-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mb-5 block aspect-[16/9] overflow-hidden rounded-2xl border-2 border-amber-300/50 shadow-xl"
                >
                  <TemplateMiniPreview
                    code="forest-wildlife-3d"
                    name="Sơn Lâm Kỳ Cảnh 3D — Bản Limited"
                  />
                </Link>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  LIMITED EDITION #01 • THIÊN NHIÊN 3D
                </span>
                <h3 className="mt-2.5 font-serif-luxury text-2xl font-bold text-white">
                  Sơn Lâm Kỳ Cảnh 3D — Bồ Câu Trắng &amp; Núi Rừng Thực Cảnh
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-50">
                  100% ảnh chụp thật xuyên suốt toàn trang: 5 cảnh núi rừng thật, bồ câu trắng bay
                  mang quà &amp; lật ảnh 3D, đàn bướm thật vỗ cánh, hộp quà bốc quẻ hỷ &amp; 5 dạng
                  hiển thị.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/demo-forest-wildlife-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg hover:bg-amber-300 transition"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Trải Nghiệm Sơn Lâm 3D
                </Link>
                <Link
                  href="/mau-thiep/forest-wildlife-3d"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  Chi tiết
                </Link>
              </div>
            </div>

            {/* Limited #2: Christmas Santa 3D */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-amber-400/45 bg-gradient-to-br from-[#4D0A10] via-[#6B1117] to-[#2B0609] p-6 text-white shadow-2xl">
              <div>
                <Link
                  href="/demo-christmas-santa-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mb-5 block aspect-[16/9] overflow-hidden rounded-2xl border-2 border-amber-300/60 shadow-xl"
                >
                  <TemplateMiniPreview
                    code="christmas-santa-3d"
                    name="Giáng Sinh An Lành 3D — Bản Limited"
                  />
                </Link>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-400/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  LIMITED EDITION #02 • GIÁNG SINH 3D
                </span>
                <h3 className="mt-2.5 font-serif-luxury text-2xl font-bold text-amber-100">
                  Giáng Sinh An Lành 3D — Ông Già Noel, Tuần Lộc &amp; Dây Tất Đỏ
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-rose-50">
                  Tuyết pha lê rơi &amp; đèn lễ hội xuyên suốt trang: chạm bắt Ông Già Noel cưỡi tuần
                  lộc thả quà, dây 5 vớ/tất nhung đỏ rút ảnh bí mật, xe tuần lộc lật ảnh 3D &amp; 4
                  dạng hiển thị!
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/demo-christmas-santa-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg hover:bg-amber-300 transition"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Trải Nghiệm Giáng Sinh 3D
                </Link>
                <Link
                  href="/mau-thiep/christmas-santa-3d"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  Chi tiết
                </Link>
              </div>
            </div>

            {/* Limited #3: Royal Wedding 3D */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-amber-300/60 bg-gradient-to-br from-[#520C14] via-[#7A1824] to-[#2E080E] p-6 text-white shadow-2xl">
              <div>
                <Link
                  href="/demo-royal-wedding-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mb-5 block aspect-[16/9] overflow-hidden rounded-2xl border-2 border-amber-300/70 shadow-xl"
                >
                  <TemplateMiniPreview
                    code="royal-wedding-3d"
                    name="Lễ Đường Hoàng Gia 3D — Bản Limited Chuẩn Đám Cưới"
                  />
                </Link>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/75 bg-amber-400/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  LIMITED EDITION #03 • CHUẨN ĐÁM CƯỚI 3D
                </span>
                <h3 className="mt-2.5 font-serif-luxury text-2xl font-bold text-amber-100">
                  Lễ Đường Hoàng Gia 3D — Cổng Hoa 5 Sao, Bồ Câu Trắng &amp; Kỷ Vật Cưới
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-rose-50">
                  4 sảnh lễ đường thực cảnh 5 sao xuyên suốt trang: đôi bồ câu trắng mang tin hỷ, 5
                  kỷ vật cưới rút ảnh bí mật, hộp Song Hỷ bốc quẻ cát tường &amp; 4 dạng hiển thị
                  chuẩn cưới sang trọng!
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/demo-royal-wedding-3d?g=hoang-nam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg hover:bg-amber-300 transition"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Trải Nghiệm Lễ Đường 3D
                </Link>
                <Link
                  href="/mau-thiep/royal-wedding-3d"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  Chi tiết
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STYLE_COLLECTIONS.map((col) => {
              const tpl = TEMPLATE_BY_CODE[col.code];
              return (
                <Link
                  key={col.code}
                  href={col.filterHref}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-[#faf7f5] shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                    <TemplateMiniPreview
                      code={col.code}
                      name={col.title}
                      thumbnailUrl={tpl?.thumbnailUrl}
                      theme={tpl?.theme}
                    />
                    <span className="absolute right-3 top-3 z-20 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-stone-900 shadow-xs">
                      {col.count}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif-luxury text-lg font-bold text-stone-950 group-hover:text-[#8B1E24] transition">
                      {col.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-600">
                      {col.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#8B1E24]">
                      Khám phá bộ sưu tập <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          5. 4-STEP JOURNEY & CORE FEATURES
      ================================================================== */}
      <section id="tinh-nang" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Quy Trình Siêu Đơn Giản
          </span>
          <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
            Tự Tay Tạo Thiệp Đẹp Trong 3 Phút
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="relative rounded-3xl border border-stone-200 bg-white p-6 shadow-xs"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 font-display-heritage text-xl font-bold text-[#8B1E24]">
                {s.num}
              </span>
              <h3 className="mt-2 font-serif-luxury text-lg font-bold text-stone-950">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
              Công Nghệ &amp; Tính Năng Vượt Trội
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
              Mọi Công Cụ Cho Đám Cưới Hiện Đại
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs"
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

      {/* =================================================================
          6. CUSTOMER FEEDBACK & REAL REVIEWS SECTION (#feedback)
      ================================================================== */}
      <section
        id="feedback"
        className="border-y border-stone-200/80 bg-gradient-to-b from-[#fffaf6] to-[#f4ebe4] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
                Feedback Khách Hàng Thực Tế
              </span>
              <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
                Hàng Nghìn Cặp Đôi &amp; Studio Hài Lòng Tuyệt Đối
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Niềm hạnh phúc và những lời khen từ cô dâu chú rể là động lực để {BRAND_NAME} không
                ngừng ra mắt thêm mẫu thiệp và hiệu ứng mới mỗi tuần.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-white px-5 py-3.5 shadow-sm">
              <div className="text-center">
                <p className="font-serif-luxury text-3xl font-bold text-[#8B1E24]">4.9</p>
                <div className="flex text-amber-500" role="img" aria-label="Đánh giá 5 trên 5 sao">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <div className="border-l border-stone-200 pl-4 text-xs text-stone-600">
                <p className="font-bold text-stone-900">99% khách hàng giới thiệu</p>
                <p>Dựa trên 1.280+ cặp đôi đã tổ chức cưới</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEEDBACKS.map((fb) => (
              <article
                key={fb.couple}
                className="relative flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-xs transition hover:shadow-md"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-[#8B1E24]/10" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-1 text-amber-500" role="img" aria-label={`Đánh giá ${fb.rating} trên 5 sao`}>
                    {Array.from({ length: fb.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">“{fb.comment}”</p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-stone-100 pt-4">
                  <img
                    src={fb.avatar}
                    alt={fb.couple}
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 rounded-full border-2 border-rose-100 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-serif-luxury text-sm font-bold text-stone-950">
                      {fb.couple}
                    </p>
                    <p className="truncate text-xs text-stone-600">
                      {fb.location} • Mẫu: {fb.templateUsed}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          7. PRICING SECTION (#bang-gia)
      ================================================================== */}
      <section id="bang-gia" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Bảng Giá Minh Bạch
          </span>
          <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
            Dùng Thử Miễn Phí — Chỉ Thanh Toán Khi Ưng Ý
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
              <p className={`mt-1 text-xs ${p.recommended ? 'text-rose-100' : 'text-stone-600'}`}>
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

      {/* =================================================================
          8. DEDICATED BRAND CONTACT & DIRECT CONSULTATION (#lien-he)
      ================================================================== */}
      <section
        id="lien-he"
        className="border-t border-stone-200/80 bg-white px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 rounded-[2.2rem] border border-stone-200 bg-gradient-to-br from-[#faf7f5] via-white to-rose-50/40 p-6 shadow-md sm:p-10 lg:grid-cols-12">
            {/* Left Direct Contact Info */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
                  Liên Hệ Tư Vấn Trực Tiếp
                </span>
                <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
                  Cần Hỗ Trợ Chọn Mẫu Hoặc Làm Thiệp Giúp?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  Liên hệ trực tiếp với chủ sở hữu <strong>{OWNER_NAME}</strong> để được tư vấn mẫu
                  thiệp hợp concept ảnh cưới, hỗ trợ nhập liệu trọn gói hoặc nhận chính sách chiết
                  khấu đại lý cho Studio ảnh cưới.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B1E24] text-white">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                        Chủ sở hữu thương hiệu
                      </p>
                      <p className="font-serif-luxury text-lg font-bold text-stone-950">
                        {OWNER_NAME}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`tel:${OWNER_PHONE_RAW}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-[#8B1E24]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                      <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                        Hotline / Zalo hỗ trợ nhanh 24/7
                      </p>
                      <p className="font-mono text-xl font-extrabold text-[#8B1E24]">
                        {OWNER_PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-3.5">
                      <Mail className="h-4 w-4 shrink-0 text-[#8B1E24]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase text-stone-600">Email</p>
                        <p className="truncate text-xs font-bold text-stone-800">
                          support@{BRAND_DOMAIN}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-3.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#8B1E24]" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] uppercase text-stone-600">Giờ làm việc</p>
                        <p className="text-xs font-bold text-stone-800">08:00 – 23:00 mỗi ngày</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://zalo.me/${OWNER_PHONE_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0057D9] px-6 py-3 text-xs font-bold text-white shadow-md hover:opacity-95 transition"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat Zalo ngay ({OWNER_PHONE_DISPLAY})
                </a>
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-xs font-bold text-stone-800 hover:bg-stone-50 transition"
                >
                  Xem kho 100 mẫu thiệp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Consultation Form */}
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-6">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-950">
                Đăng Ký Tư Vấn &amp; Nhận Mẫu Đề Xuất
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                Để lại thông tin bên dưới — đội ngũ {BRAND_NAME} sẽ gửi link mẫu phù hợp nhất với
                concept đám cưới của bạn.
              </p>
              <div className="mt-5">
                <BrandContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. FAQ SECTION (SEO RICH SNIPPETS)
      ================================================================== */}
      <section id="faq" className="border-t border-stone-200/80 bg-[#faf7f5] px-4 py-16 sm:px-6 lg:px-8">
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
                className="group rounded-2xl border border-stone-200 bg-white p-5 open:shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif-luxury text-base font-bold text-stone-900">
                  <span>{item.q}</span>
                  <span className="text-xl leading-none text-[#8B1E24] transition group-open:rotate-45">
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
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
