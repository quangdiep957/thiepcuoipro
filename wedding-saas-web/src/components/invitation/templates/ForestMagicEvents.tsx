'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, RefreshCw, Sparkles, Wand2, X } from 'lucide-react';

interface SecretMemory {
  photo: string;
  title: string;
  note: string;
  badge: string;
}

const LUCKY_FORTUNES = [
  {
    title: 'Quẻ Đại Cát • Duyên Lành Hội Ngộ',
    message:
      'Chúc mừng bạn vừa mở được Hộp Quà Sơn Lâm! Ai tới dự đám cưới hôm nay sẽ nhận lộc vui cả năm, tình duyên nở rộ như rừng xuân!',
    tag: 'LỘC HỶ #01',
  },
  {
    title: 'Quẻ Phát Tài • May Mắn Gõ Cửa',
    message:
      'Đàn bướm xanh Morpho mang tin vui: Công việc thăng hoa, tiền tài rủng rỉnh và sớm có những chuyến đi để đời trong năm nay!',
    tag: 'LỘC HỶ #02',
  },
  {
    title: 'Quẻ Viên Mãn • Hạnh Phúc Trọn Đời',
    message:
      'Cảm ơn bạn đã là một phần thanh xuân của chúng mình. Đừng quên chụp thật nhiều ảnh đẹp và nâng ly thật vui trong tiệc cưới nhé!',
    tag: 'LỘC HỶ #03',
  },
  {
    title: 'Quẻ Bí Mật • Bàn Tiệc VIP',
    message:
      'Bí mật nhỏ: Cô dâu & chú rể đã chuẩn bị sẵn một góc check-in cực xinh cùng những bản nhạc siêu chill chờ bạn tới quẩy hết mình!',
    tag: 'LỘC HỶ #04',
  },
];

/**
 * 1. FLYING GIFT MESSENGER (REAL WHITE OWL / BLUE MORPHO BUTTERFLY)
 * Periodically glides across the ENTIRE viewport carrying a glowing gift parcel.
 * Guests can tap/click the flying creature to catch it and pop open a joyful surprise photo & note!
 */
