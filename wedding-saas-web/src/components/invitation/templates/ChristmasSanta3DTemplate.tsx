'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  BookOpen,
  Calendar,
  CloudSnow,
  Crown,
  Film,
  Gift,
  Heart,
  Layers,
  LayoutGrid,
  MapPin,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Trees,
  X,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { MonogramCrest, OrnamentalFlourish } from '../TemplateOrnaments';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import {
  ChristmasGiftTreeBox,
  FlyingSantaSleigh,
  InteractiveChristmasStockings,
  ReindeerPhotoRevealStage,
  SantaSleighArt,
} from './ChristmasMagicEvents';
import { TemplateProps } from './WaxSealRedTemplate';

type XmasScene = 'pine-lights' | 'velvet-stockings' | 'golden-bauble' | 'gift-night';
type XmasEffect = 'snow-sleigh' | 'crystal-blizzard' | 'golden-lights' | 'silent-night';
type XmasDisplayMode = 'xmas-diorama' | 'north-pole-letter' | 'xmas-vogue' | 'winter-triptych';

const SCENES: Record<
  XmasScene,
  {
    label: string;
    short: string;
    backdrop: string;
    overlay: string;
    accent: string;
    gold: string;
  }
> = {
  'pine-lights': {
    label: 'Đêm Thông Ánh Đèn',
    short: 'Thông Đêm',
    backdrop: '/effects/christmas/bg-xmas-winter-night.jpg',
    overlay: 'linear-gradient(180deg, rgba(16,28,22,0.52) 0%, rgba(12,26,20,0.45) 55%, rgba(10,18,15,0.82) 100%)',
    accent: '#B91C1C',
    gold: '#F5D076',
  },
  'velvet-stockings': {
    label: 'Tất Nhung & Quả Châu Đỏ',
    short: 'Tất Nhung Đỏ',
    backdrop: '/effects/christmas/bg-xmas-tree-lights.jpg',
    overlay: 'linear-gradient(180deg, rgba(54,10,14,0.58) 0%, rgba(44,10,14,0.48) 55%, rgba(24,6,9,0.84) 100%)',
    accent: '#DC2626',
    gold: '#FDE047',
  },
  'golden-bauble': {
    label: 'Lò Sưởi & Quả Châu Vàng',
    short: 'Quả Châu Vàng',
    backdrop: '/effects/christmas/bg-xmas-golden-bokeh.jpg',
    overlay: 'linear-gradient(180deg, rgba(38,24,12,0.55) 0%, rgba(32,20,10,0.46) 55%, rgba(18,12,7,0.82) 100%)',
    accent: '#C2410C',
    gold: '#FCD34D',
  },
  'gift-night': {
    label: 'Đêm Quà Tặng Giáng Sinh',
    short: 'Đêm Quà Noel',
    backdrop: '/effects/christmas/bg-xmas-gifts.jpg',
    overlay: 'linear-gradient(180deg, rgba(46,12,16,0.56) 0%, rgba(30,18,22,0.48) 55%, rgba(16,8,12,0.84) 100%)',
    accent: '#991B1B',
    gold: '#FBBF24',
  },
};

