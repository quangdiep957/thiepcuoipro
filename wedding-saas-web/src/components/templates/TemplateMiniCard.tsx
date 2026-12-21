import { DynamicLayoutArchetype, MasterTemplateEntry, TEMPLATE_BY_CODE } from '@/lib/templateCatalog100';

export type VisualStyleGroup =
  | DynamicLayoutArchetype
  | 'concept-special';

export function resolveVisualStyleGroup(tpl: {
  code: string;
  category?: string;
  theme?: MasterTemplateEntry['theme'];
}): VisualStyleGroup {
  if (tpl.theme?.layout) return tpl.theme.layout;
  const c = tpl.code;
  if (c === 'wax-seal-red' || c === 'crimson-envelope-luxury') return 'envelope-luxury';
  if (c === 'song-hy-curtain' || c === 'traditional-heritage' || c === 'jade-song-hy' || c === 'nhat-binh-royal') {
    return 'gate-heritage';
  }
  if (c === 'golden-marble-luxury' || c === 'bilingual-vi-en') return 'royal-frame';
  if (c === 'korean-minimalist' || c === 'mocha-brown-editorial' || c === 'ocean-blue-elegance') {
    return 'split-modern';
  }
  if (c === 'greenery-watercolor' || c === 'blush-pink-romance') return 'arch-botanical';
  if (c === 'vintage-cinema' || c === 'concert-festival' || c === 'spotify-playlist' || c === 'it-git-merge') {
    return 'gala-dark';
  }
  if (c === 'social-feed' || c === 'boarding-pass' || c === 'love-passport') return 'polaroid-story';
  if (c === 'vietnam-newspaper') return 'magazine-editorial';
  return 'concept-special';
}

export const STYLE_FILTER_LABELS: Array<{ key: 'all' | VisualStyleGroup; label: string }> = [
  { key: 'all', label: 'Tất cả bố cục' },
  { key: 'gate-heritage', label: 'Cổng Song Hỷ / Cổ điển' },
  { key: 'envelope-luxury', label: 'Phong bì & Dấu sáp' },
  { key: 'magazine-editorial', label: 'Tạp chí Vogue / Báo' },
  { key: 'arch-botanical', label: 'Cổng vòm Hoa lá' },
  { key: 'royal-frame', label: 'Hoàng gia Baroque' },
  { key: 'split-modern', label: 'Tối giản Hàn Quốc 50/50' },
  { key: 'polaroid-story', label: 'Nhật ký Polaroid' },
  { key: 'gala-dark', label: 'Dạ tiệc đêm / Điện ảnh' },
  { key: 'concept-special', label: 'Concept Độc Lạ' },
];