export function FlyingGiftMessenger({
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

  const secrets: SecretMemory[] = [
    {
      photo: gallery[0] || '/effects/forest/real/bg-stag-forest.jpg',
      title: 'Bí Mật #01: Khoảnh Khắc Rung Động',
      note: `Bạn vừa bắt được Chim Bồ Câu Trắng đưa thư của ${groomName} & ${brideName}! Chúc bạn một ngày ngập tràn niềm vui và nhớ diện thật đẹp tới chung vui nhé!`,
      badge: 'THƯ BÍ MẬT TỪ BỒ CÂU TRẮNG',
    },
    {
      photo: gallery[2] || gallery[0] || '/effects/forest/real/bg-waterfall-jade.jpg',
      title: 'Bí Mật #02: Ảnh Hậu Trường Ngọt Ngào',
      note: `Một tấm ảnh kỷ niệm cực tình được Bướm Xanh Morpho cất giấu trong rừng sâu, chỉ mở ra cho những vị khách nhanh tay nhất!`,
      badge: 'QUÀ TỪ BƯỚM XANH MORPHO',
    },
    {
      photo: gallery[4] || gallery[1] || '/effects/forest/real/bg-sunset-valley.jpg',
      title: 'Bí Mật #03: Lời Hẹn Ước Dưới Rừng Thông',
      note: `“Dù đi qua bao nhiêu ngọn núi, chỉ cần nắm tay nhau thì nơi đâu cũng là nhà.” Cảm ơn bạn đã tới chứng kiến ngày hạnh phúc của hai đứa!`,
      badge: 'KHO BÁU SƠN LÂM',
    },
  ];

  // Auto-launch a joyful messenger across the screen shortly after opening and periodically
  useEffect(() => {
    if (previewMode) return;
    const firstTimer = setTimeout(() => {
      setIsFlying(true);
    }, 3200);

    const loop = setInterval(() => {
      setFlightId((n) => n + 1);
      setIsFlying(true);
    }, 22000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(loop);
    };
  }, [previewMode]);

  if (previewMode) return null;

  const useOwl = flightId % 2 === 1;
  const activeSecret = secrets[caughtCount % secrets.length];

  const handleCatch = () => {
    setIsFlying(false);
    setCaughtCount((c) => c + 1);
    setModalOpen(true);
  };

  const triggerManualFlight = () => {
    setModalOpen(false);
    setFlightId((n) => n + 1);
    setIsFlying(true);
  };

  return (
    <>
      {/* Flying Interactive Messenger Across Screen */}
      <AnimatePresence>
        {isFlying && (
          <motion.button
            key={flightId}
            type="button"
            initial={{ x: '-22vw', y: useOwl ? '18vh' : '58vh', opacity: 0 }}
            animate={{
              x: '112vw',
              y: useOwl ? ['18vh', '12vh', '24vh', '16vh'] : ['58vh', '46vh', '62vh', '48vh'],
              opacity: [0, 1, 1, 1, 0],
            }}
            exit={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 15, ease: 'linear' }}
            onAnimationComplete={() => setIsFlying(false)}
            onClick={handleCatch}
            className="fixed left-0 top-0 z-40 flex flex-col items-center cursor-pointer group focus:outline-none"
            aria-label="Chạm vào chim để mở quà bí mật"
          >
            {/* Floating Callout Pill */}
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-stone-950/85 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 shadow-lg backdrop-blur-md group-hover:scale-110 transition">
              <Gift className="h-3 w-3 text-amber-300 animate-bounce" />
              Chạm mở quà!
            </span>

            {/* Real Bird / Real Butterfly Carrying Glowing Golden Envelope */}
            <div className="relative flex flex-col items-center">
              <img
                src={
                  useOwl
                    ? '/effects/forest/real/dove-white-flight.webp'
                    : '/effects/forest/real/dove-white-front.webp'
                }
                alt="Chim bồ câu trắng đưa thư"
                className={`${
                  useOwl ? 'h-16 sm:h-20' : 'h-16 sm:h-20'
                } w-auto drop-shadow-[0_10px_22px_rgba(255,255,255,0.55)]`}
              />
              {/* Dangling Glowing Golden Gift Box Underneath */}
              <span className="-mt-2 inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-amber-200 bg-gradient-to-br from-amber-400 to-rose-600 text-white shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-bounce">
                <Gift className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Subtle Floating Button to Summon Flying Gift Dove Anytime */}
      <button
        type="button"
        onClick={triggerManualFlight}
        title="Gọi Chim Bồ Câu Trắng bay qua mang quà bí mật"
        className="fixed bottom-16 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-stone-950/80 px-3.5 py-2 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-stone-900"
      >
        <Wand2 className="h-3.5 w-3.5 text-amber-300" />
        <span className="hidden sm:inline">Gọi bồ câu mang quà</span>
      </button>

      {/* SURPRISE GIFT / SECRET PHOTO MODAL */}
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
              initial={{ opacity: 0, scale: 0.72, rotate: -4, y: 30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] border-2 border-amber-300/70 bg-gradient-to-b from-[#0E2A20] via-[#13382B] to-[#0B2019] p-6 text-center text-white shadow-[0_25px_80px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                aria-label="Đóng quà"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Fluttering Real Butterflies Decorating Modal */}
              <img
                src="/effects/forest/real/morpho-butterfly.webp"
                alt=""
                className="butterfly-wing-3d pointer-events-none absolute -left-2 top-5 h-10 w-auto opacity-90"
              />
              <img
                src="/effects/forest/real/golden-butterfly.webp"
                alt=""
                className="butterfly-wing-3d pointer-events-none absolute right-12 top-10 h-8 w-auto opacity-90"
              />

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                {activeSecret.badge}
              </span>

              <div className="mt-4 overflow-hidden rounded-2xl border-2 border-amber-200/70 shadow-2xl">
                <img
                  src={activeSecret.photo}
                  alt={activeSecret.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <h3 className="mt-4 font-serif-luxury text-2xl font-bold text-amber-200">
                {activeSecret.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-emerald-100/90">
                {activeSecret.note}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={triggerManualFlight}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-md hover:bg-amber-300 transition"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Thả chim mang quà tiếp!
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
 * 2. BIRD-FLYBY PHOTO UNVEIL STAGE
 * Tap "Gọi Chim Bay Qua Mở Ảnh" -> a real photographic Swallow / Alpine Swift swoops
 * right across the stage and flips open the next secret wedding photograph in 3D!
 */
export function BirdFlybyPhotoStage({
  images,
  accent,
}: {
  images: string[];
  accent: string;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [swoopKey, setSwoopKey] = useState(0);
  const [isSwooping, setIsSwooping] = useState(false);

  const safeImages = images.length > 0 ? images : ['/effects/forest/real/bg-stag-forest.jpg'];
  const captions = [
    'Ánh nắng đầu tiên xuyên qua rừng thông',
    'Nắm tay đi qua mọi ngọn núi',
    'Nụ cười rạng rỡ giữa thiên nhiên',
    'Kỷ niệm ngọt ngào không thể quên',
    'Chuyện tình dưới tán cây xanh',
    'Mãi bên nhau trọn kiếp này',
  ];

  const triggerBirdReveal = () => {
    if (isSwooping) return;
    setIsSwooping(true);
    setSwoopKey((k) => k + 1);
    // Flip the photo right at the midpoint when the real bird crosses center!
    setTimeout(() => {
      setPhotoIdx((i) => (i + 1) % safeImages.length);
    }, 460);
    setTimeout(() => {
      setIsSwooping(false);
    }, 1150);
  };

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-white/25 bg-black/40 p-5 text-center text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Sparkles className="h-3.5 w-3.5" />
        HIỆU ỨNG ĐẶC BIỆT • BỒ CÂU TRẮNG BAY MỞ ẢNH 3D
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
        Chạm Để Bồ Câu Trắng Bay Qua Lật Ảnh Mới
      </h3>
      <p className="mt-1 text-xs text-emerald-100/80">
        Mỗi lần chạm nút bên dưới, một chú chim bồ câu trắng thật sẽ sải cánh lướt ngang khung hình
        và lật mở một khoảnh khắc bí mật!
      </p>

      {/* Interactive 3D Flip Frame + Swooping Real Bird */}
      <div
        className="relative mx-auto mt-6 max-w-md cursor-pointer"
        style={{ perspective: '1200px' }}
        onClick={triggerBirdReveal}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={photoIdx}
            initial={{ rotateY: -78, opacity: 0, scale: 0.92 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: 78, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border-[4px] border-amber-200/75 bg-stone-900 shadow-2xl"
          >
            <img
              src={safeImages[photoIdx]}
              alt={`Khoảnh khắc ${photoIdx + 1}`}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-left">
              <div>
                <p className="font-script-wedding text-2xl text-amber-200 drop-shadow">
                  {captions[photoIdx % captions.length]}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/75">
                  ẢNH BÍ MẬT {String(photoIdx + 1).padStart(2, '0')} / {String(safeImages.length).padStart(2, '0')}
                </p>
              </div>
              <Heart className="h-5 w-5 fill-amber-300 text-amber-300" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Swooping Real Bird Crossing Right Over the Photo! */}
        <AnimatePresence>
          {isSwooping && (
            <motion.div
              key={swoopKey}
              initial={{ x: '-45%', y: '10%', scale: 0.85, rotate: -10, opacity: 0 }}
              animate={{
                x: '145%',
                y: ['10%', '-12%', '4%'],
                scale: [0.85, 1.25, 0.95],
                rotate: [-10, 6, 14],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 1.05, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 z-30 flex items-center"
            >
              <img
                src={
                  swoopKey % 2 === 0
                    ? '/effects/forest/real/dove-white-flight.webp'
                    : '/effects/forest/real/dove-white-front.webp'
                }
                alt="Chim bồ câu trắng sải cánh"
                className="h-28 w-auto drop-shadow-[0_14px_26px_rgba(255,255,255,0.65)] sm:h-36"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={triggerBirdReveal}
        className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
        style={{ backgroundColor: accent }}
      >
        <Sparkles className="h-4 w-4 text-amber-200" />
        Gọi Bồ Câu Trắng Mở Ảnh Tiếp Theo
      </button>
    </div>
  );
}

/**
 * 3. ENCHANTED FOREST GIFT BOX (RELEASES REAL 3D BUTTERFLIES + LUCKY WEDDING FORTUNES!)
 */
export function EnchantedForestGiftBox({ accent }: { accent: string }) {
  const [opened, setOpened] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const handleOpenGift = () => {
    setOpened(true);
    setBurstKey((k) => k + 1);
    setFortuneIdx((i) => (opened ? (i + 1) % LUCKY_FORTUNES.length : 0));
  };

  const fortune = LUCKY_FORTUNES[fortuneIdx];

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/40 bg-black/45 p-6 text-center text-white shadow-2xl backdrop-blur-xl sm:p-9">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Gift className="h-3.5 w-3.5" />
        HỘP QUÀ RỪNG XANH • BỐC QUẺ HỶ VUI TƯƠI
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold sm:text-3xl">
        Mở Hộp Quà Thả Đàn Bướm &amp; Nhận Lộc Hỷ!
      </h3>

      {/* Released Real Butterflies Bursting Upward When Opened */}
      <AnimatePresence>
        {burstKey > 0 && (
          <div
            key={burstKey}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
          >
            {[
              { img: '/effects/forest/real/morpho-butterfly.webp', dx: -120, dy: -160, delay: 0 },
              { img: '/effects/forest/real/monarch-butterfly.webp', dx: 115, dy: -175, delay: 0.08 },
              { img: '/effects/forest/real/golden-butterfly.webp', dx: 12, dy: -190, delay: 0.14 },
            ].map((b, idx) => (
              <motion.img
                key={idx}
                src={b.img}
                alt=""
                initial={{ x: 0, y: 20, scale: 0.3, opacity: 0 }}
                animate={{ x: b.dx, y: b.dy, scale: [0.3, 1.15, 0.9], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.1, delay: b.delay, ease: 'easeOut' }}
                className="butterfly-wing-3d absolute h-12 w-auto drop-shadow-[0_8px_16px_rgba(253,224,71,0.7)]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {!opened ? (
        <div className="my-6 flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08, rotate: [-2, 2, -2, 0] }}
            whileTap={{ scale: 0.92 }}
            onClick={handleOpenGift}
            className="relative flex h-32 w-32 flex-col items-center justify-center rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-400 via-amber-500 to-rose-600 text-white shadow-[0_0_50px_rgba(251,191,36,0.55)]"
          >
            <img
              src="/effects/forest/real/morpho-butterfly.webp"
              alt=""
              className="butterfly-wing-3d absolute -right-5 -top-5 h-10 w-auto drop-shadow-lg"
            />
            <Gift className="h-12 w-12 drop-shadow" />
            <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-widest">
              Bấm Mở Quà
            </span>
          </motion.button>
          <p className="mt-3 text-xs text-emerald-100/80">
            Chạm vào hộp quà để đàn bướm bay lên và nhận lời chúc may mắn từ cô dâu chú rể!
          </p>
        </div>
      ) : (
        <motion.div
          key={fortuneIdx}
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
          <p className="mt-2 text-xs leading-relaxed text-emerald-50/90">{fortune.message}</p>
          <button
            type="button"
            onClick={handleOpenGift}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white shadow-md transition hover:scale-105"
            style={{ backgroundColor: accent }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Mở Hộp Quà &amp; Thả Bướm Lần Nữa
          </button>
        </motion.div>
      )}
    </div>
  );
}
