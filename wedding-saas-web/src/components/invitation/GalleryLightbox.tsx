'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Expand,
  Film,
  GalleryHorizontalEnd,
  Heart,
  Layers,
  LayoutGrid,
  Pause,
  Play,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export type GalleryViewMode =
  | 'coverflow'
  | 'flipbook'
  | 'marquee'
  | 'accordion'
  | 'heart-mosaic'
  | 'polaroid'
  | 'editorial'
  | 'slideshow';

export type AlbumModeSetting = 'auto' | GalleryViewMode;

export interface AlbumStyleMeta {
  key: GalleryViewMode;
  label: string;
  shortDesc: string;
  badge?: string;
}

export const ALBUM_STYLE_OPTIONS: AlbumStyleMeta[] = [
  { key: 'coverflow', label: 'Sân Khấu 3D', shortDesc: 'Xoay chiều sâu 3D Coverflow', badge: 'Hot' },
  { key: 'flipbook', label: 'Lật Trang Sách', shortDesc: 'Sách ảnh Photobook mở đôi', badge: 'Mới' },
  { key: 'marquee', label: 'Dải Phim Chạy', shortDesc: '2 băng phim chạy ngược chiều', badge: 'Hot' },
  { key: 'accordion', label: 'Rèm Ảnh Bung', shortDesc: 'Chạm mở rộng từng lát ảnh', badge: 'Độc lạ' },
  { key: 'heart-mosaic', label: 'Tường Kỷ Niệm', shortDesc: 'Khung vòm & ảnh dán băng keo' },
  { key: 'polaroid', label: 'Tập Ảnh Lật', shortDesc: 'Vuốt tay lật từng tấm Polaroid' },
  { key: 'editorial', label: 'Tạp Chí Bento', shortDesc: 'Bố cục tạp chí nghệ thuật' },
  { key: 'slideshow', label: 'Điện Ảnh', shortDesc: 'Ken-Burns tự chạy + dải thumb' },
];

export function resolveDefaultAlbumMode(templateCode?: string): GalleryViewMode {
  if (!templateCode) return 'coverflow';
  const code = templateCode.toLowerCase();

  // Signature pairings for the 23 flagship custom templates
  if (code === 'wax-seal-red' || code === 'crimson-envelope-luxury') return 'flipbook';
  if (code === 'song-hy-curtain' || code === 'nhat-binh-royal') return 'accordion';
  if (code === 'traditional-heritage' || code === 'jade-song-hy') return 'flipbook';
  if (code === 'korean-minimalist' || code === 'blush-pink-romance') return 'coverflow';
  if (code === 'greenery-watercolor' || code === 'ocean-blue-elegance') return 'heart-mosaic';
  if (code === 'mocha-brown-editorial' || code === 'golden-marble-luxury') return 'coverflow';
  if (code === 'bilingual-vi-en') return 'accordion';
  if (code === 'vintage-cinema' || code === 'spotify-playlist') return 'marquee';
  if (code === 'concert-festival') return 'marquee';
  if (code === 'boarding-pass' || code === 'love-passport') return 'polaroid';
  if (code === 'vietnam-newspaper') return 'flipbook';
  if (code === 'social-feed' || code === 'it-git-merge') return 'coverflow';
  if (code === 'happy-prescription' || code === 'lifetime-task') return 'heart-mosaic';

  // Deterministic vibrant spread for any other template code
  const cycle: GalleryViewMode[] = [
    'coverflow',
    'flipbook',
    'marquee',
    'accordion',
    'heart-mosaic',
    'polaroid',
    'editorial',
    'slideshow',
  ];
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
  }
  return cycle[hash % cycle.length];
}

interface GalleryContextValue {
  albumMode?: AlbumModeSetting;
  templateCode?: string;
  accentColor?: string;
}

const GalleryConfigContext = createContext<GalleryContextValue>({});

export function GalleryConfigProvider({
  value,
  children,
}: {
  value: GalleryContextValue;
  children: React.ReactNode;
}) {
  return <GalleryConfigContext.Provider value={value}>{children}</GalleryConfigContext.Provider>;
}

interface Props {
  images: string[];
  roundedClass?: string;
  defaultMode?: GalleryViewMode;
  accentColor?: string;
}

const POLAROID_ROTATIONS = [-3, 2.4, -1.8, 2.8, -2.2, 1.8, -2.6, 2.1];
const CAPTION_NOTES = [
  'Khoảnh khắc hạnh phúc',
  'Mãi bên nhau nhé',
  'Ngày chung đôi',
  'Kỷ niệm ngọt ngào',
  'Tình yêu vĩnh cửu',
  'Hành trình mới',
  'Ánh mắt trao nhau',
  'Trăm năm hạnh phúc',
];

