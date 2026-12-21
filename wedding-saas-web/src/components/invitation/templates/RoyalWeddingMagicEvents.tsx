'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Gift, Heart, RefreshCw, Sparkles, Wand2, X } from 'lucide-react';

/**
 * Real Photographic Pure White Wedding Dove Cutout with Warm Champagne Glow
 */
export function WeddingDovePairArt({ className = 'h-20 w-auto' }: { className?: string }) {
  return (
    <img
      src="/effects/forest/real/dove-white-flight.webp"
      alt="Đôi chim bồ câu trắng lễ cưới"
      draggable={false}
      className={`select-none object-contain ${className}`}
      style={{ filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.5))' }}
    />
  );
}

const WEDDING_KEEPSAKE_MEDALLIONS = [
  {
    thumb: '/effects/royal-wedding/keepsake-rings.jpg',
    label: 'Nhẫn Cưới #01',
    note: 'Nhẫn Kim Cương #01 • Lời hẹn ước gắn kết trọn đời',
    ring: '#F5D076',
  },
  {
    thumb: '/effects/royal-wedding/keepsake-bouquet.jpg',
    label: 'Hoa Cưới #02',
    note: 'Bó Hoa Cầm Tay #02 • Khoảnh khắc rạng ngời tiến vào lễ đường',
    ring: '#FDA4AF',
  },
  {
    thumb: '/effects/royal-wedding/keepsake-champagne.jpg',
    label: 'Champagne #03',
    note: 'Ly Rượu Giao Bôi #03 • Nâng ly chúc phúc cho tình yêu viên mãn',
    ring: '#FDE047',
  },
  {
    thumb: '/effects/royal-wedding/keepsake-cake.jpg',
    label: 'Bánh Cưới #04',
    note: 'Bánh Cưới Hoàng Gia #04 • Vị ngọt hạnh phúc ngày chung đôi',
    ring: '#FBBF24',
  },
  {
    thumb: '/effects/royal-wedding/keepsake-arch.jpg',
    label: 'Lễ Đường #05',
    note: 'Cổng Hoa Lễ Đường #05 • Nơi hai gia đình sum vầy chung vui',
    ring: '#FB7185',
  },
];

const ROYAL_WEDDING_FORTUNES = [
  {
    tag: 'QUẺ HỶ #01 • SONG HỶ LÂM MÔN',
    title: 'Trăm Năm Hạnh Phúc • Vạn Sự Cát Tường',
    message:
      'Quẻ Hỷ Hoàng Gia báo tin lành: Niềm vui ngày cưới hôm nay sẽ lan tỏa may mắn, bình an và thật nhiều tiếng cười tới gia đình bạn suốt cả năm!',
  },
  {
    tag: 'QUẺ HỶ #02 • DUYÊN LÀNH ĐƠM HOA',
    title: 'Tình Duyên Rực Rỡ • Yêu Thương Trọn Vẹn',
    message:
      'Ai mở được hộp hỷ này sẽ sớm đón tin vui tình cảm hoặc tình yêu thêm nồng nàn, gắn bó bền chặt như đôi uyên ương hôm nay!',
  },
  {
    tag: 'QUẺ HỶ #03 • PHÚC LỘC SONG TOÀN',
    title: 'Tài Lộc Dồi Dào • Công Danh Thuận Lợi',
    message:
      'Đôi chim bồ câu trắng mang cát tường đến cửa nhà bạn! Đừng quên tới dự tiệc cưới cùng chúng mình để nâng ly chúc mừng và lưu giữ kỷ niệm đẹp nhé!',
  },
  {
    tag: 'QUẺ HỶ #04 • BÍ MẬT TIỆC CƯỚI',
    title: 'Góc Check-In Hoa Tươi & Thực Đơn 5 Sao',
    message:
      'Bí mật nhỏ từ cô dâu & chú rể: Sảnh tiệc đã chuẩn bị sẵn cổng hoa tươi lộng lẫy cùng photobooth lấy ảnh liền đón chờ bạn tới chung vui!',
  },
];