const EFFECTS: Array<{ key: XmasEffect; label: string; icon: React.ReactNode }> = [
  { key: 'snow-sleigh', label: 'Tuyết Rơi & Xe Tuần Lộc', icon: <Snowflake className="h-3.5 w-3.5" /> },
  { key: 'crystal-blizzard', label: 'Bão Tuyết Pha Lê 3D', icon: <CloudSnow className="h-3.5 w-3.5" /> },
  { key: 'golden-lights', label: 'Ánh Kim & Đèn Lễ Hội', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { key: 'silent-night', label: 'Đêm An Lành Lấp Lánh', icon: <Star className="h-3.5 w-3.5" /> },
];

const DISPLAY_MODES: Array<{ key: XmasDisplayMode; label: string; icon: React.ReactNode }> = [
  { key: 'xmas-diorama', label: 'Thiệp Tuyết 3D', icon: <Layers className="h-3.5 w-3.5" /> },
  { key: 'north-pole-letter', label: 'Thư Bắc Cực Mở Đôi', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { key: 'xmas-vogue', label: 'Tạp Chí Noel', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { key: 'winter-triptych', label: '3 Khung Phim Đông', icon: <Film className="h-3.5 w-3.5" /> },
];

const SNOW_CRYSTALS = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 19 + 3) % 95}%`,
  delay: `${((i * 0.65) % 11).toFixed(2)}s`,
  duration: `${9 + (i % 5) * 1.8}s`,
  size: 15 + (i % 4) * 5,
  frost: i % 2 === 0,
}));

const GOLDEN_LIGHTS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 23 + 6) % 94}%`,
  top: `${(i * 17 + 10) % 86}%`,
  delay: `${(i * 0.35).toFixed(2)}s`,
  size: 5 + (i % 3) * 2,
}));

const GARLAND_BULBS = Array.from({ length: 16 }, (_, i) => ({
  color: i % 3 === 0 ? '#EF4444' : i % 3 === 1 ? '#FDE047' : '#22C55E',
  delay: `${(i * 0.2).toFixed(1)}s`,
}));

interface TapSnowBurst {
  id: number;
  x: number;
  y: number;
}

