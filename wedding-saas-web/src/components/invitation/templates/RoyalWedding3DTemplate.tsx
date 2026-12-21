'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  Crown,
  Film,
  Flame,
  Flower2,
  Heart,
  Layers,
  LayoutGrid,
  MapPin,
  SlidersHorizontal,
  Sparkles,
  Star,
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
  DoveFlybyWeddingPhotoStage,
  FlyingWeddingDovesMessenger,
  InteractiveWeddingKeepsakes,
  RoyalWeddingWishBox,
  WeddingDovePairArt,
} from './RoyalWeddingMagicEvents';
import { TemplateProps } from './WaxSealRedTemplate';

type RoyalScene = 'crimson-ballroom' | 'ivory-cathedral' | 'blush-garden' | 'starlight-gala';
type RoyalEffect = 'petals-doves' | 'champagne-gold' | 'romantic-hearts' | 'candlelight-glow';
type RoyalDisplayMode = 'grand-arch-3d' | 'royal-book' | 'vogue-editorial' | 'cinema-triptych';

const SCENES: Record<
  RoyalScene,
  {
    label: string;
    short: string;
    backdrop: string;
    overlay: string;
    accent: string;
    gold: string;
  }
> = {
  'crimson-ballroom': {
    label: 'Lễ Đường Hoa Hồng & Ánh Nến',
    short: 'Hoa Hồng Đỏ',
    backdrop: '/effects/royal-wedding/bg-crimson-ballroom.jpg',
    overlay:
      'linear-gradient(180deg, rgba(46,9,14,0.56) 0%, rgba(36,8,12,0.46) 55%, rgba(20,5,8,0.84) 100%)',
    accent: '#9E1C25',
    gold: '#F5D076',
  },
  'ivory-cathedral': {
    label: 'Thánh Đường Hoa Lan Trắng',
    short: 'Thánh Đường',
    backdrop: '/effects/royal-wedding/bg-ivory-cathedral.jpg',
    overlay:
      'linear-gradient(180deg, rgba(38,28,20,0.48) 0%, rgba(32,24,18,0.42) 55%, rgba(18,13,10,0.8) 100%)',
    accent: '#B68132',
    gold: '#FDE68A',
  },
  'blush-garden': {
    label: 'Vườn Hoa Hồng Hoàng Hôn',
    short: 'Vườn Hoa Hồng',
    backdrop: '/effects/royal-wedding/bg-blush-garden.jpg',
    overlay:
      'linear-gradient(180deg, rgba(48,18,28,0.52) 0%, rgba(42,16,26,0.45) 55%, rgba(22,8,14,0.82) 100%)',
    accent: '#BE185D',
    gold: '#FBCFE8',
  },
  'starlight-gala': {
    label: 'Dạ Tiệc Pha Lê Đêm Sao',
    short: 'Dạ Tiệc 5 Sao',
    backdrop: '/effects/royal-wedding/bg-starlight-gala.jpg',
    overlay:
      'linear-gradient(180deg, rgba(10,16,34,0.58) 0%, rgba(12,20,40,0.5) 55%, rgba(6,10,22,0.86) 100%)',
    accent: '#C69236',
    gold: '#FDE047',
  },
};

const EFFECTS: Array<{ key: RoyalEffect; label: string; icon: React.ReactNode }> = [
  { key: 'petals-doves', label: 'Cánh Hoa Hồng & Bồ Câu 3D', icon: <Flower2 className="h-3.5 w-3.5" /> },
  { key: 'champagne-gold', label: 'Mưa Kim Tuyến Vàng Champagne', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { key: 'romantic-hearts', label: 'Hoa Đào & Trái Tim Rơi', icon: <Heart className="h-3.5 w-3.5" /> },
  { key: 'candlelight-glow', label: 'Ánh Nến Lung Linh Đêm Tiệc', icon: <Flame className="h-3.5 w-3.5" /> },
];

const DISPLAY_MODES: Array<{ key: RoyalDisplayMode; label: string; icon: React.ReactNode }> = [
  { key: 'grand-arch-3d', label: 'Cổng Hoa 3D', icon: <Layers className="h-3.5 w-3.5" /> },
  { key: 'royal-book', label: 'Thiệp Gấp Đôi', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { key: 'vogue-editorial', label: 'Tạp Chí 5 Sao', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { key: 'cinema-triptych', label: '3 Khung Lễ Đường', icon: <Film className="h-3.5 w-3.5" /> },
];

const FALLING_PETALS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 19 + 4) % 94}%`,
  delay: `${((i * 0.7) % 11).toFixed(2)}s`,
  duration: `${9.5 + (i % 5) * 1.8}s`,
  size: 16 + (i % 4) * 5,
  alt: i % 2 === 0,
}));

const GOLDEN_BOKEH = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 23 + 5) % 94}%`,
  top: `${(i * 17 + 9) % 86}%`,
  delay: `${(i * 0.35).toFixed(2)}s`,
  size: 5 + (i % 3) * 2,
}));

