import {
  DynamicLayoutArchetype,
  MasterTemplateEntry,
  TEMPLATE_BY_CODE,
} from '@/lib/templateCatalog100';

export type VisualStyleGroup = DynamicLayoutArchetype | 'concept-special';

export function resolveVisualStyleGroup(tpl: {
  code: string;
  category?: string;
  theme?: MasterTemplateEntry['theme'];
}): VisualStyleGroup {
  if (tpl.theme?.layout) return tpl.theme.layout;
  const c = tpl.code;
  if (c === 'wax-seal-red' || c === 'crimson-envelope-luxury') return 'envelope-luxury';
  if (c === 'song-hy-curtain' || c === 'traditional-heritage' || c === 'jade-song-hy') {
    return 'gate-heritage';
  }
  if (c === 'nhat-binh-royal') return 'scroll-oriental';
  if (c === 'golden-marble-luxury' || c === 'bilingual-vi-en') return 'royal-frame';
  if (c === 'korean-minimalist' || c === 'mocha-brown-editorial' || c === 'ocean-blue-elegance') {
    return 'split-modern';
  }
  if (c === 'greenery-watercolor' || c === 'blush-pink-romance') return 'arch-botanical';
  if (c === 'vintage-cinema') return 'triptych-film';
  if (c === 'vietnam-newspaper') return 'magazine-editorial';
  return 'concept-special';
}

export const STYLE_FILTER_LABELS: Array<{ key: 'all' | VisualStyleGroup; label: string }> = [
  { key: 'all', label: 'Tất cả (17 kiểu)' },
  { key: 'gate-heritage', label: 'Cổng Song Hỷ' },
  { key: 'scroll-oriental', label: 'Cuộn Tranh Á Đông' },
  { key: 'envelope-luxury', label: 'Phong Bì Dấu Sáp' },
  { key: 'magazine-editorial', label: 'Tạp Chí Vogue' },
  { key: 'diagonal-editorial', label: 'Bìa Cắt Chéo' },
  { key: 'triptych-film', label: '3 Khung Phim 35mm' },
  { key: 'stamp-vintage', label: 'Tem Thư Bưu Điện' },
  { key: 'arch-botanical', label: '3 Khung Vòm Hoa Lá' },
  { key: 'heart-cutout', label: 'Khung Trái Tim' },
  { key: 'gallery-museum', label: 'Tranh Bảo Tàng' },
  { key: 'overlap-collage', label: 'Ảnh Xếp Lớp' },
  { key: 'ribbon-glass', label: 'Thủy Tinh Mờ' },
  { key: 'royal-frame', label: 'Hoàng Gia Baroque' },
  { key: 'split-modern', label: 'Chia Đôi 50/50' },
  { key: 'polaroid-story', label: 'Cụm Polaroid' },
  { key: 'gala-dark', label: 'Dạ Tiệc Đêm' },
  { key: 'concept-special', label: 'Concept Độc Lạ' },
];

function optimizeCardThumb(url: string): string {
  if (!url) return '';
  if (url.includes('images.unsplash.com')) {
    const cleaned = url.replace(/[?&]w=\d+/g, '').replace(/[?&]q=\d+/g, '');
    const sep = cleaned.includes('?') ? '&' : '?';
    return `${cleaned}${sep}w=420&fm=webp&q=75`;
  }
  return url;
}

/**
 * Renders 25+ visually distinct miniature wedding invitation banners so
 * every template card in /templates and Landing Page looks unmistakably
 * different right from the thumbnail banner.
 */