export function ChristmasSanta3DTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [scene, setScene] = useState<XmasScene>('pine-lights');
  const [effectMode, setEffectMode] = useState<XmasEffect>('snow-sleigh');
  const [displayMode, setDisplayMode] = useState<XmasDisplayMode>('xmas-diorama');
  const [studioOpen, setStudioOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bursts, setBursts] = useState<TapSnowBurst[]>([]);

  const activeScene = SCENES[scene];
  const accent = activeScene.accent;
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;
  const gallery = data.media.gallery || [];
  const secPhoto1 = gallery[0] || data.media.coverImage;
  const secPhoto2 = gallery[1] || data.media.coverImage;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (previewMode) return;
    const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
    const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    setTilt({ x: nx * 16, y: ny * 12 });
  };

  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (previewMode || !opened) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, label')) return;
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 1800);
  };

  const layerPosClass = previewMode ? 'absolute inset-0' : 'fixed inset-0';

  return (
    <div
      onMouseMove={handlePointerMove}
      onClick={handleStageTap}
      className="relative min-h-dvh-safe overflow-x-clip text-white"
    >
      {/* =================================================================
          PERSISTENT TOP-TO-BOTTOM LIVING 3D CHRISTMAS WONDERLAND
      ================================================================== */}
      <div className={`pointer-events-none ${layerPosClass} z-0 overflow-hidden bg-[#180709]`}>
        {/* 1. Deep Real Christmas Landscape with 3D Parallax */}
        <div
          className="absolute -inset-6 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(-tilt.x * 0.7).toFixed(1)}px, ${(-tilt.y * 0.5).toFixed(1)}px, 0) scale(1.07)`,
          }}
        >
          <img
            src={activeScene.backdrop}
            alt={activeScene.label}
            className="h-full w-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 transition-all duration-700" style={{ background: activeScene.overlay }} />
        </div>

        {/* 2. Top Twinkling Christmas Fairy-Light Garland */}
        <div className="absolute inset-x-0 top-0 z-20 flex justify-around border-b border-amber-300/20 bg-black/25 px-2 py-1.5 backdrop-blur-2xs">
          {GARLAND_BULBS.map((b, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full animate-pulse"
              style={{
                backgroundColor: b.color,
                animationDelay: b.delay,
                boxShadow: `0 0 10px 3px ${b.color}`,
              }}
            />
          ))}
        </div>

        {/* 3. Persistent Glowing Golden Spiral Christmas Trees Framing Both Viewport Edges */}
        <div
          className="absolute inset-x-0 bottom-0 flex items-end justify-between transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(tilt.x * 0.9).toFixed(1)}px, ${(tilt.y * 0.35).toFixed(1)}px, 0)`,
          }}
        >
          <img
            src="/effects/christmas/xmas-tree-gold.webp"
            alt=""
            className="forest-tree-sway -ml-14 h-56 w-auto opacity-70 drop-shadow-[0_0_24px_rgba(253,224,71,0.45)] sm:-ml-10 sm:h-80"
          />
          <img
            src="/effects/christmas/xmas-tree-gold.webp"
            alt=""
            className="forest-tree-sway-alt -mr-14 h-56 w-auto -scale-x-100 opacity-70 drop-shadow-[0_0_24px_rgba(253,224,71,0.45)] sm:-mr-10 sm:h-80"
          />
        </div>

        {/* 4. Ambient Background Sleigh Crossing Moonlit Sky */}
        {effectMode === 'snow-sleigh' && (
          <div className="bird-soar-reverse absolute left-0 top-[20%] opacity-60" style={{ animationDuration: '30s' }}>
            <SantaSleighArt className="h-14 w-auto sm:h-18" />
          </div>
        )}

        {/* 5. Layered Real 3D Crystal Snowflakes Falling Across Entire Viewport */}
        {(effectMode === 'snow-sleigh' || effectMode === 'crystal-blizzard' || effectMode === 'silent-night') &&
          SNOW_CRYSTALS.slice(0, effectMode === 'crystal-blizzard' ? 20 : 12).map((s, i) => (
            <span
              key={`sc-${i}`}
              className={i % 2 === 0 ? 'ambient-fall-a absolute -top-10' : 'ambient-fall-b absolute -top-10'}
              style={{
                left: s.left,
                animationDelay: s.delay,
                animationDuration: effectMode === 'crystal-blizzard' ? `${6 + (i % 4)}s` : s.duration,
                opacity: i % 3 === 0 ? 0.55 : 0.88,
              }}
            >
              <img
                src={s.frost ? '/effects/tuyet-roi-frost.png' : '/effects/tuyet-roi.png'}
                alt=""
                style={{ width: `${s.size}px`, height: `${s.size}px` }}
                className="object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.75)]"
              />
            </span>
          ))}

        {/* 6. Warm Golden Christmas Fairy Lights & Sparkles */}
        {(effectMode === 'golden-lights' || effectMode === 'snow-sleigh' || effectMode === 'silent-night') &&
          GOLDEN_LIGHTS.map((g, i) => (
            <span
              key={`gl-${i}`}
              className="firefly-float absolute rounded-full"
              style={{
                left: g.left,
                top: g.top,
                width: `${g.size}px`,
                height: `${g.size}px`,
                animationDelay: g.delay,
                backgroundColor: i % 3 === 0 ? '#FCA5A5' : '#FEF08A',
                boxShadow:
                  effectMode === 'golden-lights'
                    ? '0 0 18px 6px rgba(251,191,36,0.9)'
                    : '0 0 12px 3px rgba(253,224,71,0.65)',
              }}
            />
          ))}
      </div>

      {/* TAP-ANYWHERE SNOW CRYSTAL + GOLDEN SPARKLE BURST */}
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {bursts.map((b) => (
            <motion.img
              key={b.id}
              src={b.id % 2 === 0 ? '/effects/tuyet-roi-frost.png' : '/effects/kim-tuyen.png'}
              alt=""
              initial={{ x: b.x - 16, y: b.y - 16, scale: 0.3, rotate: 0, opacity: 0 }}
              animate={{
                x: b.x + (b.id % 2 === 0 ? 45 : -45),
                y: b.y - 120,
                scale: [0.3, 1.25, 0.8],
                rotate: 180,
                opacity: [0, 1, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.7, ease: 'easeOut' }}
              className="fixed left-0 top-0 h-9 w-9 drop-shadow-[0_0_12px_rgba(253,224,71,0.8)]"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* =================================================================
          INTERACTIVE FLYING SANTA & REINDEER SLEIGH (CATCH FOR GIFT!)
      ================================================================== */}
      {opened && (
        <FlyingSantaSleigh
          gallery={gallery}
          groomName={data.couple.groom.shortName}
          brideName={data.couple.bride.shortName}
          accent={accent}
          previewMode={previewMode}
        />
      )}

      {/* =================================================================
          1. SPLASH CURTAIN — CRIMSON VELVET & CHRISTMAS PINE GATES
      ================================================================== */}
      <AnimatePresence>
        {!opened && (
          <div className="fixed inset-0 z-50 flex overflow-hidden bg-[#2C070A]">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-r-2 border-amber-300/60 bg-gradient-to-br from-[#5C0D14] via-[#3A090D] to-[#1D0507]"
            >
              <img
                src="/effects/christmas/xmas-tree-gold.webp"
                alt=""
                className="forest-tree-sway pointer-events-none absolute -bottom-6 -left-10 h-64 w-auto opacity-75 sm:h-80"
              />
            </motion.div>

            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-l-2 border-amber-300/60 bg-gradient-to-bl from-[#5C0D14] via-[#3A090D] to-[#1D0507]"
            >
              <img
                src="/effects/christmas/xmas-tree-gold.webp"
                alt=""
                className="forest-tree-sway-alt pointer-events-none absolute -bottom-6 -right-10 h-64 w-auto -scale-x-100 opacity-75 sm:h-80"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-black/45 px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.32em] text-amber-200 backdrop-blur-md">
                <Crown className="h-3.5 w-3.5" />
                LIMITED EDITION • GIÁNG SINH AN LÀNH 3D
              </span>

              <div className="mt-5">
                <SantaSleighArt className="mx-auto h-16 w-auto sm:h-20" />
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleOpen}
                className="mt-5 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-b from-[#B91C1C] to-[#6B0E14] shadow-[0_0_55px_rgba(251,191,36,0.5)] ring-4 ring-white/15"
              >
                <Gift className="h-9 w-9 text-amber-200" />
                <span className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-100">
                  Mở Thiệp Noel
                </span>
              </motion.button>

              <h1 className="mt-6 font-script-wedding text-5xl text-amber-200 drop-shadow-lg sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>

              {guestName && (
                <p className="mt-3 rounded-full border border-amber-300/40 bg-black/45 px-5 py-1.5 text-xs text-rose-100 backdrop-blur-md">
                  Merry Christmas &amp; Kính mời: <strong className="text-amber-200">{guestName}</strong>
                </p>
              )}

              <p className="mt-3 animate-pulse text-xs text-amber-200/85">
                Bắt Ông Già Noel thả quà • Rút ảnh từ Dây Tất Đỏ • Gọi Tuần Lộc Lật Ảnh 3D!
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================
          FLOATING CHRISTMAS 3D STUDIO DOCK (4 SCENES × 4 DISPLAY × 4 EFFECTS)
      ================================================================== */}
      {!previewMode && opened && (
        <div className="fixed right-4 top-7 z-40 flex flex-col items-end">
          <button
            type="button"
            onClick={() => setStudioOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-[#5C0D14]/90 px-4 py-2 text-xs font-bold text-amber-200 shadow-2xl backdrop-blur-md transition hover:scale-105"
          >
            {studioOpen ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
            <span>Tùy Biến Noel 3D</span>
          </button>

          <AnimatePresence>
            {studioOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                className="mt-2 w-[310px] max-w-[92vw] space-y-4 rounded-3xl border border-amber-300/35 bg-[#26070A]/95 p-4 text-left text-white shadow-2xl backdrop-blur-xl"
              >
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-amber-300">
                    1. Dạng Hiển Thị Trang (4 kiểu)
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5">
                    {DISPLAY_MODES.map((m) => (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setDisplayMode(m.key)}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                          displayMode === m.key
                            ? 'bg-amber-400 text-stone-950 shadow-sm'
                            : 'bg-white/5 text-white/85 hover:bg-white/15'
                        }`}
                      >
                        {m.icon}
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-rose-300">
                    2. Khung Cảnh Giáng Sinh (4 cảnh)
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(Object.keys(SCENES) as XmasScene[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setScene(k)}
                        className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold transition ${
                          scene === k
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'bg-white/5 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        {SCENES[k].short}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-sky-300">
                    3. Hiệu Ứng Tuyết &amp; Đèn (4 hiệu ứng)
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5">
                    {EFFECTS.map((ef) => (
                      <button
                        key={ef.key}
                        type="button"
                        onClick={() => setEffectMode(ef.key)}
                        className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                          effectMode === ef.key
                            ? 'bg-sky-500 text-white shadow-sm'
                            : 'bg-white/5 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        {ef.icon}
                        <span>{ef.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* =================================================================
          FOREGROUND SCROLLING CONTENT (ALL FLOATING IN SNOWY CHRISTMAS WORLD!)
      ================================================================== */}
      <div className="relative z-10 pt-5">
        {/* === 2. HERO WITH 4 LIVE-SWITCHABLE CHRISTMAS ARCHITECTURES === */}
        <section
          className="flex min-h-dvh-safe flex-col items-center justify-between px-4 pb-10 pt-5 text-center"
          style={{ perspective: '1300px' }}
        >
          {/* Quick Scene & Display Switchers */}
          <div className="flex w-full max-w-5xl flex-col items-center gap-2 pt-2">
            <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/25 bg-black/45 p-1 text-[11px] font-semibold backdrop-blur-md">
              {(Object.keys(SCENES) as XmasScene[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setScene(k)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 transition ${
                    scene === k ? 'bg-red-600 text-white shadow-xs' : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  <Trees className="h-3 w-3" />
                  <span>{SCENES[k].short}</span>
                </button>
              ))}
            </div>

            <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-amber-300/35 bg-black/45 p-1 text-[10px] font-bold backdrop-blur-md">
              {DISPLAY_MODES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setDisplayMode(m.key)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 transition ${
                    displayMode === m.key
                      ? 'bg-amber-400 text-stone-950 shadow-xs'
                      : 'text-amber-100/85 hover:bg-white/10'
                  }`}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* MODE 1: XMAS DIORAMA 3D */}
          {displayMode === 'xmas-diorama' && (
            <div
              className="my-6 w-full max-w-lg transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${(tilt.x * 0.5).toFixed(2)}deg) rotateX(${(-tilt.y * 0.5).toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="relative overflow-hidden rounded-[2.6rem] border-2 border-amber-300/60 bg-[#3B080D]/55 px-6 py-8 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-amber-300">
                  MERRY CHRISTMAS WEDDING • {activeScene.label}
                </p>

                <div className="relative mx-auto mt-5 w-48 sm:w-56">
                  <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border-[4px] border-amber-200/85 shadow-2xl">
                    <img
                      src={data.media.coverImage}
                      alt="Ảnh cưới Giáng Sinh"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <img
                    src="/effects/tuyet-roi-frost.png"
                    alt=""
                    className="absolute -left-4 top-4 h-10 w-10 drop-shadow-lg"
                  />
                  <img
                    src="/effects/christmas/bell.png"
                    alt=""
                    className="absolute -bottom-3 -right-3 h-10 w-10 drop-shadow-lg"
                  />
                </div>

                <h1 className="mt-6 font-script-wedding text-5xl text-amber-200 drop-shadow-md sm:text-6xl">
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>

                {mainDate && (
                  <div className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-amber-300/50 bg-black/40 px-5 py-1.5 text-xs font-bold tracking-[0.26em] text-amber-200">
                    <span>{mainDate.day}</span>
                    <span>•</span>
                    <span>THÁNG {mainDate.month}</span>
                    <span>•</span>
                    <span>{mainDate.year}</span>
                  </div>
                )}

                {guestName && (
                  <div className="mt-5 rounded-2xl border border-amber-300/40 bg-red-950/60 px-5 py-3 backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-amber-200">
                      {data.content.greetingTitle || 'Trân trọng kính mời'}
                    </p>
                    <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">
                      {guestName}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODE 2: NORTH POLE LETTER BOOK */}
          {displayMode === 'north-pole-letter' && (
            <div className="my-6 w-full max-w-3xl rounded-[2rem] border-2 border-amber-300/70 bg-[#5C0D14]/85 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative grid overflow-hidden rounded-2xl bg-[#FFFBF2] text-stone-900 sm:grid-cols-2">
                <div className="p-5 sm:p-7">
                  <div className="overflow-hidden rounded-xl border-4 border-white shadow-md">
                    <img
                      src={data.media.coverImage}
                      alt="North Pole Letter"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-red-700">
                    NORTH POLE EXPRESS • DEC {mainDate?.year || '2026'}
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
                  <MonogramCrest
                    groomName={data.couple.groom.shortName}
                    brideName={data.couple.bride.shortName}
                    accent={accent}
                    secondary={activeScene.gold}
                  />
                  <h1 className="mt-4 font-script-wedding text-4xl text-[#991B1B]">
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  <OrnamentalFlourish color="#D97706" variant="floral" />
                  <p className="mt-2 font-lora-editorial text-xs italic leading-relaxed text-stone-600">
                    “{data.content.quote || data.content.invitationMessage}”
                  </p>
                  {guestName && (
                    <div className="mt-5 w-full rounded-xl border border-red-200 bg-red-50/70 px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-widest text-red-700">
                        Thư Giáng Sinh gửi tới
                      </p>
                      <p className="font-serif-luxury text-lg font-bold text-stone-900">
                        {guestName}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: XMAS VOGUE MAGAZINE */}
          {displayMode === 'xmas-vogue' && (
            <div className="my-6 w-full max-w-4xl border-[6px] border-amber-300 bg-black/45 p-6 text-left shadow-2xl backdrop-blur-md sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/30 pb-3 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
                <span>WINTER MAGIC ISSUE • NO. 25</span>
                <span>MERRY WEDDING CHRISTMAS</span>
                <span>{mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}</span>
              </div>
              <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="font-display-heritage text-5xl font-bold tracking-[0.14em] text-white sm:text-6xl">
                    NOËL LOVE
                  </p>
                  <h1 className="mt-2 font-script-wedding text-4xl text-amber-200 sm:text-5xl">
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  <p className="mt-4 max-w-md font-lora-editorial text-sm italic text-white/90">
                    “{data.content.quote || data.content.invitationMessage}”
                  </p>
                  {guestName && (
                    <div className="mt-5 inline-block border-l-4 border-amber-400 pl-4">
                      <p className="text-[10px] uppercase tracking-widest text-amber-200">
                        VIP HOLIDAY GUEST
                      </p>
                      <p className="font-serif-luxury text-2xl font-bold text-white">{guestName}</p>
                    </div>
                  )}
                </div>
                <div className="md:col-span-5">
                  <div className="overflow-hidden border-4 border-white/90 shadow-2xl">
                    <img
                      src={data.media.coverImage}
                      alt="Christmas Vogue"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODE 4: 3 KHUNG PHIM MÙA ĐÔNG */}
          {displayMode === 'winter-triptych' && (
            <div className="my-6 w-full max-w-4xl">
              <div className="grid grid-cols-3 gap-2.5 rounded-3xl border border-amber-300/40 bg-black/45 p-3 shadow-2xl backdrop-blur-md sm:gap-4 sm:p-4">
                {[secPhoto1, data.media.coverImage, secPhoto2].map((src, i) => (
                  <div
                    key={i}
                    className={`relative overflow-hidden rounded-2xl ${
                      i === 1 ? 'ring-2 ring-amber-300 shadow-2xl' : 'opacity-90'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`Noel ${i + 1}`}
                      className="aspect-[2/3] w-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-red-700/80 px-2.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">
                      {i === 0 ? 'SNOW' : i === 1 ? 'NOËL' : 'LOVE'}
                    </span>
                  </div>
                ))}
              </div>
              <h1 className="mt-5 font-script-wedding text-5xl text-amber-200 drop-shadow-lg sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-2 inline-block rounded-full border border-amber-300/50 bg-black/45 px-5 py-1.5 text-xs backdrop-blur-md">
                  Kính mời: <strong className="text-amber-200">{guestName}</strong>
                </p>
              )}
            </div>
          )}

          <p className="rounded-full border border-amber-300/30 bg-black/40 px-4 py-1.5 text-[11px] text-amber-100/95 backdrop-blur-md">
            ❄️ Chạm nền tuyết để nở pha lê • Cuộn xuống gặp Dây Tất Đỏ rút ảnh, Xe Tuần Lộc &amp; Hộp Quà Noel!
          </p>
        </section>

        {/* === 3. INTERACTIVE HANGING CHRISTMAS STOCKINGS === */}
        <section className="mx-auto max-w-3xl px-4 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {EFFECTS.map((ef) => (
              <button
                key={ef.key}
                type="button"
                onClick={() => setEffectMode(ef.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
                  effectMode === ef.key
                    ? 'border-amber-300 bg-amber-400 text-stone-950 shadow-md'
                    : 'border-white/25 bg-black/45 text-white/90 hover:bg-black/65'
                }`}
              >
                {ef.icon}
                <span>{ef.label}</span>
              </button>
            ))}
          </div>

          <InteractiveChristmasStockings images={gallery} accent={accent} />
        </section>

        {/* === 4. COUPLE SANCTUARY + HEART CALENDAR + COUNTDOWN === */}
        <section className="mx-auto max-w-3xl px-4 py-8 space-y-10">
          <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/35 bg-black/45 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-10">
            <img
              src="/effects/christmas/bell.png"
              alt=""
              className="pointer-events-none absolute right-5 top-5 h-10 w-10 opacity-90"
            />
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-amber-300">
              {activeScene.label} • LỜI MỜI ĐÊM GIÁNG SINH
            </p>
            <p className="mx-auto mt-3 max-w-xl font-lora-editorial text-base italic leading-relaxed text-white/95">
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-rose-100/80">
              {data.content.invitationMessage}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { role: 'Nhà Trai • Chú Rể', p: data.couple.groom },
                { role: 'Nhà Gái • Cô Dâu', p: data.couple.bride },
              ].map(({ role, p }) => (
                <motion.div
                  key={role}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="rounded-3xl border border-amber-300/25 bg-white/10 p-5 shadow-lg backdrop-blur-md"
                >
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-amber-200/85 shadow-md">
                    <img
                      src={p.avatarUrl || data.media.coverImage}
                      alt={p.fullName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-200">
                    {role}
                  </p>
                  <h2 className="mt-1 font-serif-luxury text-2xl font-bold text-white">
                    {p.fullName}
                  </h2>
                  {p.parentTitle && <p className="mt-1 text-xs text-white/75">{p.parentTitle}</p>}
                </motion.div>
              ))}
            </div>
          </div>

          {mainEvent && (
            <div className="mx-auto max-w-md">
              <WeddingMonthCalendar
                dateTime={mainEvent.dateTime}
                accentColor={activeScene.gold}
                surfaceClass="bg-black/48 border-amber-300/35 backdrop-blur-xl"
                textClass="text-white"
              />
            </div>
          )}

          {data.settings.showCountdown && mainEvent && (
            <div className="mx-auto max-w-md text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-200">
                Đếm ngược tới đêm tiệc Giáng Sinh
              </p>
              <CountdownTimer
                targetDate={mainEvent.dateTime}
                accentColor={activeScene.gold}
                variant="dark"
              />
            </div>
          )}
        </section>

        {/* === 5. INTERACTIVE REINDEER SLEIGH PHOTO REVEAL === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <ReindeerPhotoRevealStage images={gallery} accent={accent} />
        </section>

        {/* === 6. WEDDING SCHEDULE === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <div className="text-center">
            <h3 className="font-serif-luxury text-3xl font-bold text-amber-200 drop-shadow">
              Lịch Trình Hôn Lễ Mùa Đông
            </h3>
            <OrnamentalFlourish color={activeScene.gold} variant="diamond" />
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="relative overflow-hidden rounded-3xl border border-amber-300/35 bg-black/48 p-6 text-center shadow-2xl backdrop-blur-xl"
                >
                  <div
                    className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm"
                    style={{ backgroundColor: accent }}
                  >
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h4 className="mt-3 font-serif-luxury text-xl font-bold text-amber-200">
                    {ev.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-white">
                    {d.time} • {d.day}.{d.month}.{d.year}
                  </p>
                  {ev.lunarDate && (
                    <p className="mt-0.5 text-xs italic text-amber-200/80">({ev.lunarDate})</p>
                  )}
                  <p className="mt-3 text-sm font-bold text-white">{ev.venueName}</p>
                  <p className="mt-0.5 text-xs text-white/75">{ev.address}</p>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-md transition hover:bg-amber-300"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Chỉ đường Google Maps
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* === 7. INTERACTIVE 8-STYLE WEDDING ALBUM === */}
        {gallery.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 py-8">
            <div className="rounded-[2.4rem] border border-amber-300/30 bg-black/45 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="mb-6 text-center">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
                  <Snowflake className="h-3.5 w-3.5" />
                  WINTER GALLERY • 8 HIỆU ỨNG ALBUM
                </span>
                <h3 className="mt-1 font-serif-luxury text-3xl font-bold text-white">
                  Album Ảnh Cưới Giáng Sinh
                </h3>
              </div>
              <GalleryLightbox images={gallery} defaultMode="flipbook" accentColor={accent} />
            </div>
          </section>
        )}

        {/* === 8. INTERACTIVE CHRISTMAS GIFT BOX === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <ChristmasGiftTreeBox accent={accent} />
        </section>

        {/* === 9. VIETQR GIFT === */}
        {data.settings.showGiftQr && (
          <section className="mx-auto max-w-3xl px-4 py-8">
            <div className="rounded-[2.2rem] border border-amber-300/30 bg-black/45 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
              <GiftQrSection
                groomName={data.couple.groom.fullName}
                brideName={data.couple.bride.fullName}
                groomBank={data.couple.groom.bank}
                brideBank={data.couple.bride.bank}
                accentColor={accent}
              />
            </div>
          </section>
        )}

        {/* === 10. RSVP & WISHES === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <div className="overflow-hidden rounded-[2.2rem] border border-amber-300/30 bg-white/94 text-stone-900 shadow-2xl backdrop-blur-xl">
            <RsvpAndWishesSection
              slug={slug}
              initialGuestName={guestName}
              initialWishes={wishes}
              showRsvp={data.settings.showRsvp}
              showWishes={data.settings.showWishes}
              accentColor={accent}
              previewMode={previewMode}
            />
          </div>
        </section>

        {/* === 11. CHRISTMAS CREST FOOTER === */}
        <footer className="pb-20 pt-10 text-center text-xs text-white/85">
          <SantaSleighArt className="mx-auto mb-4 h-12 w-auto opacity-90" />
          <MonogramCrest
            groomName={data.couple.groom.shortName}
            brideName={data.couple.bride.shortName}
            accent="#ffffff"
            secondary={activeScene.gold}
          />
          <p className="mt-4 font-script-wedding text-4xl text-amber-200 drop-shadow">
            Merry Christmas &amp; Thank You!
          </p>
          <p className="mt-1 font-semibold uppercase tracking-widest text-white">
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </p>
          <p className="mt-3 inline-flex items-center gap-1 rounded-full border border-amber-300/45 bg-black/45 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur-md">
            <Heart className="h-3 w-3 fill-red-500 text-red-400" />
            LIMITED EDITION • GIÁNG SINH AN LÀNH 3D
          </p>
        </footer>
      </div>
    </div>
  );
}
