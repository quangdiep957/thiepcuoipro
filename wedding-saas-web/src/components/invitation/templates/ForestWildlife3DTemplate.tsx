'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  CloudRain,
  CloudSnow,
  Columns2,
  Compass,
  Crown,
  Film,
  Heart,
  Layers,
  LayoutGrid,
  MapPin,
  Moon,
  Mountain,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Sunset,
  Trees,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { MonogramCrest, OrnamentalFlourish, WaveSectionDivider } from '../TemplateOrnaments';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

type NatureScene = 'pine-dawn' | 'jade-waterfall' | 'stag-forest' | 'sunset-valley' | 'starry-peak';
type NatureEffectMode = 'wildlife-3d' | 'fireflies' | 'sunbeams' | 'forest-rain' | 'alpine-snow';
type DisplayLayoutMode = 'diorama-3d' | 'natgeo-editorial' | 'woodland-book' | 'split-panorama' | 'triptych-cinema';

const SCENES: Record<
  NatureScene,
  {
    label: string;
    short: string;
    backdrop: string;
    treeImg: string;
    overlay: string;
    pageBg: string;
    cardBg: string;
    accent: string;
    gold: string;
    isDark: boolean;
  }
> = {
  'pine-dawn': {
    label: 'Rừng Thông Sương Sớm',
    short: 'Rừng Thông',
    backdrop: '/effects/forest/mountain-backdrop.jpg',
    treeImg: '/effects/forest/real/real-forest-tree-emerald.webp',
    overlay: 'linear-gradient(180deg, rgba(6,28,21,0.58) 0%, rgba(12,48,36,0.28) 50%, rgba(7,26,20,0.92) 100%)',
    pageBg: '#EEF5F0',
    cardBg: '#FFFFFF',
    accent: '#155E47',
    gold: '#E5C16A',
    isDark: false,
  },
  'jade-waterfall': {
    label: 'Thác Nước Ngọc Bích',
    short: 'Thác Nước',
    backdrop: '/effects/forest/real/bg-waterfall-jade.jpg',
    treeImg: '/effects/forest/real/real-forest-tree.webp',
    overlay: 'linear-gradient(180deg, rgba(6,36,38,0.52) 0%, rgba(11,64,66,0.24) 50%, rgba(6,28,32,0.9) 100%)',
    pageBg: '#ECF6F6',
    cardBg: '#FFFFFF',
    accent: '#0F666E',
    gold: '#DFC581',
    isDark: false,
  },
  'stag-forest': {
    label: 'Rừng Hươu Nắng Chiều',
    short: 'Rừng Hươu',
    backdrop: '/effects/forest/real/bg-stag-forest.jpg',
    treeImg: '/effects/forest/real/real-forest-tree-autumn.webp',
    overlay: 'linear-gradient(180deg, rgba(42,24,10,0.56) 0%, rgba(78,44,16,0.24) 48%, rgba(28,16,8,0.92) 100%)',
    pageBg: '#F9F3EB',
    cardBg: '#FFFDF9',
    accent: '#92461B',
    gold: '#F2C56D',
    isDark: false,
  },
  'sunset-valley': {
    label: 'Thung Lũng Hoàng Hôn',
    short: 'Thung Lũng',
    backdrop: '/effects/forest/real/bg-sunset-valley.jpg',
    treeImg: '/effects/forest/real/real-forest-tree-emerald.webp',
    overlay: 'linear-gradient(180deg, rgba(36,24,38,0.56) 0%, rgba(88,52,32,0.25) 50%, rgba(18,22,26,0.92) 100%)',
    pageBg: '#F4F2F0',
    cardBg: '#FFFFFF',
    accent: '#8B4A2B',
    gold: '#F0C97D',
    isDark: false,
  },
  'starry-peak': {
    label: 'Đỉnh Núi Đêm Sao',
    short: 'Đêm Sao',
    backdrop: '/effects/forest/real/bg-starry-peak.jpg',
    treeImg: '/effects/forest/real/real-forest-tree-emerald.webp',
    overlay: 'linear-gradient(180deg, rgba(5,12,24,0.68) 0%, rgba(10,24,42,0.36) 50%, rgba(4,10,20,0.95) 100%)',
    pageBg: '#08131E',
    cardBg: '#0F1F2E',
    accent: '#38B2AC',
    gold: '#FDE047',
    isDark: true,
  },
};