export function TemplateMiniPreview({
  code,
  name,
  thumbnailUrl,
  theme,
}: {
  code: string;
  name: string;
  thumbnailUrl?: string | null;
  theme?: MasterTemplateEntry['theme'];
}) {
  const master = TEMPLATE_BY_CODE[code];
  const resolvedTheme = theme || master?.theme;
  const img = optimizeCardThumb(thumbnailUrl || master?.thumbnailUrl || '');
  const img2 = optimizeCardThumb(master?.secondaryThumbUrl || img);
  const img3 = optimizeCardThumb(master?.tertiaryThumbUrl || img);
  const coupleText = master
    ? `${master.demoPersona.groomShort} & ${master.demoPersona.brideShort}`
    : 'Minh Tuấn & Thu Hà';
  const dateShort = master ? master.demoPersona.dateDisplay.slice(0, 5) : '28.12';
  const dateFull = master ? master.demoPersona.dateDisplay : '28.12.2026';

  const style = resolveVisualStyleGroup({ code, theme: resolvedTheme });
  const bg = resolvedTheme?.pageBg || '#FAF6F1';
  const heroBg = resolvedTheme?.heroBg || '#7D171E';
  const primary = resolvedTheme?.primaryColor || '#8B1E24';
  const secondary = resolvedTheme?.secondaryColor || '#E2C275';

  // === BESPOKE CONCEPT MINI-MOCKUPS (CUSTOM HAND-CRAFTED CONCEPTS) ===

  // LIMITED EDITION: Sơn Lâm Kỳ Cảnh 3D (100% Real Photographic Forest, Trees, Morpho Butterfly & White Dove)
  if (code === 'forest-wildlife-3d') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0B2E22] p-3 text-center text-white">
        <img
          src="/effects/forest/thumb-mountain.webp"
          alt={name}
          width={520}
          height={300}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-emerald-950/15 to-emerald-950/85" />
        <img
          src="/effects/forest/real/thumb-butterfly.webp"
          alt=""
          width={40}
          height={28}
          loading="lazy"
          decoding="async"
          className="absolute left-4 top-9 h-7 w-auto drop-shadow"
        />
        <img
          src="/effects/forest/real/thumb-dove.webp"
          alt=""
          width={48}
          height={36}
          loading="lazy"
          decoding="async"
          className="absolute right-4 top-8 h-9 w-auto drop-shadow"
        />
        <div className="relative z-10 mt-3 rounded-2xl border border-amber-300/60 bg-black/70 px-3.5 py-2 backdrop-blur-sm">
          <span className="text-[8px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
            ★ LIMITED 3D THỰC CẢNH
          </span>
          <p className="mt-0.5 font-script-wedding text-lg leading-none text-white">
            {coupleText}
          </p>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between">
          <img
            src="/effects/forest/real/thumb-tree-emerald.webp"
            alt=""
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="-ml-3 h-20 w-auto drop-shadow-lg"
          />
          <img
            src="/effects/forest/real/thumb-tree.webp"
            alt=""
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="-mr-3 h-20 w-auto -scale-x-100 drop-shadow-lg"
          />
        </div>
      </div>
    );
  }

  // LIMITED EDITION 2: Giáng Sinh An Lành 3D (100% Photorealistic Santa Sleigh & Decorated Christmas Trees)
  if (code === 'christmas-santa-3d') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#3B080D] p-3 text-center text-white">
        <img
          src="/effects/christmas/thumb-winter.webp"
          alt={name}
          width={520}
          height={300}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/60 via-red-950/20 to-red-950/85" />
        <img
          src="/effects/christmas/thumb-santa.webp"
          alt=""
          width={140}
          height={56}
          loading="lazy"
          decoding="async"
          className="relative z-10 mt-5 h-14 w-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.75)] transition duration-500 group-hover:scale-105"
        />
        <div className="relative z-10 mt-1.5 rounded-2xl border border-amber-300/70 bg-[#4A0A10]/85 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="text-[8px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
            ★ LIMITED NOEL 3D
          </span>
          <p className="mt-0.5 font-script-wedding text-base leading-none text-amber-100">
            {coupleText}
          </p>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between">
          <img
            src="/effects/christmas/thumb-xmas-tree.webp"
            alt=""
            width={64}
            height={80}
            loading="lazy"
            decoding="async"
            className="-ml-3 h-20 w-auto drop-shadow-lg"
          />
          <img
            src="/effects/christmas/thumb-xmas-tree.webp"
            alt=""
            width={64}
            height={80}
            loading="lazy"
            decoding="async"
            className="-mr-3 h-20 w-auto -scale-x-100 drop-shadow-lg"
          />
        </div>
      </div>
    );
  }

  // LIMITED EDITION 3: Lễ Đường Hoàng Gia 3D (Classic Luxury Wedding Hall, Floral Pillars & White Doves)
  if (code === 'royal-wedding-3d') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#3B080F] p-3 text-center text-white">
        <img
          src="/effects/royal-wedding/thumb-ballroom.webp"
          alt={name}
          width={520}
          height={300}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/60 via-rose-950/20 to-rose-950/85" />
        <img
          src="/effects/forest/real/thumb-dove.webp"
          alt=""
          width={64}
          height={48}
          loading="lazy"
          decoding="async"
          className="relative z-10 mt-5 h-12 w-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.75)] transition duration-500 group-hover:scale-105"
        />
        <div className="relative z-10 mt-1.5 rounded-2xl border border-amber-300/70 bg-[#4A0A12]/85 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="text-[8px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
            ★ LIMITED LỄ ĐƯỜNG 3D
          </span>
          <p className="mt-0.5 font-script-wedding text-base leading-none text-amber-100">
            {coupleText}
          </p>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between">
          <img
            src="/effects/royal-wedding/thumb-pillar.webp"
            alt=""
            width={64}
            height={80}
            loading="lazy"
            decoding="async"
            className="-ml-3 h-20 w-auto drop-shadow-lg"
          />
          <img
            src="/effects/royal-wedding/thumb-pillar.webp"
            alt=""
            width={64}
            height={80}
            loading="lazy"
            decoding="async"
            className="-mr-3 h-20 w-auto -scale-x-100 drop-shadow-lg"
          />
        </div>
      </div>
    );
  }

  // Concept: Spotify Playlist
  if (code === 'spotify-playlist') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#121212] p-3.5 text-white">
        <div className="flex items-center gap-3 pt-5">
          <img
            src={img}
            alt={name}
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="h-20 w-20 shrink-0 rounded-lg object-cover shadow-lg transition duration-500 group-hover:scale-105"
          />
          <div className="min-w-0 text-left">
            <span className="text-[8px] font-bold uppercase tracking-widest text-[#1ED760]">
              SPOTIFY • FOREVER MIX
            </span>
            <p className="truncate font-serif-luxury text-sm font-bold text-white">{coupleText}</p>
            <p className="text-[9px] text-zinc-300">Playlist Tình Yêu • {dateFull}</p>
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-700">
            <div className="h-full w-2/3 rounded-full bg-[#1ED760]" />
          </div>
          <div className="flex items-center justify-between text-[9px] text-zinc-300">
            <span>01:42</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1DB954] text-[10px] font-bold text-black">
              ▶
            </span>
            <span>∞:∞</span>
          </div>
        </div>
      </div>
    );
  }

  // Concept: Boarding Pass
  if (code === 'boarding-pass') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#E8F1F8] p-3.5">
        <div className="w-full overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-lg transition duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between bg-[#0F3D66] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-sky-100">
            <span>✈ LOVE AIRLINES</span>
            <span>FLIGHT LOVE2026</span>
          </div>
          <div className="flex items-center justify-between px-3.5 py-3">
            <div className="text-left">
              <p className="font-mono text-lg font-black text-[#0F3D66]">SGL</p>
              <p className="text-[8px] font-semibold text-stone-600">SINGLE</p>
            </div>
            <span className="text-sm text-sky-700">── ✈ ──</span>
            <div className="text-right">
              <p className="font-mono text-lg font-black text-[#0F3D66]">MRD</p>
              <p className="text-[8px] font-semibold text-stone-600">MARRIED</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-stone-200 bg-stone-50 px-3 py-1.5 text-[9px] font-bold text-stone-700">
            <span>{coupleText}</span>
            <span className="font-mono text-sky-700">{dateShort}</span>
          </div>
        </div>
      </div>
    );
  }

  // Concept: Marriage Passport
  if (code === 'love-passport') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#E6ECF2] p-3">
        <div className="flex h-40 w-28 flex-col items-center justify-between rounded-r-xl rounded-l-sm border-2 border-[#D4AF37]/70 bg-[#13294B] p-3 text-center text-[#F2D28B] shadow-2xl transition duration-500 group-hover:scale-105">
          <p className="text-[7px] font-bold tracking-[0.26em]">PASSPORT</p>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F2D28B]/70 text-lg">
            🌐
          </div>
          <div>
            <p className="font-serif-luxury text-[10px] font-bold leading-tight">{coupleText}</p>
            <p className="mt-0.5 font-mono text-[7px] opacity-75">{dateFull}</p>
          </div>
        </div>
      </div>
    );
  }

  // Concept: Concert VIP Pass
  if (code === 'concert-festival') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#190A2E] via-[#2E1065] to-[#7C2D12] p-3.5 text-white">
        <div className="mt-5 flex items-center justify-between">
          <span className="rounded border border-fuchsia-400/60 bg-fuchsia-500/20 px-2 py-0.5 font-mono text-[8px] font-bold text-fuchsia-200">
            VIP ALL ACCESS
          </span>
          <span className="font-mono text-[9px] text-amber-300">LIVE {dateShort}</span>
        </div>
        <div className="text-left">
          <p className="font-display-heritage text-xl font-extrabold tracking-wider text-amber-300 drop-shadow">
            LOVE FEST 2026
          </p>
          <p className="text-xs font-bold text-white">{coupleText}</p>
        </div>
        <div className="flex items-center justify-between border-t border-white/20 pt-2">
          <span className="font-mono text-[8px] text-fuchsia-200">MAIN STAGE • FRONT ROW</span>
          <div className="flex h-3.5 gap-[1.5px]">
            {[2, 1, 2, 1, 3, 1, 2].map((w, i) => (
              <span key={i} className="h-full bg-white/85" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Concept: IT Git Merge
  if (code === 'it-git-merge') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#0D1117] p-3.5 font-mono text-left text-[10px] text-emerald-400">
        <div className="mt-5 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-1 text-[8px] text-zinc-300">wedding.ts — bash</span>
        </div>
        <div className="space-y-1 text-[10px]">
          <p className="text-sky-400">$ git merge --forever</p>
          <p className="text-zinc-300">
            branch: <span className="text-amber-300">&quot;{coupleText}&quot;</span>
          </p>
          <p className="text-emerald-400">✓ 0 conflicts • Ready {dateFull}</p>
        </div>
      </div>
    );
  }

  // Concept: Happy Prescription (Medical Rx)
  if (code === 'happy-prescription') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#E8F5F1] p-3">
        <div className="w-full rounded-xl border border-teal-300 bg-white p-3 text-left shadow-md">
          <div className="flex items-center justify-between border-b border-teal-100 pb-1.5">
            <span className="font-serif-luxury text-lg font-black text-teal-700">Rx</span>
            <span className="rounded border border-rose-500 px-1.5 py-0.5 text-[7px] font-black uppercase text-rose-600 -rotate-3">
              ĐÃ DUYỆT HẠNH PHÚC
            </span>
          </div>
          <p className="mt-2 font-serif-luxury text-xs font-bold text-stone-900">{coupleText}</p>
          <p className="mt-0.5 text-[9px] text-teal-700">Liều dùng: Yêu thương 1000mg / trọn đời</p>
          <p className="mt-1 font-mono text-[8px] text-stone-600">Tái khám: {dateFull}</p>
        </div>
      </div>
    );
  }

  // Concept: Lifetime Task (Notion/Jira)
  if (code === 'lifetime-task') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#F1F5F9] p-3">
        <div className="w-full rounded-xl border border-slate-200 bg-white p-3 text-left shadow-md">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[8px] font-bold text-rose-700">
              P0 • URGENT
            </span>
            <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[8px] font-bold text-blue-700">
              NO ROLLBACK
            </span>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-900">
            Task: Về Chung Một Nhà
          </p>
          <p className="mt-0.5 text-[9px] text-slate-600">Assignee: {coupleText}</p>
          <p className="mt-1 font-mono text-[8px] text-slate-600">Deadline: {dateFull}</p>
        </div>
      </div>
    );
  }

  // Concept: Instagram Social Feed
  if (code === 'social-feed') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-tr from-amber-50 via-pink-50 to-purple-50 p-3">
        <div className="w-40 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5">
            <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[1.5px]">
              <img src={img} alt="" className="h-full w-full rounded-full object-cover" />
            </span>
            <span className="truncate text-[8px] font-bold text-stone-800">wedstagram ✓</span>
          </div>
          <div className="h-24 w-full overflow-hidden">
            <img src={img} alt={name} width={160} height={96} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <div className="flex items-center justify-between px-2.5 py-1 text-[9px]">
            <span>❤️ 💬 ✈️</span>
            <span className="font-bold text-stone-600">{dateShort}</span>
          </div>
        </div>
      </div>
    );
  }

  // Concept: Nhật Bình Hoàng Cung (5-color Imperial Stripes)
  if (code === 'nhat-binh-royal') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#6E1218] p-3 text-center">
        <div className="absolute inset-x-0 top-0 flex h-2">
          <span className="flex-1 bg-[#B91C1C]" />
          <span className="flex-1 bg-[#D97706]" />
          <span className="flex-1 bg-[#15803D]" />
          <span className="flex-1 bg-[#1D4ED8]" />
          <span className="flex-1 bg-[#F5F5F4]" />
        </div>
        <div className="relative mt-2 h-24 w-24 overflow-hidden rounded-full border-2 border-[#EAB308] shadow-lg transition duration-500 group-hover:scale-105">
          <img src={img} alt={name} width={96} height={96} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
        <p className="mt-2 font-script-wedding text-base text-[#FEF08A]">{coupleText}</p>
        <p className="text-[8px] uppercase tracking-[0.28em] text-amber-200/80">NHẬT BÌNH HOÀNG CUNG</p>
      </div>
    );
  }

  // === 16 DYNAMIC ARCHITECTURAL MINI-MOCKUPS ===

  // 1. STAMP-VINTAGE (Airmail Stripes + Serrated Postage Stamp)
  if (style === 'stamp-vintage') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center p-3"
        style={{
          backgroundImage: `repeating-linear-gradient(135deg, ${primary} 0px, ${primary} 8px, #fff 8px, #fff 15px, ${secondary} 15px, ${secondary} 23px, #fff 23px, #fff 30px)`,
        }}
      >
        <div
          className="relative flex h-full w-full flex-col items-center justify-center rounded-xl p-2 text-center shadow-inner"
          style={{ backgroundColor: bg }}
        >
          <div className="h-24 w-20 overflow-hidden rounded-sm border-2 border-dashed border-stone-400 bg-white p-1 shadow-md transition duration-500 group-hover:scale-105">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <p className="mt-1.5 font-script-wedding text-sm leading-none" style={{ color: primary }}>
            {coupleText}
          </p>
          <span className="mt-0.5 font-mono text-[7px] uppercase tracking-widest opacity-65">
            AIR MAIL • {dateShort}
          </span>
        </div>
      </div>
    );
  }

  // 2. DIAGONAL-EDITORIAL (Diagonal Color Split + Watermark Initials)
  if (style === 'diagonal-editorial') {
    return (
      <div className="relative flex h-full w-full items-center overflow-hidden p-3.5" style={{ backgroundColor: bg }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: heroBg,
            clipPath: 'polygon(0 0, 62% 0, 42% 100%, 0 100%)',
          }}
        />
        <div className="relative z-10 flex w-full items-center justify-between gap-2 pt-3">
          <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-white shadow-xl transition duration-500 group-hover:scale-105">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0 flex-1 text-right">
            <p className="font-mono text-[9px] font-bold" style={{ color: primary }}>
              {dateFull}
            </p>
            <p
              className="mt-1 font-serif-luxury text-xs font-bold leading-snug"
              style={{ color: resolvedTheme?.isDark ? '#fff' : '#1c1917' }}
            >
              {coupleText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. TRIPTYCH-FILM (3-Column 35mm Filmstrip Banner)
  if (style === 'triptych-film') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden p-3 text-white"
        style={{ backgroundColor: heroBg }}
      >
        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-white/20 bg-black/40 p-1.5">
          {[img2, img, img3].map((src, i) => (
            <div key={i} className="aspect-[2/3] overflow-hidden rounded-sm">
              <img
                src={src}
                alt={name}
                width={120}
                height={180}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
        <p className="mt-2 text-center font-display-heritage text-[11px] font-bold tracking-[0.2em]" style={{ color: secondary }}>
          35MM • {coupleText}
        </p>
      </div>
    );
  }

  // 4. SCROLL-ORIENTAL (Silk Hanging Scroll with Wooden Rollers + Chop Seal)
  if (style === 'scroll-oriental') {
    return (
      <div className="relative flex h-full w-full items-center justify-center p-3" style={{ backgroundColor: bg }}>
        <div className="relative flex w-44 flex-col items-center">
          <div className="h-2.5 w-full rounded-full shadow" style={{ backgroundColor: heroBg }} />
          <div
            className="flex w-[92%] items-center gap-2 border-x-2 bg-white px-2.5 py-2.5 shadow-lg"
            style={{ borderColor: secondary }}
          >
            <div className="flex flex-col items-center gap-1">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-xs text-[10px] font-bold text-white"
                style={{ backgroundColor: primary }}
              >
                囍
              </span>
              <span className="[writing-mode:vertical-rl] text-[7px] font-bold tracking-widest" style={{ color: primary }}>
                HỶ SỰ
              </span>
            </div>
            <div className="h-24 flex-1 overflow-hidden rounded border" style={{ borderColor: secondary }}>
              <img src={img} alt={name} width={140} height={96} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
          </div>
          <div className="h-2.5 w-full rounded-full shadow" style={{ backgroundColor: heroBg }} />
        </div>
      </div>
    );
  }

  // 5. HEART-CUTOUT (Romantic Heart-Shaped Portrait + Ribbon)
  if (style === 'heart-cutout') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-3"
        style={{
          backgroundColor: bg,
          backgroundImage: `radial-gradient(circle at 50% 45%, ${secondary}55 0%, transparent 65%)`,
        }}
      >
        <div className="relative mt-2 h-28 w-28 overflow-hidden rounded-[48%_48%_46%_46%/38%_38%_62%_62%] border-[4px] border-white shadow-xl transition duration-500 group-hover:scale-105">
          <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <span
          className="mt-2 rounded-full px-3 py-0.5 text-[9px] font-bold text-white shadow-xs"
          style={{ backgroundColor: primary }}
        >
          ♥ {coupleText}
        </span>
      </div>
    );
  }

  // 6. GALLERY-MUSEUM (Fine Art Matboard Frame + Brass Plaque)
  if (style === 'gallery-museum') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-3" style={{ backgroundColor: bg }}>
        <div
          className="mt-3 border-[5px] bg-white p-2 shadow-xl transition duration-500 group-hover:scale-105"
          style={{ borderColor: heroBg }}
        >
          <div className="h-24 w-20 overflow-hidden">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="mt-1.5 rounded border bg-white px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-widest" style={{ borderColor: secondary, color: primary }}>
          {coupleText}
        </div>
      </div>
    );
  }

  // 7. OVERLAP-COLLAGE (Asymmetric Overlapping Dual Photos)
  if (style === 'overlap-collage') {
    return (
      <div className="relative flex h-full w-full items-center justify-center p-3.5" style={{ backgroundColor: bg }}>
        <div className="relative mt-2 flex w-48 items-center">
          <div className="h-32 w-28 overflow-hidden rounded-2xl shadow-xl transition duration-500 group-hover:scale-105">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="-ml-7 mt-10 h-20 w-20 overflow-hidden rounded-xl border-[3px] border-white shadow-xl">
            <img src={img2} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="ml-2 min-w-0 flex-1 text-left">
            <p className="font-script-wedding text-sm leading-tight" style={{ color: primary }}>
              {coupleText}
            </p>
            <p className="mt-0.5 font-mono text-[8px] opacity-65">{dateShort}</p>
          </div>
        </div>
      </div>
    );
  }

  // 8. RIBBON-GLASS (Frosted Glassmorphism Crystal Card)
  if (style === 'ribbon-glass') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-4">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-105 object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0" style={{ backgroundColor: `${heroBg}77` }} />
        <div className="relative z-10 mt-3 w-44 rounded-2xl border border-white/45 bg-white/20 px-3 py-3 text-center text-white shadow-xl backdrop-blur-md">
          <p className="text-[7px] font-bold uppercase tracking-[0.28em] text-white/90">SAVE THE DATE</p>
          <p className="mt-1 font-script-wedding text-lg leading-none text-white">{coupleText}</p>
          <p className="mt-1 font-mono text-[8px] text-white/90">{dateFull}</p>
        </div>
      </div>
    );
  }

  // 9. GATE-HERITAGE (Imperial Red/Jade Arch + Song Hỷ Seal)
  if (style === 'gate-heritage') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center"
        style={{ backgroundColor: heroBg }}
      >
        <div
          className="pointer-events-none absolute inset-2.5 rounded-xl border opacity-55"
          style={{ borderColor: secondary }}
        />
        <span
          className="relative z-10 mb-1 inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold"
          style={{ borderColor: secondary, color: secondary }}
        >
          囍
        </span>
        <div
          className="relative z-10 h-24 w-20 overflow-hidden rounded-t-full rounded-b-lg border-2 shadow-lg transition duration-500 group-hover:scale-105"
          style={{ borderColor: secondary }}
        >
          <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <p className="relative z-10 mt-1.5 font-script-wedding text-base leading-none text-[#FFF8EC]">
          {coupleText}
        </p>
      </div>
    );
  }

  // 10. ENVELOPE-LUXURY (Pocket Envelope + Rising Wax-Seal Card)
  if (style === 'envelope-luxury') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden p-4"
        style={{ backgroundColor: bg }}
      >
        <div className="relative z-10 -mb-6 w-36 rounded-t-2xl border border-stone-200 bg-white p-1.5 pb-7 shadow-md transition duration-500 group-hover:-translate-y-1.5">
          <div className="h-24 w-full overflow-hidden rounded-t-xl">
            <img src={img} alt={name} width={144} height={96} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        </div>
        <div
          className="relative z-20 flex h-14 w-44 items-center justify-center overflow-hidden rounded-xl shadow-lg"
          style={{ backgroundColor: heroBg }}
        >
          <svg
            viewBox="0 0 200 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full opacity-25"
          >
            <polygon points="0,0 100,36 200,0" fill="#ffffff" />
          </svg>
          <span
            className="relative flex h-7 w-7 items-center justify-center rounded-full border text-[9px] font-bold shadow-sm"
            style={{ backgroundColor: primary, borderColor: secondary, color: '#FFF8EB' }}
          >
            ♥
          </span>
        </div>
      </div>
    );
  }

  // 11. MAGAZINE-EDITORIAL (Full-Bleed Vogue Masthead + Barcode)
  if (style === 'magazine-editorial') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-stone-950 text-white">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
        <div className="absolute inset-x-3 top-9 text-center">
          <p className="font-display-heritage text-2xl font-bold tracking-[0.2em] text-white/95 drop-shadow">
            {code === 'vietnam-newspaper' ? 'WEDDING TIMES' : 'THE WEDDING'}
          </p>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
          <div className="text-left">
            <p className="text-[8px] uppercase tracking-[0.26em]" style={{ color: secondary }}>
              ISSUE • {dateFull}
            </p>
            <p className="font-script-wedding text-lg leading-none text-white">{coupleText}</p>
          </div>
          <div className="flex h-4 items-end gap-[1.5px] rounded bg-white/90 px-1.5 py-0.5">
            {[2, 1, 2, 1, 3, 1, 2, 1].map((w, i) => (
              <span key={i} className="h-full bg-stone-900" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 12. ARCH-BOTANICAL (Triple Garden Arch Composition)
  if (style === 'arch-botanical') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden p-4"
        style={{
          backgroundColor: bg,
          backgroundImage: `radial-gradient(circle at 20% 20%, ${secondary}55 0%, transparent 55%)`,
        }}
      >
        <div className="mt-3 flex items-end gap-1.5">
          <div className="h-20 w-12 -rotate-3 overflow-hidden rounded-full border-2 border-white shadow">
            <img src={img2} alt="" width={48} height={80} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <div className="h-32 w-24 overflow-hidden rounded-t-full rounded-b-2xl border-[3px] border-white bg-white shadow-xl transition duration-500 group-hover:scale-105">
            <img src={img} alt={name} width={96} height={128} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <div className="h-20 w-12 rotate-3 overflow-hidden rounded-full border-2 border-white shadow">
            <img src={img3} alt="" width={48} height={80} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        </div>
        <span
          className="absolute bottom-2.5 rounded-full bg-white/95 px-3 py-0.5 font-script-wedding text-sm shadow-sm"
          style={{ color: primary }}
        >
          {coupleText}
        </span>
      </div>
    );
  }

  // 13. ROYAL-FRAME (Baroque Gold Double Frame + Oval Medallion)
  if (style === 'royal-frame') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4"
        style={{ backgroundColor: bg }}
      >
        <div
          className="pointer-events-none absolute inset-2.5 rounded-2xl border-2"
          style={{ borderColor: secondary }}
        />
        <div
          className="pointer-events-none absolute inset-4 rounded-xl border opacity-45"
          style={{ borderColor: primary }}
        />
        <div
          className="relative z-10 mt-2 h-24 w-24 rounded-full border-2 p-1 shadow-md transition duration-500 group-hover:scale-105"
          style={{ borderColor: secondary }}
        >
          <img src={img} alt={name} loading="lazy" className="h-full w-full rounded-full object-cover" />
        </div>
        <p className="relative z-10 mt-1.5 font-display-heritage text-xs font-bold tracking-[0.16em]" style={{ color: primary }}>
          {coupleText.toUpperCase()}
        </p>
      </div>
    );
  }

  // 14. SPLIT-MODERN (50/50 Korean Editorial Split Layout)
  if (style === 'split-modern') {
    return (
      <div className="grid h-full w-full grid-cols-2 overflow-hidden" style={{ backgroundColor: bg }}>
        <div className="flex flex-col justify-end p-3.5 text-left">
          <span
            className="font-display-heritage text-3xl font-bold leading-none"
            style={{ color: primary }}
          >
            {dateShort}
          </span>
          <span className="mt-1 h-px w-8" style={{ backgroundColor: primary }} />
          <p className="mt-1.5 font-serif-luxury text-[11px] font-bold leading-tight text-stone-800">
            {coupleText}
          </p>
        </div>
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={img}
            alt={name}
            width={200}
            height={200}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 15. POLAROID-STORY (Fanned 2-Photo Taped Polaroid Scrapbook)
  if (style === 'polaroid-story') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden p-4"
        style={{
          backgroundColor: bg,
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      >
        <div className="relative mt-2 flex items-center">
          <div className="-mr-10 mt-4 w-20 -rotate-12 rounded-md border border-stone-200 bg-white p-1 pb-4 shadow-md">
            <img src={img2} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xs object-cover" />
          </div>
          <div className="relative z-10 w-28 rotate-2 rounded-lg border border-stone-200 bg-white p-1.5 pb-5 shadow-xl transition duration-500 group-hover:rotate-0 group-hover:scale-105">
            <span
              className="absolute -top-2 left-1/2 h-3 w-9 -translate-x-1/2 rounded-xs opacity-70"
              style={{ backgroundColor: primary }}
            />
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
              <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <p className="mt-1 truncate text-center font-script-wedding text-xs text-stone-700">
              {coupleText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 16. GALA-DARK (Art-Deco Spotlight Dark Luxury)
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center text-white"
      style={{ backgroundColor: heroBg === '#7D171E' ? '#121216' : heroBg }}
    >
      <div
        className="pointer-events-none absolute inset-3 rounded-xl border opacity-65"
        style={{ borderColor: secondary }}
      />
      <div className="relative z-10 mt-2 h-24 w-20 overflow-hidden rounded-lg border border-white/30 shadow-2xl transition duration-500 group-hover:scale-105">
        <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <p className="relative z-10 mt-1.5 font-display-heritage text-[10px] font-bold tracking-[0.22em]" style={{ color: secondary }}>
        {coupleText.toUpperCase()} • {dateShort}
      </p>
    </div>
  );
}