/**
 * Renders a visually distinct miniature wedding card mockup matching each
 * template's real architectural layout so browsing 100 templates immediately
 * showcases their genuine visual variety.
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
  const img = thumbnailUrl || master?.thumbnailUrl || '';
  const style = resolveVisualStyleGroup({ code, theme: resolvedTheme });

  const bg = resolvedTheme?.pageBg || '#FAF6F1';
  const heroBg = resolvedTheme?.heroBg || '#7D171E';
  const primary = resolvedTheme?.primaryColor || '#8B1E24';
  const secondary = resolvedTheme?.secondaryColor || '#E2C275';

  // 1. GATE-HERITAGE (Imperial Red/Jade Arch + Song Hỷ Seal)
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
          className="relative z-10 mb-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold"
          style={{ borderColor: secondary, color: secondary }}
        >
          囍
        </span>
        <div
          className="relative z-10 h-28 w-24 overflow-hidden rounded-t-full rounded-b-lg border-2 shadow-lg transition duration-500 group-hover:scale-105"
          style={{ borderColor: secondary }}
        >
          <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <p className="relative z-10 mt-2 font-script-wedding text-lg leading-none text-[#FFF8EC]">
          Minh Tuấn &amp; Thu Hà
        </p>
      </div>
    );
  }

  // 2. ENVELOPE-LUXURY (Pocket Envelope + Rising Wax-Seal Card)
  if (style === 'envelope-luxury') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden p-4"
        style={{ backgroundColor: bg }}
      >
        {/* Rising inner stationery card */}
        <div className="relative z-10 -mb-6 w-36 rounded-t-2xl border border-stone-200 bg-white p-1.5 pb-7 shadow-md transition duration-500 group-hover:-translate-y-1.5">
          <div className="h-24 w-full overflow-hidden rounded-t-xl">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        {/* Pocket Envelope Flap */}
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

  // 3. MAGAZINE-EDITORIAL (Full-Bleed Vogue Masthead + Barcode)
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
          <p className="font-display-heritage text-2xl font-bold tracking-[0.22em] text-white/95 drop-shadow">
            {code === 'vietnam-newspaper' ? 'WEDDING TIMES' : 'THE WEDDING'}
          </p>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
          <div className="text-left">
            <p className="text-[8px] uppercase tracking-[0.28em]" style={{ color: secondary }}>
              SPECIAL ISSUE 2026
            </p>
            <p className="font-script-wedding text-lg leading-none text-white">Tuấn &amp; Hà</p>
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

  // 4. ARCH-BOTANICAL (Cathedral Arch + Botanical Pastel Wash)
  if (style === 'arch-botanical') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden p-4"
        style={{
          backgroundColor: bg,
          backgroundImage: `radial-gradient(circle at 20% 20%, ${secondary}55 0%, transparent 55%)`,
        }}
      >
        <div className="relative h-36 w-28 overflow-hidden rounded-t-full rounded-b-2xl border-[4px] border-white bg-white shadow-xl transition duration-500 group-hover:scale-105">
          <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <span
          className="absolute bottom-3 rounded-full bg-white/95 px-3 py-0.5 font-script-wedding text-base shadow-sm"
          style={{ color: primary }}
        >
          Minh Tuấn &amp; Thu Hà
        </span>
      </div>
    );
  }

  // 5. ROYAL-FRAME (Baroque Gold Double Frame + Oval Medallion)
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
          className="relative z-10 h-24 w-24 rounded-full border-2 p-1 shadow-md transition duration-500 group-hover:scale-105"
          style={{ borderColor: secondary }}
        >
          <img src={img} alt={name} loading="lazy" className="h-full w-full rounded-full object-cover" />
        </div>
        <p className="relative z-10 mt-2 font-display-heritage text-sm font-bold tracking-[0.18em]" style={{ color: primary }}>
          TUẤN &amp; HÀ
        </p>
      </div>
    );
  }

  // 6. SPLIT-MODERN (50/50 Korean Editorial Split Layout)
  if (style === 'split-modern') {
    return (
      <div
        className="grid h-full w-full grid-cols-2 overflow-hidden"
        style={{ backgroundColor: bg }}
      >
        <div className="flex flex-col justify-end p-3.5 text-left">
          <span
            className="font-display-heritage text-3xl font-bold leading-none"
            style={{ color: primary }}
          >
            28.12
          </span>
          <span className="mt-1 h-px w-8" style={{ backgroundColor: primary }} />
          <p className="mt-2 font-serif-luxury text-xs font-bold leading-tight text-stone-800">
            Minh Tuấn
            <br />
            &amp; Thu Hà
          </p>
        </div>
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={img}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 7. POLAROID-STORY (Tilted Taped Polaroid Scrapbook)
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
        <div className="relative w-32 -rotate-3 rounded-lg border border-stone-200 bg-white p-1.5 pb-6 shadow-xl transition duration-500 group-hover:rotate-0 group-hover:scale-105">
          <span
            className="absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 rounded-xs opacity-70"
            style={{ backgroundColor: primary }}
          />
          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
            <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <p className="mt-1.5 text-center font-script-wedding text-sm text-stone-700">
            Save the date ♥
          </p>
        </div>
      </div>
    );
  }

  // 8. GALA-DARK (Art-Deco Spotlight Dark Luxury)
  if (style === 'gala-dark') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center text-white"
        style={{ backgroundColor: heroBg === '#7D171E' ? '#121216' : heroBg }}
      >
        <div
          className="pointer-events-none absolute inset-3 rounded-xl border opacity-65"
          style={{ borderColor: secondary }}
        />
        <div className="relative z-10 h-28 w-24 overflow-hidden rounded-lg border border-white/30 shadow-2xl transition duration-500 group-hover:scale-105">
          <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <p className="relative z-10 mt-2 font-display-heritage text-xs font-bold tracking-[0.26em]" style={{ color: secondary }}>
          GALA • 28.12.2026
        </p>
      </div>
    );
  }

  // Fallback for Special Concepts (Prescription, Lifetime Task, etc.)
  return (
    <div className="relative h-full w-full overflow-hidden bg-stone-200">
      <img
        src={img}
        alt={name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
