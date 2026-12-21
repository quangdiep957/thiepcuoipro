'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Compass,
  Crown,
  Heart,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Sunset,
  Trees,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { BotanicalCornerLeaves, MonogramCrest, WaveSectionDivider } from '../TemplateOrnaments';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

type ForestMood = 'dawn' | 'sunset' | 'firefly';

const MOOD_STYLES: Record<
  ForestMood,
  {
    label: string;
    skyGradient: string;
    backdropFilter: string;
    mistColor: string;
    pageBg: string;
    cardBg: string;
    accent: string;
    gold: string;
    isDark: boolean;
  }
> = {
  dawn: {
    label: 'Bình Minh Rừng Thông',
    skyGradient: 'linear-gradient(180deg, rgba(13,56,42,0.72) 0%, rgba(19,78,58,0.38) 52%, rgba(10,36,27,0.92) 100%)',
    backdropFilter: 'brightness(1.02) saturate(1.12)',
    mistColor: 'rgba(236, 253, 245, 0.36)',
    pageBg: '#EFF6F1',
    cardBg: '#FFFFFF',
    accent: '#155E47',
    gold: '#E5C16A',
    isDark: false,
  },
  sunset: {
    label: 'Hoàng Hôn Đại Ngàn',
    skyGradient: 'linear-gradient(180deg, rgba(84,38,18,0.7) 0%, rgba(146,64,28,0.34) 50%, rgba(28,18,14,0.94) 100%)',
    backdropFilter: 'sepia(0.28) saturate(1.28) brightness(0.96)',
    mistColor: 'rgba(254, 243, 199, 0.34)',
    pageBg: '#F9F3EC',
    cardBg: '#FFFDF9',
    accent: '#9A461C',
    gold: '#F5C469',
    isDark: false,
  },
  firefly: {
    label: 'Đêm Đom Đóm',
    skyGradient: 'linear-gradient(180deg, rgba(6,19,28,0.84) 0%, rgba(11,36,42,0.58) 52%, rgba(5,16,19,0.97) 100%)',
    backdropFilter: 'brightness(0.52) saturate(1.18) hue-rotate(15deg)',
    mistColor: 'rgba(167, 243, 208, 0.2)',
    pageBg: '#091A18',
    cardBg: '#102724',
    accent: '#2BB686',
    gold: '#FDE047',
    isDark: true,
  },
};

const FIREFLIES = [
  { left: '8%', top: '26%', delay: '0s', size: 7 },
  { left: '18%', top: '62%', delay: '1.1s', size: 5 },
  { left: '27%', top: '34%', delay: '2.3s', size: 8 },
  { left: '38%', top: '72%', delay: '0.7s', size: 6 },
  { left: '49%', top: '22%', delay: '1.9s', size: 7 },
  { left: '62%', top: '68%', delay: '2.8s', size: 5 },
  { left: '72%', top: '30%', delay: '0.4s', size: 8 },
  { left: '84%', top: '58%', delay: '1.6s', size: 6 },
  { left: '92%', top: '28%', delay: '2.5s', size: 7 },
  { left: '14%', top: '80%', delay: '3.1s', size: 6 },
  { left: '78%', top: '82%', delay: '1.3s', size: 7 },
  { left: '54%', top: '86%', delay: '2.1s', size: 5 },
];