/**
 * 1. FLYING WHITE WEDDING DOVE CARRYING SURPRISE ROYAL INVITATION GIFT
 */
export function FlyingWeddingDovesMessenger({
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
      photo: gallery[0] || '/effects/royal-wedding/bg-crimson-ballroom.jpg',
      badge: 'THIỆP HỶ TỪ ĐÔI BỒ CÂU TRẮNG',
      title: 'Khoảnh Khắc Hạnh Phúc #01 • Ngày Chung Đôi',
      note: `Đôi chim bồ câu trắng của ${groomName} & ${brideName} vừa trao tới bạn tấm ảnh cưới đặc biệt! Cảm ơn bạn đã ghé thăm và chung vui cùng hai gia đình!`,
    },
    {
      photo: gallery[2] || gallery[0] || '/effects/royal-wedding/bg-ivory-cathedral.jpg',
      badge: 'KỶ NIỆM BÍ MẬT LỄ ĐƯỜNG',
      title: 'Khoảnh Khắc Hạnh Phúc #02 • Lời Hứa Trăm Năm',
      note: '“Hạnh phúc lớn nhất đời người là tìm thấy một bàn tay để nắm chặt đi qua mọi mùa hoa nở.” Hẹn gặp bạn tại tiệc cưới của chúng mình nhé!',
    },
    {
      photo: gallery[4] || gallery[1] || '/effects/royal-wedding/bg-blush-garden.jpg',
      badge: 'LỜI NHẮN TỪ CÔ DÂU & CHÚ RỂ',
      title: 'Khoảnh Khắc Hạnh Phúc #03 • Trọn Đời Bên Nhau',
      note: 'Sự hiện diện và lời chúc phúc của bạn là món quà cưới quý giá nhất làm trọn vẹn ngày trọng đại của chúng mình!',
    },
  ];

  useEffect(() => {
    if (previewMode) return;
    const first = setTimeout(() => setIsFlying(true), 2600);
    const loop = setInterval(() => {
      setFlightId((n) => n + 1);
      setIsFlying(true);
    }, 20000);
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

  const summonDoves = () => {
    setModalOpen(false);
    setFlightId((n) => n + 1);
    setIsFlying(true);
  };

  const modalNode =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                className="fixed inset-0 z-[9999] overflow-y-auto bg-black/75 p-4 backdrop-blur-md"
              >
                <div className="flex min-h-full items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.78, y: 28 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88, y: 20 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-md overflow-hidden rounded-[2rem] border-2 border-amber-300/80 bg-gradient-to-b from-[#4E0D14] via-[#6E1620] to-[#2B070B] p-6 text-center text-white shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
                  >
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                      aria-label="Đóng"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.24em] text-amber-200">
                      <Crown className="h-3.5 w-3.5" />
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
                        onClick={summonDoves}
                        className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-stone-950 shadow-md transition hover:bg-amber-300"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Gọi đôi bồ câu thả quà tiếp!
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
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <AnimatePresence>
        {isFlying && (
          <motion.button
            key={flightId}
            type="button"
            initial={{ x: '-30vw', y: '15vh', opacity: 0 }}
            animate={{
              x: '112vw',
              y: ['15vh', '9vh', '19vh', '12vh'],
              opacity: [0, 1, 1, 1, 0],
            }}
            exit={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 15, ease: 'linear' }}
            onAnimationComplete={() => setIsFlying(false)}
            onClick={handleCatch}
            className="group fixed left-0 top-0 z-40 flex cursor-pointer flex-col items-center focus:outline-none"
            aria-label="Chạm vào chim bồ câu trắng mở ảnh bí mật"
          >
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-[#7A1420]/90 px-3 py-0.5 text-[10px] font-bold text-amber-200 shadow-lg backdrop-blur-md transition group-hover:scale-110">
              <Heart className="h-3 w-3 animate-bounce fill-amber-300 text-amber-300" />
              Bồ câu mang tin hỷ • Chạm mở quà!
            </span>
            <WeddingDovePairArt className="h-24 w-auto sm:h-32" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick Summon Doves Floating Pill */}
      <button
        type="button"
        onClick={summonDoves}
        title="Gọi đôi chim bồ câu trắng mang ảnh cưới bí mật!"
        className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-[#7A1420]/90 px-3.5 py-2 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-[#931826]"
      >
        <Wand2 className="h-3.5 w-3.5 text-amber-300" />
        <span className="hidden sm:inline">Gọi Đôi Bồ Câu</span>
      </button>

      {modalNode}
    </>
  );
}

/**
 * 2. INTERACTIVE 5 LUXURY WEDDING KEEPSAKES RIBBON (CLICK TO REVEAL SECRET PHOTO)
 */
export function InteractiveWeddingKeepsakes({
  images,
  accent,
}: {
  images: string[];
  accent: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [shakeKey, setShakeKey] = useState(0);

  const safeImages = images.length > 0 ? images : ['/effects/royal-wedding/bg-crimson-ballroom.jpg'];

  const handlePick = (idx: number) => {
    setSelectedIdx(idx);
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/35 bg-black/45 p-5 text-center text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Crown className="h-3.5 w-3.5" />
        5 KỶ VẬT HÔN LỄ HOÀNG GIA TƯƠNG TÁC
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
        Chạm Từng Kỷ Vật Cưới Để Mở Khóa Khoảnh Khắc Bí Mật
      </h3>

      {/* Shimmering Golden Pearl Ribbon Holding 5 Real Wedding Keepsakes */}
      <div className="relative mt-6 pt-3">
        <div className="pointer-events-none absolute inset-x-4 top-5 h-0.5 rounded-full bg-gradient-to-r from-amber-300/25 via-amber-300 to-amber-300/25" />
        <div className="relative flex items-start justify-around gap-2 sm:gap-4">
          {WEDDING_KEEPSAKE_MEDALLIONS.map((item, idx) => {
            const active = selectedIdx === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ rotate: [-5, 5, -2, 0], scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                animate={active ? { rotate: [0, -6, 6, -2, 0], y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => handlePick(idx)}
                className={`relative flex flex-col items-center focus:outline-none ${
                  active ? 'z-10' : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    active
                      ? 'bg-amber-300 shadow-[0_0_12px_4px_rgba(253,224,71,0.9)]'
                      : 'bg-amber-200/70 shadow-[0_0_6px_2px_rgba(253,224,71,0.45)]'
                  }`}
                />
                <span className="h-3 w-0.5 bg-amber-300/80" />
                <div
                  className={`h-16 w-14 overflow-hidden rounded-2xl border-2 bg-stone-900 shadow-xl sm:h-24 sm:w-20 ${
                    active ? 'ring-2 ring-amber-300' : ''
                  }`}
                  style={{ borderColor: active ? '#FDE047' : item.ring }}
                >
                  <img
                    src={item.thumb}
                    alt={item.label}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-1.5 font-mono text-[9px] font-bold text-amber-200">
                  0{idx + 1}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Revealed Photo Card */}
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
              alt={WEDDING_KEEPSAKE_MEDALLIONS[selectedIdx].note}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-left">
              <p className="font-script-wedding text-2xl text-amber-200 drop-shadow">
                {WEDDING_KEEPSAKE_MEDALLIONS[selectedIdx].note}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-amber-100/90">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Đang mở {WEDDING_KEEPSAKE_MEDALLIONS[selectedIdx].label}
            </span>
            <button
              type="button"
              onClick={() => handlePick((selectedIdx + 1) % WEDDING_KEEPSAKE_MEDALLIONS.length)}
              className="rounded-full px-3 py-1 text-[10px] font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              Mở kỷ vật tiếp theo →
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * 3. WHITE WEDDING DOVES FLYBY 3D PHOTO REVEAL STAGE
 */
export function DoveFlybyWeddingPhotoStage({
  images,
  accent,
}: {
  images: string[];
  accent: string;
}) {
  const [idx, setIdx] = useState(0);
  const [swoopKey, setSwoopKey] = useState(0);
  const [swooping, setSwooping] = useState(false);

  const safeImages = images.length > 0 ? images : ['/effects/royal-wedding/bg-ivory-cathedral.jpg'];

  const triggerDoves = () => {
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
        HIỆU ỨNG ĐẶC BIỆT • BỒ CÂU TRẮNG LƯỚT LẬT ẢNH 3D
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold sm:text-3xl">
        Chạm Gọi Đôi Chim Bồ Câu Lật Khung Ảnh Lễ Đường
      </h3>

      <div
        className="relative mx-auto mt-6 max-w-md cursor-pointer"
        style={{ perspective: '1200px' }}
        onClick={triggerDoves}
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
              alt={`Ảnh cưới lễ đường ${idx + 1}`}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-left">
              <span className="font-script-wedding text-2xl text-amber-200">
                Trăm Năm Hạnh Phúc
              </span>
              <Heart className="h-5 w-5 fill-rose-500 text-rose-400" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* White Wedding Dove Streaking Across Frame */}
        <AnimatePresence>
          {swooping && (
            <motion.div
              key={swoopKey}
              initial={{ x: '-55%', y: '8%', opacity: 0 }}
              animate={{ x: '145%', y: ['8%', '-12%', '4%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 z-30 flex items-center"
            >
              <WeddingDovePairArt className="h-32 w-auto sm:h-40" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={triggerDoves}
        className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
        style={{ backgroundColor: accent }}
      >
        <Sparkles className="h-4 w-4 text-amber-200" />
        Gọi Bồ Câu Lật Ảnh Cưới Tiếp Theo
      </button>
    </div>
  );
}

/**
 * 4. ROYAL SONG HỶ WEDDING WISH BOX (BURSTS PETALS & GOLD SPARKLES)
 */
export function RoyalWeddingWishBox({ accent }: { accent: string }) {
  const [opened, setOpened] = useState(false);
  const [idx, setIdx] = useState(0);
  const [burst, setBurst] = useState(0);

  const handleOpen = () => {
    setOpened(true);
    setBurst((b) => b + 1);
    setIdx((i) => (opened ? (i + 1) % ROYAL_WEDDING_FORTUNES.length : 0));
  };

  const fortune = ROYAL_WEDDING_FORTUNES[idx];

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/45 bg-black/48 p-6 text-center text-white shadow-2xl backdrop-blur-xl sm:p-9">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-200">
        <Gift className="h-3.5 w-3.5" />
        HỘP HỶ SONG HỶ • BỐC QUẺ MAY MẮN NGÀY CƯỚI
      </span>
      <h3 className="mt-2 font-serif-luxury text-2xl font-bold sm:text-3xl">
        Mở Hộp Quà Hỷ Nhận Lời Chúc Cát Tường!
      </h3>

      {/* Bursting Rose Petals & Golden Sparkles */}
      <AnimatePresence>
        {burst > 0 && (
          <div key={burst} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            {[
              { img: '/effects/hoa-dao.png', dx: -110, dy: -140 },
              { img: '/effects/kim-tuyen.png', dx: 115, dy: -155 },
              { img: '/effects/trai-tim.png', dx: 8, dy: -175 },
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
            className="relative flex h-32 w-32 flex-col items-center justify-center rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-[#9E1C25] via-[#7A1018] to-[#B68132] text-white shadow-[0_0_55px_rgba(245,158,11,0.55)]"
          >
            <span className="font-display-heritage text-4xl font-bold text-amber-200 drop-shadow">
              囍
            </span>
            <span className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-100">
              Mở Hộp Hỷ
            </span>
          </motion.button>
          <p className="mt-3 text-xs text-rose-100/80">
            Chạm hộp Song Hỷ ánh kim để rút quẻ cát tường &amp; nhận lời chúc từ cô dâu chú rể!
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
            Rút Quẻ Hỷ Khác
          </button>
        </motion.div>
      )}
    </div>
  );
}