const EFFECTS: Array<{ key: NatureEffectMode; label: string; icon: React.ReactNode }> = [
  { key: 'wildlife-3d', label: 'Chim & Bướm Thật 3D', icon: <Wind className="h-3.5 w-3.5" /> },
  { key: 'fireflies', label: 'Đom Đóm Rừng Đêm', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { key: 'sunbeams', label: 'Nắng Xuyên Tán & Bướm', icon: <Sun className="h-3.5 w-3.5" /> },
  { key: 'forest-rain', label: 'Mưa Rừng & Sương Mù', icon: <CloudRain className="h-3.5 w-3.5" /> },
  { key: 'alpine-snow', label: 'Tuyết Rừng Thông', icon: <CloudSnow className="h-3.5 w-3.5" /> },
];

const DISPLAY_MODES: Array<{ key: DisplayLayoutMode; label: string; icon: React.ReactNode }> = [
  { key: 'diorama-3d', label: 'Rạp 3D Toàn Cảnh', icon: <Layers className="h-3.5 w-3.5" /> },
  { key: 'natgeo-editorial', label: 'Tạp Chí Thiên Nhiên', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { key: 'woodland-book', label: 'Sách Mở Đôi 3D', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { key: 'split-panorama', label: 'Cửa Sổ Chia Đôi 50/50', icon: <Columns2 className="h-3.5 w-3.5" /> },
  { key: 'triptych-cinema', label: '3 Khung Sơn Thủy', icon: <Film className="h-3.5 w-3.5" /> },
];

const FIREFLIES = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 19 + 5) % 94}%`,
  top: `${(i * 23 + 12) % 82}%`,
  delay: `${(i * 0.43).toFixed(2)}s`,
  size: 4 + (i % 4) * 1.5,
}));

const RAIN_DROPS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 13 + 2) % 98}%`,
  delay: `${((i * 0.17) % 1.3).toFixed(2)}s`,
  height: 36 + (i % 4) * 14,
}));