const CHANDELIER_BULBS = Array.from({ length: 16 }, (_, i) => ({
  color: i % 3 === 0 ? '#FDE68A' : i % 3 === 1 ? '#FFFFFF' : '#FBCFE8',
  delay: `${(i * 0.22).toFixed(1)}s`,
}));

interface TapBurst {
  id: number;
  x: number;
  y: number;
}

export function RoyalWedding3DTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [scene, setScene] = useState<RoyalScene>('crimson-ballroom');
  const [effectMode, setEffectMode] = useState<RoyalEffect>('petals-doves');
  const [displayMode, setDisplayMode] = useState<RoyalDisplayMode>('grand-arch-3d');
  const [studioOpen, setStudioOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bursts, setBursts] = useState<TapBurst[]>([]);

  const activeScene = SCENES[scene];
  const accent = data.settings.primaryColor || activeScene.accent;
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

  const resolveFallingParticleSrc = (alt: boolean) => {
    if (effectMode === 'champagne-gold') return alt ? '/effects/kim-tuyen.png' : '/effects/kim-tuyen-2.png';
    if (effectMode === 'romantic-hearts') return alt ? '/effects/trai-tim.png' : '/effects/hoa-dao.png';
    return alt ? '/effects/hoa-dao.png' : '/effects/kim-tuyen.png';
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      onClick={handleStageTap}
      className="relative min-h-dvh-safe overflow-x-clip text-white"
    >
      {/* =================================================================
          PERSISTENT TOP-TO-BOTTOM LIVING 3D ROYAL WEDDING HALL
      ================================================================== */}
      <div className={`pointer-events-none ${layerPosClass} z-0 overflow-hidden bg-[#1D0609]`}>
        {/* 1. Deep Real Wedding Venue Backdrop with 3D Parallax */}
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

        {/* 2. Top Shimmering Chandelier Crystal Lights Bar */}
        <div className="absolute inset-x-0 top-0 z-20 flex justify-around border-b border-amber-300/20 bg-black/25 px-2 py-1.5 backdrop-blur-2xs">
          {CHANDELIER_BULBS.map((b, i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full animate-pulse"
              style={{
                backgroundColor: b.color,
                animationDelay: b.delay,
                boxShadow: `0 0 10px 3px ${b.color}`,
              }}
            />
          ))}
        </div>

        {/* 3. Persistent Real Luxury Wedding Floral Pillars Framing Left & Right Viewport Edges */}
        <div
          className="absolute inset-x-0 bottom-0 flex items-end justify-between transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(tilt.x * 0.85).toFixed(1)}px, ${(tilt.y * 0.3).toFixed(1)}px, 0)`,
          }}
        >
          <img
            src="/effects/royal-wedding/floral-pillar.webp"
            alt=""
            className="forest-tree-sway -ml-10 h-56 w-auto opacity-85 drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:-ml-6 sm:h-80"
          />
          <img
            src="/effects/royal-wedding/floral-pillar.webp"
            alt=""
            className="forest-tree-sway-alt -mr-10 h-56 w-auto -scale-x-100 opacity-85 drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:-mr-6 sm:h-80"
          />
        </div>

        {/* 4. Ambient Pure White Wedding Dove Gliding Across the Hall */}
        {effectMode === 'petals-doves' && (
          <div className="bird-soar-reverse absolute left-0 top-[18%] opacity-80" style={{ animationDuration: '28s' }}>
            <WeddingDovePairArt className="h-20 w-auto sm:h-28" />
          </div>
        )}

        {/* 5. Layered Real Petals / Hearts / Gold Sparkles Falling Across Entire Viewport */}
        {effectMode !== 'candlelight-glow' &&
          FALLING_PETALS.slice(0, effectMode === 'champagne-gold' ? 18 : 13).map((p, i) => (
            <span
              key={`fp-${i}`}
              className={i % 2 === 0 ? 'ambient-fall-a absolute -top-10' : 'ambient-fall-b absolute -top-10'}
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: effectMode === 'champagne-gold' ? `${7 + (i % 4)}s` : p.duration,
                opacity: i % 3 === 0 ? 0.55 : 0.88,
              }}
            >
              <img
                src={resolveFallingParticleSrc(p.alt)}
                alt=""
                style={{ width: `${p.size}px`, height: `${p.size}px` }}
                className="object-contain drop-shadow-[0_0_8px_rgba(253,224,71,0.6)]"
              />
            </span>
          ))}

        {/* 6. Warm Champagne Candlelight Bokeh */}
        {GOLDEN_BOKEH.map((g, i) => (
          <span
            key={`gb-${i}`}
            className="firefly-float absolute rounded-full"
            style={{
              left: g.left,
              top: g.top,
              width: `${g.size}px`,
              height: `${g.size}px`,
              animationDelay: g.delay,
              backgroundColor: i % 3 === 0 ? '#FBCFE8' : '#FEF08A',
              boxShadow:
                effectMode === 'candlelight-glow'
                  ? '0 0 20px 7px rgba(251,191,36,0.92)'
                  : '0 0 12px 3px rgba(253,224,71,0.65)',
            }}
          />
        ))}
      </div>

      {/* TAP-ANYWHERE PETAL + CHAMPAGNE SPARKLE BURST */}
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {bursts.map((b) => (
            <motion.img
              key={b.id}
              src={b.id % 2 === 0 ? '/effects/hoa-dao.png' : '/effects/kim-tuyen.png'}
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
          INTERACTIVE FLYING WEDDING DOVES (CATCH FOR SURPRISE PHOTO!)
      ================================================================== */}
      {opened && (
        <FlyingWeddingDovesMessenger
          gallery={gallery}
          groomName={data.couple.groom.shortName}
          brideName={data.couple.bride.shortName}
          accent={accent}
          previewMode={previewMode}
        />
      )}

      {/* =================================================================
          1. SPLASH CURTAIN — ROYAL CRIMSON VELVET & SONG HỶ GATES
      ================================================================== */}
      <AnimatePresence>
        {!opened && (
          <div className="fixed inset-0 z-50 flex overflow-hidden bg-[#2C070B]">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-r-2 border-amber-300/60 bg-gradient-to-br from-[#65101A] via-[#400A10] to-[#1D0407]"
            >
              <img
                src="/effects/royal-wedding/floral-pillar.webp"
                alt=""
                className="forest-tree-sway pointer-events-none absolute -bottom-6 -left-8 h-64 w-auto opacity-85 sm:h-80"
              />
            </motion.div>

            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-l-2 border-amber-300/60 bg-gradient-to-bl from-[#65101A] via-[#400A10] to-[#1D0407]"
            >
              <img
                src="/effects/royal-wedding/floral-pillar.webp"
                alt=""
                className="forest-tree-sway-alt pointer-events-none absolute -bottom-6 -right-8 h-64 w-auto -scale-x-100 opacity-85 sm:h-80"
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
                LIMITED EDITION • LỄ ĐƯỜNG HOÀNG GIA 3D
              </span>

              <div className="mt-4">
                <WeddingDovePairArt className="mx-auto h-24 w-auto sm:h-28" />
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleOpen}
                className="mt-5 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-b from-[#9E1C25] to-[#5B0C13] shadow-[0_0_55px_rgba(251,191,36,0.5)] ring-4 ring-white/15"
              >
                <span className="font-display-heritage text-4xl font-bold leading-none text-amber-200">
                  囍
                </span>
                <span className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-100">
                  Mở Thiệp Hỷ
                </span>
              </motion.button>

              <h1 className="mt-6 font-script-wedding text-5xl text-amber-200 drop-shadow-lg sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>

              {guestName && (
                <p className="mt-3 rounded-full border border-amber-300/40 bg-black/45 px-5 py-1.5 text-xs text-rose-100 backdrop-blur-md">
                  Trân trọng kính mời: <strong className="text-amber-200">{guestName}</strong>
                </p>
              )}

              <p className="mt-3 animate-pulse text-xs text-amber-200/85">
                Bồ câu trắng mang tin hỷ • 5 Kỷ vật cưới mở ảnh • Lễ đường 3D thực cảnh!
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================
          FLOATING ROYAL WEDDING 3D STUDIO DOCK (4 SCENES × 4 DISPLAY × 4 EFFECTS)
      ================================================================== */}
      {!previewMode && opened && (
        <div className="fixed right-4 top-7 z-40 flex flex-col items-end">
          <button
            type="button"
            onClick={() => setStudioOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-[#5C0E16]/90 px-4 py-2 text-xs font-bold text-amber-200 shadow-2xl backdrop-blur-md transition hover:scale-105"
          >
            {studioOpen ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
            <span>Tùy Biến Lễ Đường 3D</span>
          </button>

          <AnimatePresence>
            {studioOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                className="mt-2 w-[310px] max-w-[92vw] space-y-4 rounded-3xl border border-amber-300/35 bg-[#26070B]/95 p-4 text-left text-white shadow-2xl backdrop-blur-xl"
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
                    2. Khung Cảnh Lễ Đường (4 cảnh)
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(Object.keys(SCENES) as RoyalScene[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setScene(k)}
                        className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold transition ${
                          scene === k
                            ? 'bg-[#9E1C25] text-white shadow-sm'
                            : 'bg-white/5 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        {SCENES[k].short}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-amber-200">
                    3. Hiệu Ứng Lễ Cưới (4 hiệu ứng)
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5">
                    {EFFECTS.map((ef) => (
                      <button
                        key={ef.key}
                        type="button"
                        onClick={() => setEffectMode(ef.key)}
                        className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                          effectMode === ef.key
                            ? 'bg-rose-600 text-white shadow-sm'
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
          FOREGROUND SCROLLING CONTENT (ALL FLOATING IN ROYAL WEDDING HALL!)
      ================================================================== */}
      <div className="relative z-10 pt-5">
        {/* === 2. HERO WITH 4 LIVE-SWITCHABLE WEDDING ARCHITECTURES === */}
        <section
          className="flex min-h-dvh-safe flex-col items-center justify-between px-4 pb-10 pt-5 text-center"
          style={{ perspective: '1300px' }}
        >
          {/* Quick Scene & Display Switchers */}
          <div className="flex w-full max-w-5xl flex-col items-center gap-2 pt-2">
            <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/25 bg-black/45 p-1 text-[11px] font-semibold backdrop-blur-md">
              {(Object.keys(SCENES) as RoyalScene[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setScene(k)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 transition ${
                    scene === k ? 'bg-[#9E1C25] text-white shadow-xs' : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  <Crown className="h-3 w-3" />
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

          {/* MODE 1: GRAND FLORAL ARCH 3D */}
          {displayMode === 'grand-arch-3d' && (
            <div
              className="my-6 w-full max-w-lg transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${(tilt.x * 0.5).toFixed(2)}deg) rotateX(${(-tilt.y * 0.5).toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="relative overflow-hidden rounded-[2.6rem] border-2 border-amber-300/60 bg-[#3B080F]/55 px-6 py-8 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-amber-300">
                  SAVE THE DATE • {activeScene.label}
                </p>

                <div className="relative mx-auto mt-5 w-48 sm:w-56">
                  <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border-[4px] border-amber-200/85 shadow-2xl">
                    <img
                      src={data.media.coverImage}
                      alt="Ảnh cưới hoàng gia"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <img
                    src="/effects/hoa-dao.png"
                    alt=""
                    className="absolute -left-4 top-4 h-10 w-10 drop-shadow-lg"
                  />
                  <span className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-200 bg-[#8B151F] font-display-heritage text-lg font-bold text-amber-200 shadow-lg">
                    囍
                  </span>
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
                  <div className="mt-5 rounded-2xl border border-amber-300/40 bg-rose-950/60 px-5 py-3 backdrop-blur-sm">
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

          {/* MODE 2: ROYAL DOUBLE-FOLD WEDDING BOOK */}
          {displayMode === 'royal-book' && (
            <div className="my-6 w-full max-w-3xl rounded-[2rem] border-2 border-amber-300/70 bg-[#5C0E16]/85 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative grid overflow-hidden rounded-2xl bg-[#FFFBF2] text-stone-900 sm:grid-cols-2">
                <div className="p-5 sm:p-7">
                  <div className="overflow-hidden rounded-xl border-4 border-white shadow-md">
                    <img
                      src={data.media.coverImage}
                      alt="Royal Wedding Book"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#8B1E24]">
                    ROYAL WEDDING INVITATION • {mainDate?.year || '2026'}
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#8B1E24] font-display-heritage text-2xl font-bold text-[#8B1E24]">
                    囍
                  </span>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B1E24]">
                    {data.content.greetingTitle || 'TRÂN TRỌNG KÍNH MỜI'}
                  </p>
                  <h1 className="mt-2 font-script-wedding text-4xl text-stone-900 sm:text-5xl">
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  {mainDate && (
                    <p className="mt-2 text-xs font-semibold text-stone-600">{mainDate.full}</p>
                  )}
                  <p className="mt-4 text-xs leading-relaxed text-stone-600">
                    {data.content.invitationMessage}
                  </p>
                  {guestName && (
                    <div className="mt-5 w-full rounded-xl border border-amber-300 bg-amber-50/70 px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-widest text-amber-800">Kính mời quý khách</p>
                      <p className="font-serif-luxury text-lg font-bold text-[#8B1E24]">{guestName}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: VOGUE 5-STAR EDITORIAL */}
          {displayMode === 'vogue-editorial' && (
            <div className="my-6 w-full max-w-2xl overflow-hidden rounded-[2.2rem] border-2 border-amber-300/70 bg-black/55 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[4/5] w-full sm:aspect-[16/11]">
                <img
                  src={data.media.coverImage}
                  alt="Vogue Wedding Editorial"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/50" />
                <div className="absolute inset-x-0 top-5 px-6 text-center">
                  <p className="font-serif-luxury text-3xl font-bold tracking-[0.35em] text-amber-200 sm:text-4xl">
                    THE WEDDING
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.35em] text-white/80">
                    ROYAL EDITION • {mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}
                  </p>
                </div>
                <div className="absolute inset-x-0 bottom-6 px-6 text-center">
                  <h1 className="font-script-wedding text-5xl text-white drop-shadow-lg sm:text-6xl">
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  {guestName && (
                    <p className="mt-2 text-xs text-amber-200">
                      Trân trọng kính mời: <strong>{guestName}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODE 4: 3 CINEMA WEDDING FRAMES */}
          {displayMode === 'cinema-triptych' && (
            <div className="my-6 w-full max-w-4xl rounded-[2.4rem] border border-amber-300/45 bg-black/50 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-amber-300">
                ROYAL CINEMA TRIPTYCH • {activeScene.label}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4">
                {[secPhoto1, data.media.coverImage, secPhoto2].map((photo, idx) => (
                  <div
                    key={idx}
                    className={`overflow-hidden rounded-2xl border-2 border-amber-200/75 shadow-xl ${
                      idx === 1 ? '-translate-y-2 scale-[1.03]' : 'opacity-95'
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Khung lễ đường ${idx + 1}`}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <h1 className="mt-5 font-script-wedding text-5xl text-amber-200 sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {mainDate && (
                <p className="mt-1 text-xs font-bold tracking-[0.26em] text-white/85">
                  {mainDate.day} • {mainDate.month} • {mainDate.year}
                </p>
              )}
            </div>
          )}

          <p className="text-[11px] font-medium tracking-widest text-amber-200/80">
            ↓ Cuộn xuống khám phá Lễ Đường 3D &amp; tương tác cùng đôi chim bồ câu trắng ↓
          </p>
        </section>

        {/* === 3. COUPLE & TWO FAMILIES (SONG THÂN) === */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <div className="rounded-[2.4rem] border border-amber-300/35 bg-black/45 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.32em] text-amber-300">
              <Heart className="h-3.5 w-3.5 fill-amber-300" />
              TRĂM NĂM TÌNH VIÊN MÃN
            </span>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold text-white sm:text-4xl">
              {data.content.greetingTitle || 'Trân Trọng Kính Mời'}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-rose-100/90">
              {data.content.invitationMessage}
            </p>

            <div className="my-5 flex justify-center">
              <OrnamentalFlourish color={activeScene.gold} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {(
                [
                  { side: 'groom' as const, role: 'NHÀ TRAI • CHÚ RỂ', person: data.couple.groom },
                  { side: 'bride' as const, role: 'NHÀ GÁI • CÔ DÂU', person: data.couple.bride },
                ] as const
              ).map(({ side, role, person }) => (
                <div
                  key={side}
                  className="rounded-3xl border border-amber-200/30 bg-white/8 p-5 backdrop-blur-sm"
                >
                  {person.avatarUrl && (
                    <img
                      src={person.avatarUrl}
                      alt={person.fullName}
                      className="mx-auto h-28 w-28 rounded-full border-[3px] border-amber-200/80 object-cover shadow-xl"
                    />
                  )}
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300">
                    {role}
                  </p>
                  <h3 className="mt-1 font-serif-luxury text-2xl font-bold text-white">
                    {person.fullName}
                  </h3>
                  {person.parentTitle && (
                    <p className="mt-2 text-xs leading-relaxed text-rose-100/80">
                      {person.parentTitle}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {data.content.quote && (
              <p className="mx-auto mt-6 max-w-xl font-script-wedding text-2xl text-amber-200 sm:text-3xl">
                “{data.content.quote}”
              </p>
            )}
          </div>
        </section>

        {/* === 4. INTERACTIVE 5 WEDDING KEEPSAKES === */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <InteractiveWeddingKeepsakes images={gallery} accent={accent} />
        </section>

        {/* === 5. INTERACTIVE DOVE FLYBY 3D PHOTO REVEAL === */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <DoveFlybyWeddingPhotoStage images={gallery} accent={accent} />
        </section>

        {/* === 6. COUNTDOWN & HEART CALENDAR === */}
        {mainEvent && (
          <section className="mx-auto max-w-4xl px-4 py-8">
            <div className="grid gap-6 rounded-[2.4rem] border border-amber-300/35 bg-black/45 p-6 shadow-2xl backdrop-blur-xl md:grid-cols-2 sm:p-8">
              <div className="flex flex-col items-center justify-center text-center">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-300">
                  <Calendar className="h-3.5 w-3.5" />
                  ĐẾM NGƯỢC NGÀY TRỌNG ĐẠI
                </span>
                <h3 className="mt-2 font-serif-luxury text-2xl font-bold text-white">
                  Hẹn Gặp Bạn Tại Lễ Đường
                </h3>
                {data.settings.showCountdown && (
                  <div className="mt-5 w-full">
                    <CountdownTimer targetDate={mainEvent.dateTime} accentColor={activeScene.gold} />
                  </div>
                )}
              </div>

              <div className="rounded-3xl bg-white/95 p-4 text-stone-900 shadow-lg">
                <WeddingMonthCalendar dateTime={mainEvent.dateTime} accentColor={accent} />
              </div>
            </div>
          </section>
        )}

        {/* === 7. WEDDING EVENTS SCHEDULE === */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <div className="mb-5 text-center">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
              <Star className="h-3.5 w-3.5" />
              CHƯƠNG TRÌNH HÔN LỄ
            </span>
            <h3 className="mt-1 font-serif-luxury text-3xl font-bold text-white">
              Thời Gian &amp; Địa Điểm Tổ Chức
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {data.events.map((ev) => {
              const dt = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between rounded-[2rem] border border-amber-300/40 bg-black/50 p-6 text-center shadow-2xl backdrop-blur-xl"
                >
                  <div>
                    <span className="inline-block rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200">
                      {dt.time} • {dt.weekday}
                    </span>
                    <h4 className="mt-3 font-serif-luxury text-2xl font-bold text-white">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-bold text-amber-200">
                      Ngày {dt.day} tháng {dt.month} năm {dt.year}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-0.5 text-xs italic text-rose-100/80">({ev.lunarDate})</p>
                    )}
                    <div className="mt-4 border-t border-white/15 pt-4 text-xs text-rose-50/90">
                      <p className="font-bold text-white">{ev.venueName}</p>
                      <p className="mt-1 leading-relaxed text-rose-100/80">{ev.address}</p>
                    </div>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:scale-105"
                      style={{ backgroundColor: accent }}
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

        {/* === 8. LOVE STORY TIMELINE === */}
        {data.content.loveStory.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 py-8">
            <div className="rounded-[2.4rem] border border-amber-300/35 bg-black/45 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="mb-6 text-center">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
                  <Heart className="h-3.5 w-3.5 fill-amber-300" />
                  CHUYỆN TÌNH YÊU
                </span>
                <h3 className="mt-1 font-serif-luxury text-3xl font-bold text-white">
                  Hành Trình Về Chung Một Nhà
                </h3>
              </div>
              <div className="space-y-5">
                {data.content.loveStory.map((story, idx) => (
                  <div
                    key={idx}
                    className="grid items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-4 sm:grid-cols-12"
                  >
                    <div className="overflow-hidden rounded-xl border border-amber-200/50 sm:col-span-4">
                      <img
                        src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                        alt={story.title}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="text-left sm:col-span-8">
                      <span className="rounded-full bg-amber-400 px-3 py-0.5 font-mono text-[10px] font-black text-stone-950">
                        {story.year}
                      </span>
                      <h4 className="mt-2 font-serif-luxury text-xl font-bold text-amber-200">
                        {story.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-rose-100/85">
                        {story.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* === 9. INTERACTIVE 8-STYLE WEDDING ALBUM === */}
        {gallery.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 py-8">
            <div className="rounded-[2.4rem] border border-amber-300/30 bg-black/45 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="mb-6 text-center">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
                  <Crown className="h-3.5 w-3.5" />
                  ROYAL GALLERY • 8 HIỆU ỨNG ALBUM
                </span>
                <h3 className="mt-1 font-serif-luxury text-3xl font-bold text-white">
                  Album Ảnh Cưới Hoàng Gia
                </h3>
              </div>
              <GalleryLightbox images={gallery} defaultMode="coverflow" accentColor={accent} />
            </div>
          </section>
        )}

        {/* === 10. INTERACTIVE ROYAL SONG HỶ WISH BOX === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <RoyalWeddingWishBox accent={accent} />
        </section>

        {/* === 11. VIETQR GIFT === */}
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

        {/* === 12. RSVP & WISHES === */}
        <section className="mx-auto max-w-3xl px-4 py-8">
          <div className="overflow-hidden rounded-[2.2rem] border border-amber-300/30 bg-white/95 text-stone-900 shadow-2xl backdrop-blur-xl">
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

        {/* === 13. ROYAL CREST FOOTER === */}
        <footer className="pb-20 pt-10 text-center text-xs text-white/85">
          <WeddingDovePairArt className="mx-auto mb-4 h-20 w-auto opacity-95" />
          <MonogramCrest
            groomName={data.couple.groom.shortName}
            brideName={data.couple.bride.shortName}
            accent="#ffffff"
            secondary={activeScene.gold}
          />
          <p className="mt-4 font-script-wedding text-4xl text-amber-200 drop-shadow">
            Trăm Năm Hạnh Phúc!
          </p>
          <p className="mt-1 font-semibold uppercase tracking-widest text-white">
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </p>
          <p className="mt-3 inline-flex items-center gap-1 rounded-full border border-amber-300/45 bg-black/45 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur-md">
            <Crown className="h-3 w-3 text-amber-300" />
            LIMITED EDITION • LỄ ĐƯỜNG HOÀNG GIA 3D
          </p>
        </footer>
      </div>
    </div>
  );
}