export function ForestWildlife3DTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [mood, setMood] = useState<ForestMood>('dawn');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeMood = MOOD_STYLES[mood];
  const accent = activeMood.accent;
  const isDark = activeMood.isDark;
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;
  const gallery = data.media.gallery || [];

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (previewMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 14 });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="relative min-h-dvh-safe overflow-x-clip transition-colors duration-700"
      style={{
        backgroundColor: activeMood.pageBg,
        color: isDark ? '#ECFDF5' : '#142921',
      }}
    >
      {/* =================================================================
          1. SPLASH CURTAIN — TWIN PINE FOREST GATES WITH 3D WILDLIFE
      ================================================================== */}
      <AnimatePresence>
        {!opened && (
          <div className="fixed inset-0 z-50 flex overflow-hidden">
            {/* Left Forest Canopy Gate */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-r border-amber-300/40 bg-gradient-to-br from-[#0B2E22] via-[#124534] to-[#081F17]"
            >
              <img
                src="/effects/forest/pine-tree.png"
                alt=""
                className="forest-tree-sway pointer-events-none absolute -bottom-6 -left-8 h-52 w-52 opacity-75 sm:h-72 sm:w-72"
              />
              <img
                src="/effects/forest/forest-tree.png"
                alt=""
                className="forest-tree-sway-alt pointer-events-none absolute bottom-10 left-20 h-36 w-36 opacity-55 sm:h-48 sm:w-48"
              />
            </motion.div>

            {/* Right Forest Canopy Gate */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 overflow-hidden border-l border-amber-300/40 bg-gradient-to-bl from-[#0B2E22] via-[#124534] to-[#081F17]"
            >
              <img
                src="/effects/forest/pine-tree.png"
                alt=""
                className="forest-tree-sway-alt pointer-events-none absolute -bottom-6 -right-8 h-52 w-52 opacity-75 sm:h-72 sm:w-72"
              />
              <img
                src="/effects/forest/deer.png"
                alt=""
                className="deer-breathe pointer-events-none absolute bottom-4 right-16 h-24 w-24 opacity-85 sm:h-32 sm:w-32"
              />
            </motion.div>

            {/* Center Glowing Emblem */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.86 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-black/35 px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.32em] text-amber-200 backdrop-blur-md">
                <Crown className="h-3.5 w-3.5" />
                LIMITED EDITION • SƠN LÂM 3D
              </span>

              <div className="relative mt-6">
                <img
                  src="/effects/forest/butterfly-blue.png"
                  alt=""
                  className="butterfly-wing-3d pointer-events-none absolute -right-7 -top-5 h-12 w-12 drop-shadow-lg"
                />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleOpen}
                  className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-amber-300/80 bg-gradient-to-b from-[#1B6B50] to-[#0C3829] shadow-[0_0_50px_rgba(245,208,118,0.45)] ring-4 ring-white/15"
                >
                  <Trees className="h-9 w-9 text-amber-200" />
                  <span className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-100">
                    Mở Rừng Sớm
                  </span>
                </motion.button>
              </div>

              <h1 className="mt-6 font-script-wedding text-5xl text-white drop-shadow sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>

              {guestName && (
                <p className="mt-3 rounded-full border border-white/25 bg-black/30 px-5 py-1.5 text-xs text-emerald-100 backdrop-blur-md">
                  Trân trọng đón tiếp: <strong className="text-amber-200">{guestName}</strong>
                </p>
              )}

              <p className="mt-3 animate-pulse text-xs text-emerald-200/85">
                Chạm biểu tượng rừng thông để kích hoạt thế giới 3D &amp; âm nhạc
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================
          2. LIVING 3D MULTI-LAYER MOUNTAIN FOREST DIORAMA HERO
      ================================================================== */}
      <section
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative flex min-h-dvh-safe flex-col items-center justify-between overflow-hidden px-4 pb-24 pt-6 text-center text-white"
        style={{ perspective: '1200px' }}
      >
        {/* LAYER 1: DEEP PAINTERLY MOUNTAIN FOREST BACKDROP (WITH 3D PARALLAX SHIFT) */}
        <div
          className="pointer-events-none absolute -inset-6 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(-tilt.x * 0.6).toFixed(1)}px, ${(-tilt.y * 0.5).toFixed(1)}px, 0) scale(1.06)`,
          }}
        >
          <img
            src="/effects/forest/mountain-backdrop.jpg"
            alt="Khung cảnh núi rừng 3D"
            className="h-full w-full object-cover transition duration-700"
            style={{ filter: activeMood.backdropFilter }}
          />
          <div className="absolute inset-0 transition-all duration-700" style={{ background: activeMood.skyGradient }} />
        </div>

        {/* LAYER 2: VOLUMETRIC SUNBEAMS + DRIFTING MOUNTAIN MIST + 3D SUN */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {mood !== 'firefly' && (
            <>
              <img
                src="/effects/forest/sun.png"
                alt=""
                className="sunbeam-shimmer absolute right-8 top-10 h-20 w-20 opacity-80 drop-shadow-[0_0_32px_rgba(253,224,71,0.75)] sm:right-16 sm:h-28 sm:w-28"
              />
              {/* Diagonal Sunbeam God-Rays */}
              <div
                className="sunbeam-shimmer absolute -top-20 right-1/4 h-[120%] w-40 rotate-[24deg]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(254,240,138,0.34) 0%, rgba(254,240,138,0.06) 65%, transparent 100%)',
                }}
              />
              <div
                className="sunbeam-shimmer absolute -top-16 right-[10%] h-[115%] w-28 rotate-[20deg]"
                style={{
                  animationDelay: '2s',
                  background:
                    'linear-gradient(180deg, rgba(254,240,138,0.28) 0%, rgba(254,240,138,0.04) 60%, transparent 100%)',
                }}
              />
            </>
          )}

          {/* Drifting Morning Mountain Fog */}
          <div
            className="forest-mist-drift absolute bottom-20 -left-[12%] h-36 w-[124%] rounded-full blur-3xl"
            style={{ backgroundColor: activeMood.mistColor }}
          />
        </div>

        {/* LAYER 3: LIVING FLYING 3D BIRDS, BUTTERFLIES & GLOWING FIREFLIES */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {/* White Peace Dove Gliding Across Valley */}
          <div className="bird-soar-across absolute left-0 top-14">
            <img
              src="/effects/forest/dove.png"
              alt=""
              className="h-12 w-12 drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] sm:h-16 sm:w-16"
            />
          </div>

          {/* Forest Songbird Gliding Opposite Way */}
          <div className="bird-soar-reverse absolute left-0 top-28" style={{ animationDelay: '6s' }}>
            <img
              src="/effects/forest/bird.png"
              alt=""
              className="h-10 w-10 drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)] sm:h-12 sm:w-12"
            />
          </div>

          {/* Monarch Butterfly with True 3D Wing Flap */}
          <div className="butterfly-roam-a absolute left-0 top-10">
            <img
              src="/effects/forest/butterfly.png"
              alt=""
              className="butterfly-wing-3d h-11 w-11 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] sm:h-14 sm:w-14"
            />
          </div>

          {/* Blue Morpho Butterfly with True 3D Wing Flap */}
          <div className="butterfly-roam-b absolute left-0 top-16" style={{ animationDelay: '4s' }}>
            <img
              src="/effects/forest/butterfly-blue.png"
              alt=""
              className="butterfly-wing-3d h-10 w-10 drop-shadow-[0_6px_12px_rgba(56,189,248,0.45)] sm:h-13 sm:w-13"
            />
          </div>

          {/* Floating Wind Leaves */}
          <div className="ambient-fall-a absolute left-[18%] -top-10" style={{ animationDuration: '14s' }}>
            <img src="/effects/forest/wind-leaf.png" alt="" className="h-8 w-8 opacity-85" />
          </div>
          <div className="ambient-fall-b absolute left-[76%] -top-10" style={{ animationDuration: '16s', animationDelay: '3s' }}>
            <img src="/effects/forest/wind-leaf.png" alt="" className="h-9 w-9 opacity-85" />
          </div>

          {/* Pulsing Golden Forest Fireflies (Extra Bright in Firefly Night Mode!) */}
          {FIREFLIES.map((f, i) => (
            <span
              key={i}
              className="firefly-float absolute rounded-full"
              style={{
                left: f.left,
                top: f.top,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDelay: f.delay,
                backgroundColor: mood === 'firefly' ? '#FEF08A' : '#FDE68A',
                boxShadow:
                  mood === 'firefly'
                    ? '0 0 18px 6px rgba(253,224,71,0.9)'
                    : '0 0 12px 3px rgba(253,224,71,0.65)',
              }}
            />
          ))}
        </div>

        {/* TOP BAR: LIMITED BADGE + 3D ATMOSPHERE MOOD SWITCHER */}
        <div className="relative z-30 flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 pt-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-black/40 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200 backdrop-blur-md">
            <Crown className="h-3.5 w-3.5" />
            LIMITED EDITION • 3D NATURE
          </span>

          {/* Interactive Atmosphere Switcher (Dawn / Sunset / Firefly Night) */}
          <div className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/40 p-1 text-[11px] font-semibold backdrop-blur-md">
            <button
              type="button"
              onClick={() => setMood('dawn')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                mood === 'dawn' ? 'bg-emerald-500 text-white shadow-xs' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Sun className="h-3 w-3" />
              <span className="hidden sm:inline">Bình Minh</span>
            </button>
            <button
              type="button"
              onClick={() => setMood('sunset')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                mood === 'sunset' ? 'bg-amber-600 text-white shadow-xs' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Sunset className="h-3 w-3" />
              <span className="hidden sm:inline">Hoàng Hôn</span>
            </button>
            <button
              type="button"
              onClick={() => setMood('firefly')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                mood === 'firefly' ? 'bg-indigo-600 text-amber-200 shadow-xs' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Moon className="h-3 w-3" />
              <span className="hidden sm:inline">Đêm Đom Đóm</span>
            </button>
          </div>
        </div>

        {/* LAYER 4: CENTER FLOATING 3D CRYSTAL-WOOD INVITATION STAGE */}
        <div
          className="relative z-30 my-8 w-full max-w-lg transition-transform duration-300 ease-out"
          style={{
            transform: `rotateY(${(tilt.x * 0.45).toFixed(2)}deg) rotateX(${(-tilt.y * 0.45).toFixed(2)}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="relative overflow-hidden rounded-[2.6rem] border border-white/35 bg-black/30 px-6 py-8 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-10 sm:py-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-amber-200">
              {activeMood.label} • SAVE THE DATE
            </p>

            {/* Arched Forest-Framed Portrait */}
            <div className="relative mx-auto mt-5 w-48 sm:w-56">
              <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border-[4px] border-amber-200/80 shadow-2xl">
                <img
                  src={data.media.coverImage}
                  alt="Ảnh bìa Sơn Lâm 3D"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              {/* Floating 3D Clover Seal */}
              <img
                src="/effects/forest/clover.png"
                alt=""
                className="absolute -bottom-3 -right-3 h-11 w-11 drop-shadow-lg"
              />
              <img
                src="/effects/forest/butterfly.png"
                alt=""
                className="butterfly-wing-3d absolute -left-4 top-6 h-10 w-10 drop-shadow-lg"
              />
            </div>

            <h1 className="mt-6 font-script-wedding text-5xl text-white drop-shadow-md sm:text-6xl">
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>

            {mainDate && (
              <div className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-amber-200/45 bg-black/30 px-5 py-1.5 text-xs font-bold tracking-[0.26em] text-amber-200">
                <span>{mainDate.day}</span>
                <span>•</span>
                <span>THÁNG {mainDate.month}</span>
                <span>•</span>
                <span>{mainDate.year}</span>
              </div>
            )}

            {guestName && (
              <div className="mt-5 rounded-2xl border border-emerald-200/35 bg-emerald-950/50 px-5 py-3 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.28em] text-emerald-200">
                  {data.content.greetingTitle || 'Trân trọng kính mời'}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
              </div>
            )}
          </div>
        </div>

        {/* LAYER 5: FOREGROUND 3D SWAYING PINE TREES + LIVING DEER & HOPPING RABBIT */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex items-end justify-between px-2 transition-transform duration-300 ease-out sm:px-8"
          style={{
            transform: `translate3d(${(tilt.x * 0.9).toFixed(1)}px, ${(tilt.y * 0.4).toFixed(1)}px, 40px)`,
          }}
        >
          {/* Left Woodland Cluster: Swaying Pines + Breathing Highland Stag */}
          <div className="relative flex items-end">
            <img
              src="/effects/forest/pine-tree.png"
              alt=""
              className="forest-tree-sway h-28 w-28 drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] sm:h-44 sm:w-44"
            />
            <img
              src="/effects/forest/forest-tree.png"
              alt=""
              className="forest-tree-sway-alt -ml-10 h-20 w-20 drop-shadow-lg sm:h-32 sm:w-32"
            />
            <img
              src="/effects/forest/deer.png"
              alt=""
              className="deer-breathe -ml-4 mb-1 h-16 w-16 drop-shadow-[0_10px_14px_rgba(0,0,0,0.55)] sm:h-24 sm:w-24"
            />
          </div>

          {/* Right Woodland Cluster: Hopping Rabbit + Lush Broadleaf & Pine */}
          <div className="relative flex items-end">
            <img
              src="/effects/forest/rabbit.png"
              alt=""
              className="rabbit-hop mb-1 mr-1 h-12 w-12 drop-shadow-[0_8px_12px_rgba(0,0,0,0.5)] sm:h-16 sm:w-16"
            />
            <img
              src="/effects/forest/forest-tree.png"
              alt=""
              className="forest-tree-sway -mr-10 h-22 w-22 drop-shadow-lg sm:h-34 sm:w-34"
            />
            <img
              src="/effects/forest/pine-tree.png"
              alt=""
              className="forest-tree-sway-alt h-28 w-28 drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] sm:h-44 sm:w-44"
            />
          </div>
        </div>

        {/* Soft Organic Meadow Wave Divider */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <WaveSectionDivider fill={activeMood.pageBg} />
        </div>
      </section>

      {/* =================================================================
          3. WOODLAND COUPLE MEDALLIONS + HEART CALENDAR + COUNTDOWN
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-10">
        <div
          className="relative overflow-hidden rounded-[2.2rem] border p-7 text-center shadow-lg sm:p-10"
          style={{
            backgroundColor: activeMood.cardBg,
            borderColor: isDark ? 'rgba(167,243,208,0.2)' : '#CBE0D4',
          }}
        >
          <BotanicalCornerLeaves color={accent} secondary={activeMood.gold} />
          <div className="relative z-10">
            <img src="/effects/forest/clover.png" alt="" className="mx-auto h-10 w-10" />
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: accent }}>
              LỜI MỜI TỪ NÚI RỪNG XANH
            </p>
            <p className="mx-auto mt-3 max-w-xl font-lora-editorial text-base italic leading-relaxed opacity-90">
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm opacity-75">
              {data.content.invitationMessage}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { role: 'Nhà Trai • Chú Rể', p: data.couple.groom, icon: '/effects/forest/pine-tree.png' },
                { role: 'Nhà Gái • Cô Dâu', p: data.couple.bride, icon: '/effects/forest/butterfly.png' },
              ].map(({ role, p, icon }) => (
                <motion.div
                  key={role}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative rounded-3xl border p-5 shadow-sm"
                  style={{
                    backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F6FBF8',
                    borderColor: isDark ? 'rgba(167,243,208,0.18)' : '#D5E8DC',
                  }}
                >
                  <img
                    src={icon}
                    alt=""
                    className="absolute right-3 top-3 h-7 w-7 opacity-85"
                  />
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
              Đếm ngược tới ngày về chung một nhà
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
          4. WOODLAND TRAIL LOVE STORY
      ================================================================== */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.28em]" style={{ color: accent }}>
              <Compass className="h-4 w-4" />
              Hành Trình Yêu Thương
            </span>
            <h3 className="mt-1 font-serif-luxury text-3xl font-bold">
              Đường Mòn Kỷ Niệm Của Chúng Mình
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
                  backgroundColor: activeMood.cardBg,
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
          5. FOREST GLADE WEDDING SCHEDULE
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="text-center">
          <img src="/effects/forest/dove.png" alt="" className="mx-auto h-11 w-11" />
          <h3 className="mt-2 font-serif-luxury text-3xl font-bold" style={{ color: accent }}>
            Lịch Trình Hôn Lễ
          </h3>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="relative overflow-hidden rounded-t-[5rem] rounded-b-3xl border p-6 text-center shadow-md"
                style={{
                  backgroundColor: activeMood.cardBg,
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
          6. INTERACTIVE 8-STYLE WEDDING ALBUM (DEFAULT 3D COVERFLOW)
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

      {/* === SIGNATURE LIMITED WOODLAND FOOTER === */}
      <footer className="relative overflow-hidden pb-16 pt-10 text-center text-xs">
        <div className="mx-auto flex max-w-xs items-end justify-center gap-3 pb-4">
          <img src="/effects/forest/pine-tree.png" alt="" className="forest-tree-sway h-12 w-12" />
          <img src="/effects/forest/deer.png" alt="" className="deer-breathe h-11 w-11" />
          <img src="/effects/forest/rabbit.png" alt="" className="rabbit-hop h-9 w-9" />
          <img src="/effects/forest/forest-tree.png" alt="" className="forest-tree-sway-alt h-12 w-12" />
        </div>
        <MonogramCrest
          groomName={data.couple.groom.shortName}
          brideName={data.couple.bride.shortName}
          accent={accent}
          secondary={activeMood.gold}
        />
        <p className="mt-4 font-script-wedding text-4xl" style={{ color: accent }}>
          Trân trọng cảm ơn!
        </p>
        <p className="mt-1 font-semibold uppercase tracking-widest opacity-75">
          {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
        </p>
        <p className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
          <Heart className="h-3 w-3 fill-current" />
          LIMITED EDITION • SƠN LÂM 3D SIGNATURE
        </p>
      </footer>
    </div>
  );
}