const MODE_ICONS: Record<GalleryViewMode, React.ReactNode> = {
  coverflow: <Sparkles className="h-3.5 w-3.5" />,
  flipbook: <BookOpen className="h-3.5 w-3.5" />,
  marquee: <GalleryHorizontalEnd className="h-3.5 w-3.5" />,
  accordion: <Columns3 className="h-3.5 w-3.5" />,
  'heart-mosaic': <Heart className="h-3.5 w-3.5" />,
  polaroid: <Layers className="h-3.5 w-3.5" />,
  editorial: <LayoutGrid className="h-3.5 w-3.5" />,
  slideshow: <Film className="h-3.5 w-3.5" />,
};

export function GalleryLightbox({
  images,
  roundedClass = 'rounded-2xl',
  defaultMode,
  accentColor,
}: Props) {
  const ctx = useContext(GalleryConfigContext);
  const resolvedAccent = accentColor || ctx.accentColor || '#8B1E24';

  const computedInitialMode: GalleryViewMode = useMemo(() => {
    if (ctx.albumMode && ctx.albumMode !== 'auto') return ctx.albumMode;
    if (defaultMode) return defaultMode;
    return resolveDefaultAlbumMode(ctx.templateCode);
  }, [ctx.albumMode, ctx.templateCode, defaultMode]);

  const [mode, setMode] = useState<GalleryViewMode>(computedInitialMode);
  const [cfIndex, setCfIndex] = useState(0);
  const [cfAuto, setCfAuto] = useState(true);
  const [bookSpread, setBookSpread] = useState(0);
  const [bookDir, setBookDir] = useState<1 | -1>(1);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [accordionIdx, setAccordionIdx] = useState(0);
  const [deckIndex, setDeckIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const [lightboxPlay, setLightboxPlay] = useState(false);

  // Sync mode when Builder setting or template changes
  useEffect(() => {
    setMode(computedInitialMode);
  }, [computedInitialMode]);

  // Auto-orbit 3D Coverflow
  useEffect(() => {
    if (mode !== 'coverflow' || !cfAuto || !images || images.length < 2) return;
    const t = setInterval(() => {
      setCfIndex((i) => (i + 1) % images.length);
    }, 3400);
    return () => clearInterval(t);
  }, [mode, cfAuto, images]);

  // Auto-advance cinematic slideshow
  useEffect(() => {
    if (mode !== 'slideshow' || !autoPlay || !images || images.length < 2) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [mode, autoPlay, images]);

  // Auto-play inside fullscreen lightbox
  useEffect(() => {
    if (lightboxIndex === null || !lightboxPlay || images.length < 2) return;
    const timer = setInterval(() => {
      setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
    }, 3200);
    return () => clearInterval(timer);
  }, [lightboxIndex, lightboxPlay, images.length]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setLightboxZoomed(false);
        setLightboxPlay(false);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxZoomed(false);
        setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + images.length) % images.length));
      }
      if (e.key === 'ArrowRight') {
        setLightboxZoomed(false);
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, images.length]);

  if (!images || images.length === 0) return null;

  const openLightbox = (idx: number) => {
    setLightboxZoomed(false);
    setLightboxPlay(false);
    setLightboxIndex(idx);
  };

  const prevLightbox = () => {
    setLightboxZoomed(false);
    setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + images.length) % images.length));
  };
  const nextLightbox = () => {
    setLightboxZoomed(false);
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
  };

  const nextDeck = () => setDeckIndex((i) => (i + 1) % images.length);
  const prevDeck = () => setDeckIndex((i) => (i - 1 + images.length) % images.length);

  // Flipbook spreads (2 photos per spread)
  const totalSpreads = Math.max(1, Math.ceil(images.length / 2));
  const safeSpread = bookSpread % totalSpreads;
  const leftPageIdx = safeSpread * 2;
  const rightPageIdx = safeSpread * 2 + 1;

  const turnBookNext = () => {
    setBookDir(1);
    setBookSpread((s) => (s + 1) % totalSpreads);
  };
  const turnBookPrev = () => {
    setBookDir(-1);
    setBookSpread((s) => (s - 1 + totalSpreads) % totalSpreads);
  };

  // Circular relative offset for 3D Coverflow
  const getCircularOffset = (idx: number, active: number, len: number) => {
    let diff = idx - active;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  // Duplicate photos if short so marquee always fills viewport smoothly
  const marqueePool = images.length < 4 ? [...images, ...images, ...images] : images;
  const marqueeRowA = [...marqueePool, ...marqueePool];
  const marqueeRowB = [...[...marqueePool].reverse(), ...[...marqueePool].reverse()];

  // Accordion slice display (cap at 6 slices for ergonomic width; link to all via lightbox)
  const accordionImages = images.slice(0, 6);
  const safeAccordionIdx = Math.min(accordionIdx, accordionImages.length - 1);

  return (
    <div className="space-y-5">
      {/* Interactive 8-Style Pill Switcher */}
      <div className="flex flex-col items-center gap-2">
        <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-stone-300/60 bg-white/90 p-1.5 text-stone-700 shadow-sm backdrop-blur-md">
          {ALBUM_STYLE_OPTIONS.map((m) => {
            const active = mode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMode(m.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? 'text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
                style={active ? { backgroundColor: resolvedAccent } : undefined}
              >
                {MODE_ICONS[m.key]}
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-stone-500">
          Chạm đổi 8 hiệu ứng album độc đáo • Bấm vào ảnh để phóng to HD
        </p>
      </div>

      {/* ================================================================
          MODE 1: 3D PERSPECTIVE COVERFLOW STAGE ("Sân Khấu 3D")
      ================================================================= */}
      {mode === 'coverflow' && (
        <div className="relative overflow-hidden rounded-3xl border border-stone-200/70 bg-gradient-to-b from-stone-950/[0.04] via-white/40 to-stone-950/[0.06] px-2 py-7 sm:px-6">
          {/* Soft Ambient Back Glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: resolvedAccent }}
          />

          <div
            className="relative mx-auto flex h-[370px] w-full max-w-2xl items-center justify-center sm:h-[430px]"
            style={{ perspective: '1100px' }}
          >
            {images.map((url, idx) => {
              const offset = getCircularOffset(idx, cfIndex, images.length);
              const abs = Math.abs(offset);
              if (abs > 2 && images.length > 4) return null;

              const isCenter = offset === 0;
              const translateX = offset * (abs === 1 ? 56 : 92);
              const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.66;
              const rotateY = offset === 0 ? 0 : offset > 0 ? -34 : 34;
              const zIndex = 30 - abs * 10;
              const opacity = isCenter ? 1 : abs === 1 ? 0.82 : 0.42;

              return (
                <motion.div
                  key={`cf-${idx}`}
                  animate={{
                    x: `${translateX}%`,
                    scale,
                    rotateY,
                    opacity,
                  }}
                  transition={{ type: 'spring', stiffness: 230, damping: 26 }}
                  style={{ zIndex, transformStyle: 'preserve-3d' }}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_e, info) => {
                    if (!isCenter) return;
                    if (info.offset.x < -45) {
                      setCfAuto(false);
                      setCfIndex((i) => (i + 1) % images.length);
                    } else if (info.offset.x > 45) {
                      setCfAuto(false);
                      setCfIndex((i) => (i - 1 + images.length) % images.length);
                    }
                  }}
                  onClick={() => {
                    if (isCenter) {
                      openLightbox(idx);
                    } else {
                      setCfAuto(false);
                      setCfIndex(idx);
                    }
                  }}
                  className={`group absolute h-[325px] w-[225px] cursor-pointer overflow-hidden rounded-[1.75rem] border-[3px] bg-stone-900 shadow-2xl sm:h-[385px] sm:w-[270px] ${
                    isCenter ? 'border-white ring-2 ring-black/10' : 'border-white/70'
                  }`}
                >
                  <img
                    src={url}
                    alt={`Ảnh cưới 3D ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full select-none object-cover pointer-events-none transition duration-700 group-hover:scale-105"
                  />
                  {/* Glossy sheen sweep */}
                  <div className="photo-sheen-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full" />

                  <div
                    className={`pointer-events-none absolute inset-0 transition ${
                      isCenter
                        ? 'bg-gradient-to-t from-black/65 via-transparent to-black/15'
                        : 'bg-black/30'
                    }`}
                  />

                  {isCenter && (
                    <>
                      <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
                        {String(idx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                      </span>
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-sm">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 text-left text-white">
                        <p className="font-script-wedding text-2xl leading-tight drop-shadow-sm">
                          {CAPTION_NOTES[idx % CAPTION_NOTES.length]}
                        </p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-white/80">
                          Vuốt hoặc chạm xem ảnh lớn
                        </p>
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* 3D Stage Controls */}
          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCfAuto(false);
                setCfIndex((i) => (i - 1 + images.length) % images.length);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 shadow-xs hover:bg-stone-50"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setCfAuto((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-stone-700 shadow-xs hover:bg-white"
            >
              {cfAuto ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {cfAuto ? 'Đang tự xoay 3D' : 'Tự xoay 3D'}
            </button>

            <button
              type="button"
              onClick={() => {
                setCfAuto(false);
                setCfIndex((i) => (i + 1) % images.length);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: resolvedAccent }}
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================
          MODE 2: INTERACTIVE 3D WEDDING PHOTOBOOK ("Lật Trang Sách")
      ================================================================= */}
      {mode === 'flipbook' && (
        <div className="mx-auto max-w-2xl">
          {/* Hardcover Linen Outer Book Binding */}
          <div
            className="relative rounded-[1.75rem] p-2.5 shadow-2xl sm:p-4"
            style={{
              background: `linear-gradient(135deg, ${resolvedAccent}E6, #1F1715)`,
            }}
          >
            {/* Book Inner Paper Stack */}
            <div
              className="relative overflow-hidden rounded-2xl bg-[#FCF9F3] shadow-inner"
              style={{ perspective: '1600px' }}
            >
              {/* Center Book Spine Shadow */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-black/15 via-black/5 to-black/15 sm:block" />

              <AnimatePresence mode="wait" custom={bookDir}>
                <motion.div
                  key={safeSpread}
                  custom={bookDir}
                  initial={{ opacity: 0, rotateY: bookDir > 0 ? 22 : -22, scale: 0.98 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: bookDir > 0 ? -22 : 22, scale: 0.98 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 divide-y divide-stone-200/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0"
                >
                  {/* LEFT PAGE */}
                  <div className="relative flex flex-col justify-between p-4 sm:p-6">
                    <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
                      <span>Wedding Photobook</span>
                      <span>Trang {String(leftPageIdx + 1).padStart(2, '0')}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(leftPageIdx)}
                      className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl border-4 border-white bg-stone-100 shadow-md"
                    >
                      <img
                        src={images[leftPageIdx]}
                        alt={`Trang ảnh ${leftPageIdx + 1}`}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <div className="mt-3 text-center">
                      <p className="font-script-wedding text-xl" style={{ color: resolvedAccent }}>
                        {CAPTION_NOTES[leftPageIdx % CAPTION_NOTES.length]}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT PAGE */}
                  <div className="relative flex flex-col justify-between p-4 sm:p-6">
                    <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
                      <span>Chapter {String(safeSpread + 1).padStart(2, '0')}</span>
                      <span>Trang {String(rightPageIdx + 1).padStart(2, '0')}</span>
                    </div>

                    {rightPageIdx < images.length ? (
                      <>
                        <button
                          type="button"
                          onClick={() => openLightbox(rightPageIdx)}
                          className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl border-4 border-white bg-stone-100 shadow-md"
                        >
                          <img
                            src={images[rightPageIdx]}
                            alt={`Trang ảnh ${rightPageIdx + 1}`}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                          <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </button>
                        <div className="mt-3 text-center">
                          <p className="font-script-wedding text-xl" style={{ color: resolvedAccent }}>
                            {CAPTION_NOTES[rightPageIdx % CAPTION_NOTES.length]}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 bg-white/80 p-6 text-center text-stone-700">
                        <Heart
                          className="h-8 w-8 fill-current"
                          style={{ color: resolvedAccent }}
                        />
                        <p className="mt-3 font-script-wedding text-3xl" style={{ color: resolvedAccent }}>
                          Forever &amp; Always
                        </p>
                        <p className="mt-2 font-lora-editorial text-xs italic text-stone-500">
                          “Mỗi bức ảnh là một lời hứa nắm tay nhau đi qua mọi mùa yêu thương.”
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Flipbook Navigation Controls */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={turnBookPrev}
              className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-xs hover:bg-stone-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Trang trước
            </button>
            <span className="rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-xs font-bold text-stone-600 shadow-xs">
              Tờ {safeSpread + 1} / {totalSpreads}
            </span>
            <button
              type="button"
              onClick={turnBookNext}
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: resolvedAccent }}
            >
              Lật trang sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================
          MODE 3: DUAL-ROW INFINITE CINEMA FILMSTRIP MARQUEE ("Dải Phim Chạy")
      ================================================================= */}
      {mode === 'marquee' && (
        <div className="space-y-3">
          <div
            className="album-marquee-track relative overflow-hidden rounded-3xl border border-stone-800/15 bg-stone-950 py-5 shadow-2xl"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
            }}
          >
            {/* Cinema Sprocket Strip Top */}
            <div className="mb-3 flex justify-around px-3 opacity-35">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={`sp-t-${i}`} className="h-2 w-3.5 rounded-[2px] bg-stone-400" />
              ))}
            </div>

            {/* Row 1: Leftward Cinema Reel */}
            <div
              className="album-marquee-left gap-3.5"
              style={marqueePaused ? { animationPlayState: 'paused' } : undefined}
            >
              {marqueeRowA.map((url, i) => {
                const origIdx = i % images.length;
                return (
                  <button
                    key={`mqa-${i}`}
                    type="button"
                    onClick={() => openLightbox(origIdx)}
                    className="group relative h-44 w-36 shrink-0 overflow-hidden rounded-xl border-2 border-white/15 bg-stone-900 shadow-lg sm:h-52 sm:w-44"
                  >
                    <img
                      src={url}
                      alt={`Cuộn phim cưới ${origIdx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-200 backdrop-blur-xs">
                      35MM • #{String(origIdx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 2: Rightward Polaroid Strip */}
            <div
              className="album-marquee-right mt-3.5 gap-3.5"
              style={marqueePaused ? { animationPlayState: 'paused' } : undefined}
            >
              {marqueeRowB.map((url, i) => {
                const origIdx = images.length - 1 - (i % images.length);
                return (
                  <button
                    key={`mqb-${i}`}
                    type="button"
                    onClick={() => openLightbox(origIdx)}
                    className="group relative w-40 shrink-0 rounded-xl bg-white p-1.5 pb-6 text-left shadow-lg transition hover:-translate-y-1 sm:w-48"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone-200">
                      <img
                        src={url}
                        alt={`Khoảnh khắc ${origIdx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-1.5 truncate px-1 font-script-wedding text-base text-stone-700">
                      {CAPTION_NOTES[origIdx % CAPTION_NOTES.length]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Cinema Sprocket Strip Bottom */}
            <div className="mt-3 flex justify-around px-3 opacity-35">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={`sp-b-${i}`} className="h-2 w-3.5 rounded-[2px] bg-stone-400" />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 shadow-xs hover:bg-stone-50"
            >
              {marqueePaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {marqueePaused ? 'Chạy tiếp dải phim' : 'Tạm dừng dải phim'}
            </button>
            <button
              type="button"
              onClick={() => openLightbox(0)}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-xs"
              style={{ backgroundColor: resolvedAccent }}
            >
              <Expand className="h-3.5 w-3.5" />
              Xem toàn bộ {images.length} ảnh
            </button>
          </div>
        </div>
      )}

      {/* ================================================================
          MODE 4: EXPANDING CURTAIN ACCORDION ("Rèm Ảnh Bung")
      ================================================================= */}
      {mode === 'accordion' && (
        <div className="space-y-3">
          <div className="flex h-[360px] w-full gap-1.5 overflow-hidden rounded-3xl sm:h-[430px] sm:gap-2.5">
            {accordionImages.map((url, idx) => {
              const isActive = safeAccordionIdx === idx;
              return (
                <div
                  key={`acc-${idx}`}
                  onMouseEnter={() => setAccordionIdx(idx)}
                  onClick={() => {
                    if (isActive) {
                      openLightbox(idx);
                    } else {
                      setAccordionIdx(idx);
                    }
                  }}
                  style={{
                    flexGrow: isActive ? 4.8 : 0.85,
                    transition: 'flex-grow 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="group relative min-w-[38px] flex-1 cursor-pointer overflow-hidden rounded-2xl bg-stone-900 shadow-lg ring-1 ring-black/10"
                >
                  <img
                    src={url}
                    alt={`Ảnh cưới ${idx + 1}`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-700 ${
                      isActive ? 'scale-100 brightness-100' : 'scale-110 brightness-75'
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 transition duration-500 ${
                      isActive
                        ? 'bg-gradient-to-t from-black/70 via-transparent to-black/15'
                        : 'bg-black/35'
                    }`}
                  />

                  {/* Index Pill */}
                  <span
                    className="pointer-events-none absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs"
                    style={{
                      backgroundColor: isActive ? resolvedAccent : 'rgba(0,0,0,0.45)',
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Active Caption & Zoom */}
                  {isActive ? (
                    <>
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-sm">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="pointer-events-none absolute bottom-4 left-4 right-4 text-left text-white"
                      >
                        <p className="font-script-wedding text-2xl sm:text-3xl drop-shadow-sm">
                          {CAPTION_NOTES[idx % CAPTION_NOTES.length]}
                        </p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-white/80">
                          Chạm lần nữa để phóng to
                        </p>
                      </motion.div>
                    </>
                  ) : (
                    <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
                      <span className="hidden [writing-mode:vertical-rl] rotate-180 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/85 sm:block">
                        {CAPTION_NOTES[idx % CAPTION_NOTES.length]}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {images.length > 6 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => openLightbox(6)}
                className="rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                + Xem thêm {images.length - 6} ảnh khác trong Album
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================================================================
          MODE 5: ROMANTIC ARCH & SCRAPBOOK MEMORY WALL ("Tường Kỷ Niệm")
      ================================================================= */}
      {mode === 'heart-mosaic' && (
        <div className="relative rounded-3xl border border-stone-200/70 bg-gradient-to-br from-rose-50/50 via-white/80 to-amber-50/40 p-4 shadow-inner sm:p-6">
          <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-12 sm:gap-5">
            {/* Left Tilted Scrapbook Photo */}
            {images[1] && (
              <motion.button
                type="button"
                initial={{ opacity: 0, x: -20, rotate: -6 }}
                whileInView={{ opacity: 1, x: 0, rotate: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                onClick={() => openLightbox(1)}
                className="group relative col-span-1 rounded-2xl border border-stone-200 bg-white p-2 pb-7 shadow-lg sm:col-span-4"
              >
                {/* Translucent Washi Tape */}
                <span
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-2 rounded-xs opacity-60"
                  style={{ backgroundColor: resolvedAccent }}
                />
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={images[1]}
                    alt="Kỷ niệm 2"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 font-script-wedding text-base text-stone-700">
                  {CAPTION_NOTES[1]}
                </p>
              </motion.button>
            )}

            {/* Center Cathedral Arch Hero Portrait */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openLightbox(0)}
              className="group relative col-span-2 order-first mx-auto w-full max-w-[260px] overflow-hidden rounded-t-[9rem] rounded-b-3xl border-[5px] border-white bg-stone-100 shadow-2xl ring-2 ring-black/5 sm:order-none sm:col-span-4 sm:max-w-none"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={images[0]}
                  alt="Kỷ niệm chính"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-3 inset-x-3 text-center text-white">
                <Heart className="mx-auto mb-1 h-4 w-4 fill-white text-white" />
                <p className="font-script-wedding text-2xl leading-none">Our Best Day</p>
              </div>
            </motion.button>

            {/* Right Tilted Scrapbook Photo */}
            {images[2] && (
              <motion.button
                type="button"
                initial={{ opacity: 0, x: 20, rotate: 6 }}
                whileInView={{ opacity: 1, x: 0, rotate: 3 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                onClick={() => openLightbox(2)}
                className="group relative col-span-1 rounded-2xl border border-stone-200 bg-white p-2 pb-7 shadow-lg sm:col-span-4"
              >
                <span
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-2 rounded-xs opacity-60"
                  style={{ backgroundColor: resolvedAccent }}
                />
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={images[2]}
                    alt="Kỷ niệm 3"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 font-script-wedding text-base text-stone-700">
                  {CAPTION_NOTES[2]}
                </p>
              </motion.button>
            )}
          </div>

          {/* Lower Staggered Mini Gallery Row */}
          {images.length > 3 && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.slice(3).map((url, offset) => {
                const idx = offset + 3;
                const tilt = offset % 2 === 0 ? -1.8 : 1.8;
                return (
                  <motion.button
                    key={`hm-${idx}`}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ delay: offset * 0.06 }}
                    whileHover={{ scale: 1.04, rotate: 0 }}
                    style={{ rotate: `${tilt}deg` }}
                    onClick={() => openLightbox(idx)}
                    className="group relative overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 shadow-md"
                  >
                    <div className="aspect-square overflow-hidden rounded-xl bg-stone-100">
                      <img
                        src={url}
                        alt={`Ảnh kỷ niệm ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================
          MODE 6: EDITORIAL MAGAZINE BENTO COLLAGE ("Tạp Chí Bento")
      ================================================================= */}
      {mode === 'editorial' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
          {images.map((url, idx) => {
            let spanClass = 'col-span-1 aspect-[3/4] sm:col-span-2';
            if (idx === 0) {
              spanClass =
                'col-span-2 aspect-[4/3] sm:col-span-4 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]';
            } else if (idx === 1 || idx === 2) {
              spanClass = 'col-span-1 aspect-[4/5] sm:col-span-2';
            } else if (idx === 3 || idx === 4) {
              spanClass = 'col-span-2 aspect-[16/10] sm:col-span-3 sm:aspect-[4/3]';
            } else if (idx % 3 === 2) {
              spanClass = 'col-span-2 aspect-[4/3] sm:col-span-6 sm:aspect-[21/9]';
            }

            return (
              <motion.button
                key={`${url}-${idx}`}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                onClick={() => openLightbox(idx)}
                className={`group relative overflow-hidden bg-stone-200 shadow-md ring-1 ring-black/10 ${roundedClass} ${spanClass}`}
              >
                <img
                  src={url}
                  alt={`Ảnh cưới ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="photo-sheen-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 opacity-70 transition group-hover:opacity-90" />

                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white/95 backdrop-blur-xs">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-stone-900 opacity-0 shadow-sm transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>

                {idx === 0 && (
                  <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-left text-white">
                    <div>
                      <p className="font-script-wedding text-2xl leading-none drop-shadow-sm">
                        Forever &amp; Always
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/85">
                        Chạm để xem toàn bộ {images.length} ảnh
                      </p>
                    </div>
                    <Heart className="h-5 w-5 fill-white/85 text-white drop-shadow-sm" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* ================================================================
          MODE 7: INTERACTIVE 3D POLAROID CARD STACK ("Tập Ảnh Lật")
      ================================================================= */}
      {mode === 'polaroid' && (
        <div className="mx-auto max-w-sm py-3">
          <div className="relative mx-auto h-[440px] w-full sm:h-[470px]">
            {/* Stacked Background Polaroid Cards */}
            {[3, 2, 1].map((offset) => {
              if (images.length <= offset) return null;
              const bgIdx = (deckIndex + offset) % images.length;
              const angle = offset === 1 ? 5 : offset === 2 ? -6 : 9;
              return (
                <div
                  key={`bg-${bgIdx}-${offset}`}
                  onClick={nextDeck}
                  style={{
                    transform: `rotate(${angle}deg) translateY(${offset * 6}px) scale(${
                      1 - offset * 0.04
                    })`,
                  }}
                  className="absolute inset-0 cursor-pointer rounded-3xl border border-stone-200 bg-white p-3.5 pb-14 shadow-lg transition duration-300"
                >
                  <img
                    src={images[bgIdx]}
                    alt=""
                    className="h-full w-full rounded-2xl object-cover opacity-85"
                  />
                </div>
              );
            })}

            {/* Active Front Polaroid Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={deckIndex}
                initial={{ opacity: 0, x: 55, rotate: 6, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: POLAROID_ROTATIONS[deckIndex % POLAROID_ROTATIONS.length] * 0.35,
                  scale: 1,
                }}
                exit={{ opacity: 0, x: -75, rotate: -9, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 250, damping: 23 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_e, info) => {
                  if (info.offset.x < -50) nextDeck();
                  if (info.offset.x > 50) prevDeck();
                }}
                className="absolute inset-0 cursor-grab rounded-3xl border border-stone-200 bg-white p-3.5 pb-16 text-stone-900 shadow-2xl active:cursor-grabbing"
              >
                {/* Decorative Top Tape */}
                <span
                  className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rounded-xs opacity-65 shadow-xs"
                  style={{ backgroundColor: resolvedAccent }}
                />

                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src={images[deckIndex]}
                    alt={`Ảnh cưới ${deckIndex + 1}`}
                    className="h-full w-full select-none object-cover pointer-events-none"
                  />
                  <button
                    type="button"
                    onClick={() => openLightbox(deckIndex)}
                    className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs hover:bg-black/75"
                    aria-label="Phóng to ảnh"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Handwritten Polaroid Footer */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-script-wedding text-xl text-stone-800">
                    {CAPTION_NOTES[deckIndex % CAPTION_NOTES.length]}
                  </span>
                  <span className="font-mono text-xs font-bold text-stone-400">
                    {String(deckIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevDeck}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 shadow-xs hover:bg-stone-50"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-stone-600 shadow-xs">
              Vuốt hoặc bấm lật ảnh ({deckIndex + 1}/{images.length})
            </span>
            <button
              type="button"
              onClick={nextDeck}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: resolvedAccent }}
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================================
          MODE 8: CINEMATIC KEN-BURNS SLIDESHOW + FILMSTRIP ("Điện Ảnh")
      ================================================================= */}
      {mode === 'slideshow' && (
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-950 shadow-2xl sm:aspect-[16/10]">
            {/* Top Live Story Progress Bars */}
            <div className="absolute left-3.5 right-3.5 top-2.5 z-20 flex gap-1">
              {images.map((_, idx) => (
                <div key={`prog-${idx}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                  {idx < slideIndex ? (
                    <div className="h-full w-full bg-white" />
                  ) : idx === slideIndex ? (
                    <motion.div
                      key={`bar-${slideIndex}-${autoPlay}`}
                      initial={{ width: '0%' }}
                      animate={{ width: autoPlay ? '100%' : '35%' }}
                      transition={{ duration: autoPlay ? 4 : 0.3, ease: 'linear' }}
                      className="h-full bg-white"
                    />
                  ) : null}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.img
                key={slideIndex}
                src={images[slideIndex]}
                alt={`Trình chiếu ảnh cưới ${slideIndex + 1}`}
                initial={{ opacity: 0, scale: 1.12, x: slideIndex % 2 === 0 ? -12 : 12 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                onClick={() => openLightbox(slideIndex)}
                className="h-full w-full cursor-pointer object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

            {/* Top Controls */}
            <div className="absolute left-3.5 right-3.5 top-6 z-20 flex items-center justify-between">
              <span className="rounded-full bg-black/50 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs">
                {String(slideIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs hover:bg-black/75"
                >
                  {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoPlay ? 'Tạm dừng' : 'Tự động phát'}
                </button>
                <button
                  type="button"
                  onClick={() => openLightbox(slideIndex)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs hover:bg-black/75"
                  aria-label="Phóng to"
                >
                  <Expand className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-xs hover:bg-black/70"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i + 1) % images.length)}
              className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-xs hover:bg-black/70"
              aria-label="Ảnh sau"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-10 text-left text-white">
              <p className="font-script-wedding text-2xl drop-shadow-sm">
                {CAPTION_NOTES[slideIndex % CAPTION_NOTES.length]}
              </p>
            </div>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {images.map((url, idx) => (
              <button
                key={`thumb-${idx}`}
                type="button"
                onClick={() => {
                  setSlideIndex(idx);
                  setAutoPlay(false);
                }}
                className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                  slideIndex === idx
                    ? 'scale-105 border-white shadow-md'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                style={
                  slideIndex === idx
                    ? { borderColor: resolvedAccent, boxShadow: `0 0 0 2px ${resolvedAccent}40` }
                    : undefined
                }
              >
                <img src={url} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================
          LUXURY FULL-SCREEN LIGHTBOX WITH AMBIENT BACKDROP + ZOOM + AUTOPLAY
      ================================================================= */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden bg-black/95 p-4 backdrop-blur-md"
                onClick={() => {
                  setLightboxIndex(null);
                  setLightboxZoomed(false);
                  setLightboxPlay(false);
                }}
              >
                {/* Ambient Blurred Matching Backdrop */}
                <img
                  src={images[lightboxIndex]}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-3xl"
                />

                {/* Top Bar */}
                <div
                  className="relative z-10 flex w-full max-w-4xl items-center justify-between text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white/15 px-3.5 py-1 font-mono text-xs font-semibold">
                      {lightboxIndex + 1} / {images.length}
                    </span>
                    <span className="hidden font-script-wedding text-lg text-white/90 sm:inline">
                      {CAPTION_NOTES[lightboxIndex % CAPTION_NOTES.length]}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxPlay((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
                      title="Tự động trình chiếu"
                    >
                      {lightboxPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{lightboxPlay ? 'Dừng' : 'Chiếu tự động'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxZoomed((z) => !z)}
                      className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                      aria-label="Phóng to / thu nhỏ"
                    >
                      {lightboxZoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxIndex(null);
                        setLightboxZoomed(false);
                        setLightboxPlay(false);
                      }}
                      className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                      aria-label="Đóng ảnh"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Main Swipable + Zoomable Image */}
                <div
                  className="relative z-10 flex w-full max-w-5xl flex-1 items-center justify-center py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={prevLightbox}
                    className="absolute left-1 z-20 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/30 sm:left-3"
                    aria-label="Ảnh trước"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <motion.img
                    key={lightboxIndex}
                    src={images[lightboxIndex]}
                    alt={`Ảnh cưới ${lightboxIndex + 1}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: lightboxZoomed ? 1.55 : 1 }}
                    transition={{ duration: 0.25 }}
                    drag={lightboxZoomed ? true : 'x'}
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    onDoubleClick={() => setLightboxZoomed((z) => !z)}
                    onDragEnd={(_e, info) => {
                      if (lightboxZoomed) return;
                      if (info.offset.x < -60) nextLightbox();
                      if (info.offset.x > 60) prevLightbox();
                    }}
                    className="max-h-[70dvh] max-w-full cursor-zoom-in rounded-2xl object-contain shadow-2xl"
                  />

                  <button
                    type="button"
                    onClick={nextLightbox}
                    className="absolute right-1 z-20 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/30 sm:right-3"
                    aria-label="Ảnh tiếp theo"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                {/* Bottom Filmstrip */}
                <div
                  className="no-scrollbar relative z-10 flex max-w-full gap-2 overflow-x-auto pb-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  {images.map((url, idx) => (
                    <button
                      key={`lb-thumb-${idx}`}
                      type="button"
                      onClick={() => {
                        setLightboxZoomed(false);
                        setLightboxIndex(idx);
                      }}
                      className={`h-12 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        lightboxIndex === idx
                          ? 'scale-105 border-white opacity-100'
                          : 'border-transparent opacity-45 hover:opacity-80'
                      }`}
                    >
                      <img src={url} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
