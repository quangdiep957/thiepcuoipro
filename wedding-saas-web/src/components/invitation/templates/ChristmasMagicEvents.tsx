'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Gift, Heart, RefreshCw, Snowflake, Sparkles, Wand2, X } from 'lucide-react';

/**
 * Luxury Illuminated Golden Silhouette of Santa's Sleigh & Galloping Reindeer
 * (Cinematic holiday aesthetic with glowing Rudolph nose & sparkling sleigh runners)
 */
export function SantaSleighArt({ className = 'h-16 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 110"
      fill="none"
      className={className}
      style={{ filter: 'drop-shadow(0 0 14px rgba(253, 224, 71, 0.7))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="santaGold" x1="0" y1="0" x2="360" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id="santaRed" x1="20" y1="30" x2="115" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>

      {/* Golden Magic Reins Connecting Sleigh to Reindeer */}
      <path
        d="M115 62 C155 58 210 52 295 44"
        stroke="#FDE047"
        strokeWidth="1.6"
        strokeDasharray="3 2"
        opacity="0.85"
      />

      {/* Sleigh Curved Runners */}
      <path
        d="M16 92 C48 96 96 96 126 88 C136 85 142 78 138 72"
        stroke="url(#santaGold)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M40 93 L45 80 M98 92 L95 79" stroke="url(#santaGold)" strokeWidth="2.5" />

      {/* Crimson Luxury Sleigh Body + Gift Sack */}
      <path
        d="M20 50 C22 72 34 84 62 84 L106 84 C118 84 126 76 126 66 L108 66 C100 66 94 60 88 52 C74 62 48 64 28 46 C23 43 19 46 20 50 Z"
        fill="url(#santaRed)"
        stroke="#FDE68A"
        strokeWidth="1.8"
      />
      {/* Overflowing Gift Sack */}
      <ellipse cx="44" cy="48" rx="16" ry="13" fill="#B91C1C" stroke="#FDE047" strokeWidth="1.5" />
      <rect x="35" y="34" width="12" height="10" rx="2" fill="#F59E0B" />
      <rect x="49" y="37" width="10" height="9" rx="2" fill="#10B981" />

      {/* Santa Silhouette Sitting in Sleigh */}
      <circle cx="82" cy="42" r="8" fill="#FEF3C7" />
      <path d="M74 37 C78 25 90 25 95 36 Z" fill="#DC2626" />
      <circle cx="96" cy="36" r="3" fill="#FFFFFF" />
      <path d="M75 45 C77 53 86 54 89 45 Z" fill="#FFFFFF" />
      <path d="M70 50 C74 48 90 48 94 62 L70 62 Z" fill="#DC2626" />

      {/* Reindeer 1 (Back) */}
      <g transform="translate(152, 30)">
        <path
          d="M12 42 C24 38 42 36 52 38 L62 24 C66 20 72 20 74 24 C75 27 72 31 66 32 L58 44 C56 50 52 54 44 54 L22 52 C14 51 10 46 12 42 Z"
          fill="url(#santaGold)"
        />
        <path
          d="M66 22 L70 10 M70 14 L76 11 M70 17 L64 13 M63 23 L60 12"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 50 L8 66 M30 51 L26 68 M48 52 L60 66 M54 49 L70 59"
          stroke="url(#santaGold)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Reindeer 2 (Lead Rudolph with Glowing Red Nose!) */}
      <g transform="translate(242, 16)">
        <path
          d="M12 42 C26 37 44 35 55 37 L66 22 C71 18 78 18 80 22 C81 26 77 30 70 31 L61 44 C59 51 54 55 46 55 L22 53 C14 52 9 47 12 42 Z"
          fill="url(#santaGold)"
        />
        <path
          d="M70 20 L75 7 M75 12 L82 9 M75 15 L68 11 M67 21 L63 9"
          stroke="#FEF08A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M20 51 L6 68 M31 52 L27 70 M50 53 L64 68 M57 49 L76 60"
          stroke="url(#santaGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Glowing Rudolph Red Nose */}
        <circle cx="81" cy="24" r="4" fill="#EF4444" />
        <circle cx="81" cy="24" r="7.5" fill="#EF4444" opacity="0.35" />
      </g>
    </svg>
  );
}

/**
 * Plush Velvet Christmas Stocking Illustration (Interactive Hanging Stocking)
 */
function VelvetStockingSvg({
  color,
  trimColor = '#FDE68A',
  number,
}: {
  color: string;
  trimColor?: string;
  number: string;
}) {
  return (
    <svg viewBox="0 0 96 128" fill="none" className="h-24 w-20 sm:h-28 sm:w-22 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]">
      {/* Hanging Loop */}
      <path d="M58 6 C66 4 70 12 64 20" stroke={trimColor} strokeWidth="3.5" strokeLinecap="round" />
      {/* Stocking Body */}
      <path
        d="M32 24 H70 V70 C70 84 62 94 48 102 L34 110 C20 117 6 108 10 92 C13 80 24 76 32 72 V24 Z"
        fill={color}
        stroke={trimColor}
        strokeWidth="2"
      />
      {/* Toe & Heel Gold Velvet Patch */}
      <path d="M10 92 C16 86 24 90 26 102 C20 112 8 106 10 92 Z" fill={trimColor} opacity="0.35" />
      <circle cx="62" cy="78" r="10" fill={trimColor} opacity="0.28" />
      {/* Fluffy White Faux-Fur Cuff */}
      <rect x="26" y="16" width="50" height="17" rx="8.5" fill="#FFFDF9" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Gold Stitch Number */}
      <text
        x="51"
        y="62"
        textAnchor="middle"
        fill="#FEF08A"
        fontSize="14"
        fontWeight="800"
        fontFamily="monospace"
      >
        {number}
      </text>
    </svg>
  );
}

const CHRISTMAS_FORTUNES = [
  {
    tag: 'QUÀ NOEL #01',
    title: 'An Lành & Ấm Áp Trọn Mùa Đông',
    message:
      'Ông Già Noel vừa gửi lời chúc tới bạn: Một mùa Giáng Sinh ấm áp, bình an và thật nhiều kỷ niệm đáng nhớ tại tiệc cưới của chúng mình!',
  },
  {
    tag: 'QUÀ NOEL #02',
    title: 'Tình Duyên Nở Rộ Như Đêm Tuyết Trắng',
    message:
      'Quẻ Hỷ Bắc Cực báo tin: Ai nhận được tất đỏ hôm nay sẽ sớm tìm thấy nửa kia hoàn hảo hoặc tình yêu thêm nồng nàn suốt năm mới!',
  },
  {
    tag: 'QUÀ NOEL #03',
    title: 'Tài Lộc Dồi Dào • Vạn Sự Như Ý',
    message:
      'Đàn tuần lộc mang đầy ắp tài lộc đến cửa nhà bạn! Đừng quên tới dự tiệc cưới cùng chúng mình để nhận thêm thật nhiều tiếng cười nhé!',
  },
  {
    tag: 'QUÀ NOEL #04',
    title: 'Bí Mật Tiệc Cưới Đêm Giáng Sinh',
    message:
      'Bí mật nhỏ: Cô dâu & chú rể đã chuẩn bị sẵn góc cây thông check-in cực lung linh cùng thực đơn tiệc tối ấm cúng đón chờ bạn!',
  },
];

/**
 * 1. FLYING SANTA & REINDEER SLEIGH CARRYING SURPRISE CHRISTMAS GIFT
 */
export function FlyingSantaSleigh({
  gallery,
  groomName,
  brideName,
  accent,
  previewMode = false,
}: {
  gallery: string[];
  groomName: string;
  brideName: string;
  accent: string;
  previewMode?: boolean;
}) {
  const [flightId, setFlightId] = useState(1);
  const [isFlying, setIsFlying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [caughtCount, setCaughtCount] = useState(0);

  const gifts = [
    {
      photo: gallery[0] || '/effects/christmas/bg-xmas-tree-lights.jpg',
      badge: 'QUÀ TỪ ÔNG GIÀ NOEL',
      title: 'Hộp Quà Giáng Sinh #01 • Khoảnh Khắc Ấm Áp',
      note: `Ho Ho Ho! Bạn vừa bắt được cỗ xe tuần lộc của ${groomName} & ${brideName}! Chúc bạn một mùa Noel an lành và hẹn gặp bạn trong đêm tiệc ấm áp!`,
    },
    {
      photo: gallery[2] || gallery[0] || '/effects/christmas/bg-xmas-golden-bokeh.jpg',
      badge: 'MÓN QUÀ TUẦN LỘC ĐỎ',
      title: 'Hộp Quà Giáng Sinh #02 • Ảnh Bí Mật Mùa Đông',
      note: 'Chú tuần lộc mũi đỏ Rudolph đã giấu tấm ảnh cưới siêu tình này trong túi quà — dành riêng cho vị khách nhanh tay nhất hôm nay!',
    },
    {
      photo: gallery[4] || gallery[1] || '/effects/christmas/bg-xmas-reindeer.jpg',
      badge: 'THƯ TỪ BẮC CỰC',
      title: 'Hộp Quà Giáng Sinh #03 • Lời Hẹn Ước Đêm Đông',
      note: '“Giữa trời đông giá lạnh, chỉ cần có em và anh thì mọi khoảnh khắc đều rực rỡ như ánh đèn Giáng Sinh.” Cảm ơn bạn đã chung vui!',
    },
  ];

  useEffect(() => {
    if (previewMode) return;
    const first = setTimeout(() => setIsFlying(true), 2800);
    const loop = setInterval(() => {
      setFlightId((n) => n + 1);
      setIsFlying(true);
    }, 21000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [previewMode]);

  if (previewMode) return null;

  const activeGift = gifts[caughtCount % gifts.length];

  const handleCatch = () => {
    setIsFlying(false);
    setCaughtCount((c) => c + 1);
    setModalOpen(true);
  };

  const summonSanta = () => {
    setModalOpen(false);
    setFlightId((n) => n + 1);
    setIsFlying(true);
  };

  return (
    <>
      <AnimatePresence>
        {isFlying && (
          <motion.button
            key={flightId}
            type="button"
            initial={{ x: '-32vw', y: '14vh', opacity: 0 }}
            animate={{
              x: '112vw',
              y: ['14vh', '9vh', '19vh', '12vh'],
              opacity: [0, 1, 1, 1, 0],
            }}
            exit={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 15.5, ease: 'linear' }}
            onAnimationComplete={() => setIsFlying(false)}
            onClick={handleCatch}
            className="fixed left-0 top-0 z-40 flex flex-col items-center cursor-pointer group focus:outline-none"
            aria-label="Chạm vào Ông Già Noel mở quà"
          >
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-[#7A1016]/90 px-3 py-0.5 text-[10px] font-bold text-amber-200 shadow-lg backdrop-blur-md group-hover:scale-110 transition">
              <Gift className="h-3 w-3 text-amber-300 animate-bounce" />
              Ho Ho Ho! Chạm nhận quà Noel
            </span>
            <SantaSleighArt className="h-16 w-auto sm:h-22" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick Summon Santa Floating Pill */}
      <button
        type="button"
        onClick={summonSanta}
        title="Gọi Ông Già Noel cưỡi tuần lộc thả quà!"
        className="fixed bottom-16 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-[#8B151B]/90 px-3.5 py-2 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-[#a11820]"
      >
        <Wand2 className="h-3.5 w-3.5 text-amber-300" />
        <span className="hidden sm:inline">Gọi Ông Già Noel</span>
      </button>

      {/* Christmas Surprise Gift Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] border-2 border-amber-300/80 bg-gradient-to-b from-[#4E0B10] via-[#6B1117] to-[#2B0709] p-6 text-center text-white shadow-[0_25px_80px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                {activeGift.badge}
              </span>

              <div className="mt-4 overflow-hidden rounded-2xl border-2 border-amber-200/75 shadow-2xl">
                <img
                  src={activeGift.photo}
                  alt={activeGift.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <h3 className="mt-4 font-serif-luxury text-2xl font-bold text-amber-200">
                {activeGift.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-rose-100/90">{activeGift.note}</p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={summonSanta}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-md hover:bg-amber-300 transition"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Gọi xe tuần lộc thả quà tiếp!
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                  style={{ borderColor: accent }}
                >
                  Xem tiếp thiệp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * 2. INTERACTIVE HANGING CHRISTMAS STOCKINGS LINE (CLICK ANY STOCKING TO PULL OUT A PHOTO!)
 */
export function InteractiveChristmasStockings({
  images,
  accent,
}: {
  images: string[];
  accent: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [shakeKey, setShakeKey] = useState(0);

  const safeImages = images.length > 0 ? images : ['/effects/christmas/bg-xmas-tree-lights.jpg'];
  const stockingColors = ['#B91C1C', '#14532D', '#991B1B', '#0F4C5C', '#A16207'];
  const stockingNotes = [
    'Tất Đỏ #01 • Lần đầu đón Giáng Sinh bên nhau',
    'Tất Thông #02 • Ly cacao nóng & lời hứa trăm năm',
    'Tất Nhung #03 • Đêm tuyết rơi lấp lánh ánh đèn',
    'Tất Bắc Cực #04 • Món quà tuyệt vời nhất là có em',
    'Tất Vàng Kim #05 • Chuông nhà thờ ngân vang ngày cưới',
  ];

  const handlePick = (idx: number) => {
    setSelectedIdx(idx);
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/35 bg-black/45 p-5 text-center text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-red-600/25 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Bell className="h-3.5 w-3.5" />
        DÂY VỚ / TẤT GIÁNG SINH TƯƠNG TÁC
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
        Chạm Từng Chiếc Tất Để Rút Ảnh Kỷ Niệm Bí Mật
      </h3>

      {/* Fairy-Light Rope Holding 5 Interactive Velvet Stockings */}
      <div className="relative mt-6 pt-3">
        <div className="pointer-events-none absolute inset-x-4 top-5 h-0.5 rounded-full bg-gradient-to-r from-amber-300/30 via-amber-300 to-amber-300/30" />
        <div className="relative flex items-start justify-around gap-1 sm:gap-3">
          {stockingColors.map((col, idx) => {
            const active = selectedIdx === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ rotate: [-6, 6, -4, 0], scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                animate={active ? { rotate: [0, -8, 8, -4, 0], y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.55 }}
                onClick={() => handlePick(idx)}
                className={`relative flex flex-col items-center focus:outline-none ${
                  active ? 'z-10' : 'opacity-85 hover:opacity-100'
                }`}
              >
                {/* Glowing Fairy Bulb on the Rope */}
                <span
                  className={`mb-1 h-2.5 w-2.5 rounded-full ${
                    active
                      ? 'bg-amber-300 shadow-[0_0_12px_4px_rgba(253,224,71,0.9)]'
                      : 'bg-amber-200/70 shadow-[0_0_6px_2px_rgba(253,224,71,0.5)]'
                  }`}
                />
                <VelvetStockingSvg color={col} number={`0${idx + 1}`} />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Revealed Photo Card Pulled From Selected Stocking */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedIdx}-${shakeKey}`}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="mx-auto mt-6 max-w-md overflow-hidden rounded-3xl border-2 border-amber-200/70 bg-black/50 shadow-2xl"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={safeImages[selectedIdx % safeImages.length]}
              alt={stockingNotes[selectedIdx]}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-left">
              <p className="font-script-wedding text-2xl text-amber-200 drop-shadow">
                {stockingNotes[selectedIdx]}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-amber-100/90">
            <span className="inline-flex items-center gap-1">
              <Snowflake className="h-3.5 w-3.5 text-sky-200" />
              Đang mở Tất Giáng Sinh #0{selectedIdx + 1}
            </span>
            <button
              type="button"
              onClick={() => handlePick((selectedIdx + 1) % 5)}
              className="rounded-full px-3 py-1 text-[10px] font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              Mở tất tiếp theo →
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * 3. REINDEER & SANTA SLEIGH FLYBY 3D PHOTO REVEAL STAGE
 */
export function ReindeerPhotoRevealStage({
  images,
  accent,
}: {
  images: string[];
  accent: string;
}) {
  const [idx, setIdx] = useState(0);
  const [swoopKey, setSwoopKey] = useState(0);
  const [swooping, setSwooping] = useState(false);

  const safeImages = images.length > 0 ? images : ['/effects/christmas/bg-xmas-reindeer.jpg'];

  const triggerSleigh = () => {
    if (swooping) return;
    setSwooping(true);
    setSwoopKey((k) => k + 1);
    setTimeout(() => setIdx((i) => (i + 1) % safeImages.length), 450);
    setTimeout(() => setSwooping(false), 1200);
  };

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-white/25 bg-black/45 p-5 text-center text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Sparkles className="h-3.5 w-3.5" />
        HIỆU ỨNG ĐẶC BIỆT • TUẦN LỘC CHẠY QUA LẬT ẢNH 3D
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold sm:text-3xl">
        Gọi Đàn Tuần Lộc Lướt Ngang Mở Khung Ảnh Tuyết
      </h3>

      <div
        className="relative mx-auto mt-6 max-w-md cursor-pointer"
        style={{ perspective: '1200px' }}
        onClick={triggerSleigh}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ rotateY: -80, opacity: 0, scale: 0.92 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: 80, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border-[4px] border-amber-200/80 shadow-2xl"
          >
            <img
              src={safeImages[idx]}
              alt={`Ảnh Noel ${idx + 1}`}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-left">
              <span className="font-script-wedding text-2xl text-amber-200">
                Merry Wedding Christmas
              </span>
              <Heart className="h-5 w-5 fill-red-500 text-red-400" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Santa & Reindeer Sleigh Streaking Across Frame */}
        <AnimatePresence>
          {swooping && (
            <motion.div
              key={swoopKey}
              initial={{ x: '-55%', y: '6%', opacity: 0 }}
              animate={{ x: '145%', y: ['6%', '-10%', '2%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 z-30 flex items-center"
            >
              <SantaSleighArt className="h-24 w-auto sm:h-28" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={triggerSleigh}
        className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
        style={{ backgroundColor: accent }}
      >
        <Sparkles className="h-4 w-4 text-amber-200" />
        Gọi Xe Tuần Lộc Lật Ảnh Tiếp Theo
      </button>
    </div>
  );
}

/**
 * 4. CHRISTMAS GIFT BOX UNDER GOLDEN PINE TREE (POPS SNOW + LUCKY NOEL WISHES)
 */
export function ChristmasGiftTreeBox({ accent }: { accent: string }) {
  const [opened, setOpened] = useState(false);
  const [idx, setIdx] = useState(0);
  const [burst, setBurst] = useState(0);

  const handleOpen = () => {
    setOpened(true);
    setBurst((b) => b + 1);
    setIdx((i) => (opened ? (i + 1) % CHRISTMAS_FORTUNES.length : 0));
  };

  const fortune = CHRISTMAS_FORTUNES[idx];

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/45 bg-black/48 p-6 text-center text-white shadow-2xl backdrop-blur-xl sm:p-9">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-red-600/25 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Gift className="h-3.5 w-3.5" />
        HỘP QUÀ DƯỚI CÂY THÔNG NOEL • BỐC QUẺ AN LÀNH
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold sm:text-3xl">
        Mở Quà Giáng Sinh Nhận Lời Chúc May Mắn!
      </h3>

      {/* Bursting Snowflakes & Golden Stars */}
      <AnimatePresence>
        {burst > 0 && (
          <div key={burst} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            {[
              { img: '/effects/tuyet-roi.png', dx: -110, dy: -140 },
              { img: '/effects/kim-tuyen.png', dx: 115, dy: -155 },
              { img: '/effects/tuyet-roi-frost.png', dx: 8, dy: -175 },
            ].map((p, i) => (
              <motion.img
                key={i}
                src={p.img}
                alt=""
                initial={{ x: 0, y: 20, scale: 0.3, opacity: 0 }}
                animate={{ x: p.dx, y: p.dy, scale: [0.3, 1.2, 0.85], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.9, delay: i * 0.08, ease: 'easeOut' }}
                className="absolute h-10 w-10 drop-shadow-[0_0_16px_rgba(253,224,71,0.85)]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {!opened ? (
        <div className="my-6 flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08, rotate: [-3, 3, -2, 0] }}
            whileTap={{ scale: 0.92 }}
            onClick={handleOpen}
            className="relative flex h-32 w-32 flex-col items-center justify-center rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-red-600 via-red-700 to-amber-600 text-white shadow-[0_0_55px_rgba(245,158,11,0.55)]"
          >
            <Gift className="h-12 w-12 text-amber-200 drop-shadow" />
            <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-widest">
              Mở Quà Noel
            </span>
          </motion.button>
          <p className="mt-3 text-xs text-rose-100/80">
            Chạm hộp quà đỏ dưới cây thông vàng để nhận lời chúc an lành từ cô dâu chú rể!
          </p>
        </div>
      ) : (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.86, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
          className="mx-auto mt-5 max-w-md rounded-2xl border border-amber-300/60 bg-white/10 p-5 backdrop-blur-md"
        >
          <span className="rounded-full bg-amber-400 px-3 py-0.5 font-mono text-[10px] font-black text-stone-950">
            {fortune.tag}
          </span>
          <h4 className="mt-3 font-serif-luxury text-xl font-bold text-amber-200">
            {fortune.title}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-rose-50/90">{fortune.message}</p>
          <button
            type="button"
            onClick={handleOpen}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white shadow-md transition hover:scale-105"
            style={{ backgroundColor: accent }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Rút Hộp Quà Giáng Sinh Khác
          </button>
        </motion.div>
      )}
    </div>
  );
}