const SNOW_ORBS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 17 + 3) % 96}%`,
  delay: `${((i * 0.55) % 8.5).toFixed(2)}s`,
  duration: `${7 + (i % 5) * 1.6}s`,
  size: 4 + (i % 4) * 2.5,
}));

export function ForestWildlife3DTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [scene, setScene] = useState<NatureScene>('pine-dawn');
  const [effectMode, setEffectMode] = useState<NatureEffectMode>('wildlife-3d');
  const [displayMode, setDisplayMode] = useState<DisplayLayoutMode>('diorama-3d');
  const [studioOpen, setStudioOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeScene = SCENES[scene];
  const accent = activeScene.accent;
  const isDark = activeScene.isDark;
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;
  const gallery = data.media.gallery || [];
  const secPhoto1 = gallery[0] || data.media.coverImage;
  const secPhoto2 = gallery[1] || data.media.coverImage;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (previewMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 12 });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });

  // Reusable Real Photographic Living Wildlife & Weather Layer
  const renderLivingNatureOverlay = () => (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {/* Drifting Real Atmospheric Mountain Mist */}
      <div
        className="forest-mist-drift absolute bottom-16 -left-[12%] h-40 w-[124%] rounded-full blur-3xl"
        style={{ backgroundColor: isDark ? 'rgba(148, 210, 224, 0.16)' : 'rgba(255, 255, 255, 0.28)' }}
      />

      {/* REAL PHOTOGRAPHIC FLYING BIRDS & 3D-FLAPPING BUTTERFLIES (wildlife-3d & sunbeams) */}
      {(effectMode === 'wildlife-3d' || effectMode === 'sunbeams') && (
        <>
          {/* Real Flying Alpine Swift */}
          <div className="bird-soar-across absolute left-0 top-10">
            <img
              src="/effects/forest/real/flying-alpine-swift.webp"
              alt=""
              className="h-14 w-auto drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)] sm:h-20"
            />
          </div>

          {/* Real Flying Swallow */}
          <div className="bird-soar-reverse absolute left-0 top-24" style={{ animationDelay: '5s' }}>
            <img
              src="/effects/forest/real/flying-swallow.webp"
              alt=""
              className="h-12 w-auto drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)] sm:h-16"
            />
          </div>

          {/* Real Flying White Barn Owl */}
          <div className="bird-soar-across absolute left-0 top-36" style={{ animationDelay: '11s', animationDuration: '28s' }}>
            <img
              src="/effects/forest/real/flying-white-bird.webp"
              alt=""
              className="h-14 w-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] sm:h-20"
            />
          </div>

          {/* Real Blue Morpho Butterfly with True 3D Wing Flap */}
          <div className="butterfly-roam-a absolute left-0 top-12">
            <img
              src="/effects/forest/real/morpho-butterfly.webp"
              alt=""
              className="butterfly-wing-3d h-11 w-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] sm:h-14"
            />
          </div>

          {/* Real Monarch / Painted Lady Butterfly with True 3D Wing Flap */}
          <div className="butterfly-roam-b absolute left-0 top-20" style={{ animationDelay: '4s' }}>
            <img
              src="/effects/forest/real/monarch-butterfly.webp"
              alt=""
              className="butterfly-wing-3d h-10 w-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] sm:h-13"
            />
          </div>

          {/* Real Golden Butterfly with True 3D Wing Flap */}
          <div className="butterfly-roam-a absolute left-0 top-44" style={{ animationDelay: '9s', animationDuration: '24s' }}>
            <img
              src="/effects/forest/real/golden-butterfly.webp"
              alt=""
              className="butterfly-wing-3d h-9 w-auto drop-shadow-[0_5px_10px_rgba(0,0,0,0.4)] sm:h-11"
            />
          </div>
        </>
      )}

      {/* DIAGONAL VOLUMETRIC SUNBEAMS (sunbeams + pine-dawn + stag-forest) */}
      {(effectMode === 'sunbeams' || scene === 'pine-dawn' || scene === 'stag-forest') && (
        <>
          <div
            className="sunbeam-shimmer absolute -top-24 right-[18%] h-[130%] w-44 rotate-[24deg]"
            style={{
              background:
                'linear-gradient(180deg, rgba(254,243,199,0.36) 0%, rgba(254,243,199,0.06) 62%, transparent 100%)',
            }}
          />
          <div
            className="sunbeam-shimmer absolute -top-20 right-[4%] h-[120%] w-28 rotate-[20deg]"
            style={{
              animationDelay: '2.2s',
              background:
                'linear-gradient(180deg, rgba(254,243,199,0.28) 0%, rgba(254,243,199,0.04) 58%, transparent 100%)',
            }}
          />
        </>
      )}

      {/* GLOWING GOLDEN FOREST FIREFLIES / SUNLIT POLLEN */}
      {(effectMode === 'fireflies' || effectMode === 'sunbeams' || scene === 'starry-peak') &&
        FIREFLIES.map((f, i) => (
          <span
            key={`ff-${i}`}
            className="firefly-float absolute rounded-full"
            style={{
              left: f.left,
              top: f.top,
              width: `${f.size}px`,
              height: `${f.size}px`,
              animationDelay: f.delay,
              backgroundColor: '#FEF08A',
              boxShadow:
                effectMode === 'fireflies' || scene === 'starry-peak'
                  ? '0 0 18px 6px rgba(253,224,71,0.92)'
                  : '0 0 10px 3px rgba(253,224,71,0.6)',
            }}
          />
        ))}

      {/* FOREST RAIN STREAKS */}
      {effectMode === 'forest-rain' &&
        RAIN_DROPS.map((r, i) => (
          <span
            key={`rain-${i}`}
            className="forest-rain-streak absolute -top-16 w-[1.5px] rounded-full bg-gradient-to-b from-transparent via-sky-100/75 to-white/90"
            style={{
              left: r.left,
              height: `${r.height}px`,
              animationDelay: r.delay,
            }}
          />
        ))}

      {/* ALPINE REALISTIC SNOWFALL + GLIDING WHITE OWL */}
      {effectMode === 'alpine-snow' && (
        <>
          <div className="bird-soar-across absolute left-0 top-14" style={{ animationDuration: '24s' }}>
            <img
              src="/effects/forest/real/flying-white-bird.webp"
              alt=""
              className="h-16 w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] sm:h-20"
            />
          </div>
          {SNOW_ORBS.map((s, i) => (
            <span
              key={`snow-${i}`}
              className="forest-snow-orb absolute -top-8 rounded-full bg-white"
              style={{
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
                animationDuration: s.duration,
                boxShadow: '0 0 8px 2px rgba(255,255,255,0.75)',
                filter: s.size < 6 ? 'blur(1px)' : 'none',
              }}
            />
          ))}
        </>
      )}
    </div>
  );

  return (
    <div
      className="relative min-h-dvh-safe overflow-x-clip transition-colors duration-700"
      style={{
        backgroundColor: activeScene.pageBg,
        color: isDark ? '#ECFDF5' : '#142921',
      }}
    >
      {/* =================================================================
          1. SPLASH CURTAIN — REAL PHOTOGRAPHIC FOREST GATES & REAL MORPHO
      ================================================================== */}
      <AnimatePresence>
        {!opened && (
          <div className="fixed inset-0 z-50 flex overflow-hidden bg-[#061A13]">
            {/* Left Real Forest Canopy Curtain */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-r border-amber-300/35"
            >
              <img
                src={activeScene.backdrop}
                alt=""
                className="h-full w-[200%] max-w-none object-cover brightness-50"
              />
              <img
                src="/effects/forest/real/real-forest-tree-emerald.webp"
                alt=""
                className="forest-tree-sway pointer-events-none absolute -bottom-8 -left-16 h-[70vh] w-auto opacity-85 drop-shadow-2xl"
              />
            </motion.div>

            {/* Right Real Forest Canopy Curtain */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-l border-amber-300/35"
            >
              <img
                src={activeScene.backdrop}
                alt=""
                className="-ml-[100%] h-full w-[200%] max-w-none object-cover brightness-50"
              />
              <img
                src="/effects/forest/real/real-forest-tree.webp"
                alt=""
                className="forest-tree-sway-alt pointer-events-none absolute -bottom-8 -right-16 h-[70vh] w-auto opacity-85 drop-shadow-2xl"
              />
            </motion.div>

            {/* Center Real Butterfly + Glowing Crest Button */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-black/45 px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.32em] text-amber-200 backdrop-blur-md">
                <Crown className="h-3.5 w-3.5" />
                LIMITED EDITION • SƠN LÂM 3D THỰC CẢNH
              </span>

              <div className="relative mt-6">
                <img
                  src="/effects/forest/real/morpho-butterfly.webp"
                  alt=""
                  className="butterfly-wing-3d pointer-events-none absolute -right-8 -top-5 h-12 w-auto drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleOpen}
                  className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-amber-300/80 bg-black/55 shadow-[0_0_55px_rgba(245,208,118,0.4)] backdrop-blur-md ring-4 ring-white/15"
                >
                  <Trees className="h-9 w-9 text-amber-200" />
                  <span className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-100">
                    Vén Màn Rừng
                  </span>
                </motion.button>
              </div>

              <h1 className="mt-6 font-script-wedding text-5xl text-white drop-shadow-lg sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>

              {guestName && (
                <p className="mt-3 rounded-full border border-white/25 bg-black/40 px-5 py-1.5 text-xs text-emerald-100 backdrop-blur-md">
                  Trân trọng đón tiếp: <strong className="text-amber-200">{guestName}</strong>
                </p>
              )}

              <p className="mt-3 animate-pulse text-xs text-emerald-200/85">
                5 Khung Cảnh Thật • 5 Hiệu Ứng Thiên Nhiên • 5 Dạng Hiển Thị Toàn Trang
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================
          INTERACTIVE 3D STUDIO DOCK (CHANGE SCENE / EFFECT / PAGE LAYOUT LIVE!)
      ================================================================== */}
      {!previewMode && opened && (
        <div className="fixed right-4 top-4 z-40 flex flex-col items-end">
          <button
            type="button"
            onClick={() => setStudioOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-stone-950/85 px-4 py-2 text-xs font-bold text-amber-200 shadow-2xl backdrop-blur-md transition hover:scale-105"
          >
            {studioOpen ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
            <span>
              Tùy Biến 3D ({DISPLAY_MODES.length}×{Object.keys(SCENES).length}×{EFFECTS.length})
            </span>
          </button>

          <AnimatePresence>
            {studioOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                className="mt-2 w-[310px] max-w-[92vw] space-y-4 rounded-3xl border border-white/20 bg-stone-950/92 p-4 text-left text-white shadow-2xl backdrop-blur-xl"
              >
                {/* 1. Display Layout Switcher (5 Modes) */}
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-amber-300">
                    1. Dạng Hiển Thị Trang (5 kiểu)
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

                {/* 2. Real Landscape Scene Switcher (5 Scenes) */}
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-emerald-300">
                    2. Khung Cảnh Thiên Nhiên Thật (5 cảnh)
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(Object.keys(SCENES) as NatureScene[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setScene(k)}
                        className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold transition ${
                          scene === k
                            ? 'bg-emerald-500 text-white shadow-sm'
                            : 'bg-white/5 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        {SCENES[k].short}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Real Wildlife & Weather Effects (5 Effects) */}
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-sky-300">
                    3. Hiệu Ứng Hoạt Động 3D (5 hiệu ứng)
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
          2. 5 COMPLETELY DIFFERENT REAL-NATURE 3D HERO ARCHITECTURES
      ================================================================== */}
      <section
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative flex min-h-dvh-safe flex-col items-center justify-between overflow-hidden px-4 pb-24 pt-6 text-center text-white"
        style={{ perspective: '1300px' }}
      >
        {/* DEEP REAL PHOTOGRAPHIC LANDSCAPE BACKDROP (3D PARALLAX) */}
        <div
          className="pointer-events-none absolute -inset-6 transition-transform duration-300 ease-out"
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

        {/* LIVING REAL PHOTOGRAPHIC WILDLIFE & WEATHER LAYER */}
        {renderLivingNatureOverlay()}

        {/* QUICK TOP SCENE & DISPLAY BAR (INSTANT 1-TAP EXPERIENCE!) */}
        <div className="relative z-30 flex w-full max-w-5xl flex-col items-center gap-2 pt-1">
          <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/25 bg-black/45 p-1 text-[11px] font-semibold backdrop-blur-md">
            {(Object.keys(SCENES) as NatureScene[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setScene(k)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 transition ${
                  scene === k ? 'bg-emerald-500 text-white shadow-xs' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {k === 'pine-dawn' && <Trees className="h-3 w-3" />}
                {k === 'jade-waterfall' && <Waves className="h-3 w-3" />}
                {k === 'stag-forest' && <Mountain className="h-3 w-3" />}
                {k === 'sunset-valley' && <Sunset className="h-3 w-3" />}
                {k === 'starry-peak' && <Moon className="h-3 w-3" />}
                <span>{SCENES[k].short}</span>
              </button>
            ))}
          </div>

          <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-amber-300/35 bg-black/40 p-1 text-[10px] font-bold backdrop-blur-md">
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

        {/* === DISPLAY MODE 1: DIORAMA 3D TOÀN CẢNH === */}
        {displayMode === 'diorama-3d' && (
          <div
            className="relative z-30 my-8 w-full max-w-lg transition-transform duration-300 ease-out"
            style={{
              transform: `rotateY(${(tilt.x * 0.5).toFixed(2)}deg) rotateX(${(-tilt.y * 0.5).toFixed(2)}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="relative overflow-hidden rounded-[2.6rem] border border-white/35 bg-black/32 px-6 py-8 shadow-[0_32px_90px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-amber-200">
                LIMITED 3D • {activeScene.label}
              </p>

              <div className="relative mx-auto mt-5 w-48 sm:w-56">
                <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border-[4px] border-amber-200/80 shadow-2xl">
                  <img
                    src={data.media.coverImage}
                    alt="Ảnh cưới Sơn Lâm 3D"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <img
                  src="/effects/forest/real/morpho-butterfly.webp"
                  alt=""
                  className="butterfly-wing-3d absolute -left-5 top-5 h-10 w-auto drop-shadow-lg"
                />
                <img
                  src="/effects/forest/real/golden-butterfly.webp"
                  alt=""
                  className="butterfly-wing-3d absolute -bottom-3 -right-4 h-9 w-auto drop-shadow-lg"
                />
              </div>

              <h1 className="mt-6 font-script-wedding text-5xl text-white drop-shadow-md sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>

              {mainDate && (
                <div className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-amber-200/45 bg-black/35 px-5 py-1.5 text-xs font-bold tracking-[0.26em] text-amber-200">
                  <span>{mainDate.day}</span>
                  <span>•</span>
                  <span>THÁNG {mainDate.month}</span>
                  <span>•</span>
                  <span>{mainDate.year}</span>
                </div>
              )}

              {guestName && (
                <div className="mt-5 rounded-2xl border border-emerald-200/35 bg-emerald-950/55 px-5 py-3 backdrop-blur-sm">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-emerald-200">
                    {data.content.greetingTitle || 'Trân trọng kính mời'}
                  </p>
                  <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === DISPLAY MODE 2: TẠP CHÍ THIÊN NHIÊN (NATIONAL GEOGRAPHIC EDITORIAL) === */}
        {displayMode === 'natgeo-editorial' && (
          <div className="relative z-30 my-6 w-full max-w-4xl border-[6px] border-amber-400/90 bg-black/35 p-6 text-left shadow-2xl backdrop-blur-sm sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/30 pb-3 text-[10px] font-bold uppercase tracking-[0.34em] text-amber-300">
              <span>WILDERNESS EDITION • LIMITED SERIES</span>
              <span>{activeScene.label}</span>
              <span>{mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}</span>
            </div>

            <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-display-heritage text-5xl font-bold tracking-[0.14em] text-white sm:text-6xl">
                  WILD LOVE
                </p>
                <h1 className="mt-2 font-script-wedding text-4xl text-amber-200 sm:text-5xl">
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                <p className="mt-4 max-w-md font-lora-editorial text-sm italic leading-relaxed text-white/90">
                  “{data.content.quote || data.content.invitationMessage}”
                </p>
                {guestName && (
                  <div className="mt-5 inline-block border-l-4 border-amber-400 pl-4">
                    <p className="text-[10px] uppercase tracking-widest text-amber-200">
                      SPECIAL INVITATION FOR
                    </p>
                    <p className="font-serif-luxury text-2xl font-bold text-white">{guestName}</p>
                  </div>
                )}
              </div>
              <div className="md:col-span-5">
                <div className="overflow-hidden border-4 border-white/85 shadow-2xl">
                  <img
                    src={data.media.coverImage}
                    alt="Editorial Nature"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === DISPLAY MODE 3: SÁCH MỞ ĐÔI RỪNG XANH 3D (WOODLAND STORYBOOK) === */}
        {displayMode === 'woodland-book' && (
          <div
            className="relative z-30 my-8 w-full max-w-3xl transition-transform duration-300"
            style={{
              transform: `rotateY(${(tilt.x * 0.4).toFixed(2)}deg) rotateX(${(-tilt.y * 0.3).toFixed(2)}deg)`,
            }}
          >
            <div className="rounded-[2rem] border-2 border-amber-300/60 bg-[#1B3128]/90 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative grid overflow-hidden rounded-2xl bg-[#FCF9F2] text-stone-900 sm:grid-cols-2">
                <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-black/15 via-black/5 to-black/15 sm:block" />
                {/* Left Book Page: Portrait */}
                <div className="p-5 sm:p-7">
                  <div className="overflow-hidden rounded-xl border-4 border-white shadow-md">
                    <img
                      src={data.media.coverImage}
                      alt="Book Cover"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-stone-400">
                    CHAPTER 01 • {activeScene.label}
                  </p>
                </div>
                {/* Right Book Page: Calligraphy Vows */}
                <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
                  <MonogramCrest
                    groomName={data.couple.groom.shortName}
                    brideName={data.couple.bride.shortName}
                    accent={accent}
                    secondary={activeScene.gold}
                  />
                  <h1 className="mt-4 font-script-wedding text-4xl" style={{ color: accent }}>
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  <OrnamentalFlourish color={activeScene.gold} variant="floral" />
                  {mainDate && (
                    <p className="font-mono text-xs font-bold tracking-[0.26em] text-stone-600">
                      {mainDate.day} • {mainDate.month} • {mainDate.year}
                    </p>
                  )}
                  <p className="mt-3 font-lora-editorial text-xs italic leading-relaxed text-stone-600">
                    “{data.content.quote || data.content.invitationMessage}”
                  </p>
                  {guestName && (
                    <div className="mt-5 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-widest text-stone-400">
                        Kính mời quý khách
                      </p>
                      <p className="font-serif-luxury text-lg font-bold" style={{ color: accent }}>
                        {guestName}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === DISPLAY MODE 4: CỬA SỔ CHIA ĐÔI 50/50 (SPLIT PANORAMA) === */}
        {displayMode === 'split-panorama' && (
          <div className="relative z-30 my-8 grid w-full max-w-4xl overflow-hidden rounded-[2.2rem] border border-white/30 bg-white/95 text-stone-900 shadow-2xl md:grid-cols-12">
            <div className="relative min-h-[340px] md:col-span-6">
              <img
                src={data.media.coverImage}
                alt="Split Portrait"
                className="h-full w-full object-cover"
              />
              <img
                src="/effects/forest/real/morpho-butterfly.webp"
                alt=""
                className="butterfly-wing-3d absolute right-4 top-4 h-10 w-auto drop-shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-between p-7 text-left sm:p-10 md:col-span-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.3em]" style={{ color: accent }}>
                  LIMITED 3D • {activeScene.label}
                </span>
                {mainDate && (
                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="font-display-heritage text-6xl font-bold leading-none" style={{ color: accent }}>
                      {mainDate.day}
                    </span>
                    <div className="border-l border-stone-300 pl-3">
                      <p className="text-xs font-bold uppercase tracking-widest">THÁNG {mainDate.month}</p>
                      <p className="text-xs text-stone-500">{mainDate.year} • {mainDate.time}</p>
                    </div>
                  </div>
                )}
                <h1 className="mt-6 font-serif-luxury text-3xl font-bold leading-snug text-stone-950 sm:text-4xl">
                  {data.couple.groom.shortName}
                  <span className="block font-script-wedding text-3xl font-normal" style={{ color: accent }}>
                    &amp;
                  </span>
                  {data.couple.bride.shortName}
                </h1>
              </div>

              {guestName && (
                <div className="mt-6 rounded-xl border-l-4 bg-stone-50 px-4 py-3" style={{ borderColor: accent }}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    Trân trọng kính mời
                  </p>
                  <p className="font-serif-luxury text-lg font-bold text-stone-900">{guestName}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === DISPLAY MODE 5: 3 KHUNG SƠN THỦY ĐIỆN ẢNH (TRIPTYCH CINEMA) === */}
        {displayMode === 'triptych-cinema' && (
          <div className="relative z-30 my-8 w-full max-w-4xl">
            <div className="grid grid-cols-3 gap-2.5 rounded-3xl border border-white/25 bg-black/45 p-3 shadow-2xl backdrop-blur-md sm:gap-4 sm:p-4">
              {[secPhoto1, data.media.coverImage, secPhoto2].map((src, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-2xl ${
                    i === 1 ? 'ring-2 ring-amber-300/90 shadow-2xl' : 'opacity-90'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Sơn Thủy ${i + 1}`}
                    className="aspect-[2/3] w-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[9px] font-bold text-amber-200 backdrop-blur-xs">
                    {i === 0 ? 'NATURE' : i === 1 ? 'FOREVER' : 'LOVE'}
                  </span>
                </div>
              ))}
            </div>
            <h1 className="mt-6 font-script-wedding text-5xl text-white drop-shadow-lg sm:text-6xl">
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>
            {guestName && (
              <p className="mt-2 inline-block rounded-full border border-amber-300/50 bg-black/45 px-5 py-1.5 text-xs backdrop-blur-md">
                Trân trọng kính mời: <strong className="text-amber-200">{guestName}</strong>
              </p>
            )}
          </div>
        )}

        {/* FOREGROUND REAL PHOTOGRAPHIC SWAYING TREES FRAMING LEFT & RIGHT EDGES */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(tilt.x * 1.1).toFixed(1)}px, ${(tilt.y * 0.4).toFixed(1)}px, 45px)`,
          }}
        >
          <div className="relative -ml-14 flex items-end sm:-ml-10">
            <img
              src={activeScene.treeImg}
              alt=""
              className="forest-tree-sway h-48 w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:h-72"
            />
            <img
              src="/effects/forest/real/real-forest-tree.webp"
              alt=""
              className="forest-tree-sway-alt -ml-20 hidden h-44 w-auto opacity-85 drop-shadow-2xl md:block"
            />
          </div>

          <div className="relative -mr-14 flex items-end sm:-mr-10">
            <img
              src="/effects/forest/real/real-forest-tree.webp"
              alt=""
              className="forest-tree-sway -mr-20 hidden h-44 w-auto -scale-x-100 opacity-85 drop-shadow-2xl md:block"
            />
            <img
              src={activeScene.treeImg}
              alt=""
              className="forest-tree-sway-alt h-48 w-auto -scale-x-100 drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:h-72"
            />
          </div>
        </div>

        {/* Bottom Wave Divider */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <WaveSectionDivider fill={activeScene.pageBg} />
        </div>
      </section>

      {/* =================================================================
          3. COUPLE SHOWCASE + REAL WILDLIFE BANNER + HEART CALENDAR
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-10">
        {/* Interactive Nature Effect Quick Bar */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {EFFECTS.map((ef) => (
            <button
              key={ef.key}
              type="button"
              onClick={() => setEffectMode(ef.key)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                effectMode === ef.key
                  ? 'border-transparent text-white shadow-sm'
                  : isDark
                  ? 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
              style={effectMode === ef.key ? { backgroundColor: accent } : undefined}
            >
              {ef.icon}
              <span>{ef.label}</span>
            </button>
          ))}
        </div>

        {/* Couple Card */}
        <div
          className="relative overflow-hidden rounded-[2.2rem] border p-7 text-center shadow-lg sm:p-10"
          style={{
            backgroundColor: activeScene.cardBg,
            borderColor: isDark ? 'rgba(167,243,208,0.2)' : '#CBE0D4',
          }}
        >
          <img
            src="/effects/forest/real/morpho-butterfly.webp"
            alt=""
            className="butterfly-wing-3d pointer-events-none absolute right-5 top-5 h-10 w-auto opacity-85"
          />
          <p className="text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: accent }}>
            {activeScene.label} • LỜI MỜI HÔN LỄ
          </p>
          <p className="mx-auto mt-3 max-w-xl font-lora-editorial text-base italic leading-relaxed opacity-90">
            “{data.content.quote || data.content.invitationMessage}”
          </p>
          <p className="mx-auto mt-2 max-w-lg text-sm opacity-75">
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
                className="rounded-3xl border p-5 shadow-sm"
                style={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F7FBF8',
                  borderColor: isDark ? 'rgba(167,243,208,0.18)' : '#D5E8DC',
                }}
              >
                <div className="mx-auto h-28 w-28 overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-md">
                  <img
                    src={p.avatarUrl || data.media.coverImage}
                    alt={p.fullName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.24em] opacity-65">
                  {role}
                </p>
                <h2 className="mt-1 font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs opacity-70">{p.parentTitle}</p>}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Save The Date Heart Calendar */}
        {mainEvent && (
          <div className="mx-auto max-w-md">
            <WeddingMonthCalendar
              dateTime={mainEvent.dateTime}
              accentColor={accent}
              surfaceClass={isDark ? 'bg-white/5 border-white/15' : 'bg-white border-emerald-200/80'}
              textClass={isDark ? 'text-emerald-50' : 'text-stone-800'}
            />
          </div>
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest opacity-70">
              Đếm ngược tới ngày chung đôi
            </p>
            <CountdownTimer
              targetDate={mainEvent.dateTime}
              accentColor={accent}
              variant={isDark ? 'dark' : 'light'}
            />
          </div>
        )}
      </section>

      {/* =================================================================
          4. LOVE STORY
      ================================================================== */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.28em]" style={{ color: accent }}>
              <Compass className="h-4 w-4" />
              Hành Trình Yêu Thương
            </span>
            <h3 className="mt-1 font-serif-luxury text-3xl font-bold">
              Đường Mòn Kỷ Niệm
            </h3>
          </div>

          <div className="mt-8 space-y-5">
            {data.content.loveStory.map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="grid items-center gap-5 overflow-hidden rounded-3xl border p-4 shadow-sm sm:grid-cols-12 sm:p-5"
                style={{
                  backgroundColor: activeScene.cardBg,
                  borderColor: isDark ? 'rgba(167,243,208,0.18)' : '#D5E8DC',
                }}
              >
                <div className={`sm:col-span-5 ${idx % 2 === 1 ? 'sm:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                      alt={story.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
                <div className={`sm:col-span-7 ${idx % 2 === 1 ? 'sm:order-1 sm:text-right' : 'text-left'}`}>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <Sparkles className="h-3 w-3" />
                    MỐC {story.year}
                  </span>
                  <h4 className="mt-2 font-serif-luxury text-xl font-bold">{story.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed opacity-75">{story.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* =================================================================
          5. WEDDING SCHEDULE
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="text-center">
          <h3 className="font-serif-luxury text-3xl font-bold" style={{ color: accent }}>
            Lịch Trình Hôn Lễ
          </h3>
          <OrnamentalFlourish color={activeScene.gold} variant="diamond" />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="relative overflow-hidden rounded-t-[5rem] rounded-b-3xl border p-6 text-center shadow-md"
                style={{
                  backgroundColor: activeScene.cardBg,
                  borderColor: isDark ? 'rgba(167,243,208,0.2)' : '#CBE0D4',
                }}
              >
                <div
                  className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm"
                  style={{ backgroundColor: accent }}
                >
                  <Calendar className="h-5 w-5" />
                </div>
                <h4 className="mt-3 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {ev.title}
                </h4>
                <p className="mt-2 font-mono text-xs font-bold uppercase tracking-widest">
                  {d.time} • {d.day}.{d.month}.{d.year}
                </p>
                {ev.lunarDate && <p className="mt-0.5 text-xs italic opacity-65">({ev.lunarDate})</p>}
                <p className="mt-3 text-sm font-bold">{ev.venueName}</p>
                <p className="mt-0.5 text-xs opacity-70">{ev.address}</p>
                {ev.mapUrl && (
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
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

      {/* =================================================================
          6. INTERACTIVE 8-STYLE WEDDING PHOTO ALBUM
      ================================================================== */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-10">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.34em]" style={{ color: accent }}>
              <Trees className="h-3.5 w-3.5" />
              SƠN LÂM GALLERY • 8 HIỆU ỨNG ALBUM
            </span>
            <h3 className="mt-1 font-serif-luxury text-3xl font-bold">Album Ảnh Cưới 3D</h3>
          </div>
          <GalleryLightbox images={gallery} defaultMode="coverflow" accentColor={accent} />
        </section>
      )}

      {/* === VIETQR GIFT === */}
      {data.settings.showGiftQr && (
        <section className="px-4 py-8">
          <GiftQrSection
            groomName={data.couple.groom.fullName}
            brideName={data.couple.bride.fullName}
            groomBank={data.couple.groom.bank}
            brideBank={data.couple.bride.bank}
            accentColor={accent}
          />
        </section>
      )}

      {/* === RSVP & WISHES === */}
      <div className={isDark ? 'bg-[#FAF7F5] text-stone-900' : ''}>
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

      {/* === SIGNATURE REAL NATURE FOOTER === */}
      <footer className="relative overflow-hidden pb-16 pt-10 text-center text-xs">
        <MonogramCrest
          groomName={data.couple.groom.shortName}
          brideName={data.couple.bride.shortName}
          accent={accent}
          secondary={activeScene.gold}
        />
        <p className="mt-4 font-script-wedding text-4xl" style={{ color: accent }}>
          Trân trọng cảm ơn!
        </p>
        <p className="mt-1 font-semibold uppercase tracking-widest opacity-75">
          {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
        </p>
        <p className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
          <Heart className="h-3 w-3 fill-current" />
          LIMITED EDITION • SƠN LÂM 3D THỰC CẢNH
        </p>
      </footer>
    </div>
  );
}
