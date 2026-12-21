'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Heart,
  Layers,
  LayoutGrid,
  Pause,
  Play,
  X,
} from 'lucide-react';

export type GalleryViewMode = 'editorial' | 'polaroid' | 'slideshow';

interface Props {
  images: string[];
  roundedClass?: string;
  defaultMode?: GalleryViewMode;
  accentColor?: string;
}

const POLAROID_ROTATIONS = [-2.5, 2, -1.5, 2.5, -2, 1.5];
const CAPTION_NOTES = [
  'Khoảnh khắc hạnh phúc',
  'Mãi bên nhau nhé',
  'Ngày chung đôi',
  'Kỷ niệm ngọt ngào',
  'Tình yêu vĩnh cửu',
  'Hành trình mới',
];

export function GalleryLightbox({
  images,
  roundedClass = 'rounded-2xl',
  defaultMode = 'editorial',
  accentColor = '#8B1E24',
}: Props) {
  const [mode, setMode] = useState<GalleryViewMode>(defaultMode);
  const [deckIndex, setDeckIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Auto-advance cinematic slideshow
  useEffect(() => {
    if (mode !== 'slideshow' || !autoPlay || !images || images.length < 2) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % images.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [mode, autoPlay, images]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + images.length) % images.length));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, images.length]);

  if (!images || images.length === 0) return null;

  const prevLightbox = () =>
    setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + images.length) % images.length));
  const nextLightbox = () =>
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % images.length));

  const nextDeck = () => setDeckIndex((i) => (i + 1) % images.length);
  const prevDeck = () => setDeckIndex((i) => (i - 1 + images.length) % images.length);

  const modes: Array<{ key: GalleryViewMode; label: string; icon: React.ReactNode }> = [
    { key: 'editorial', label: 'Nghệ Thuật', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
    { key: 'polaroid', label: 'Lật Ảnh', icon: <Layers className="h-3.5 w-3.5" /> },
    { key: 'slideshow', label: 'Trình Chiếu', icon: <Film className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-5">
      {/* Interactive Mode Switcher Pill */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-stone-300/60 bg-white/90 p-1 text-stone-700 shadow-sm backdrop-blur-md">
          {modes.map((m) => {
            const active = mode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMode(m.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'text-white shadow-xs'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
                style={active ? { backgroundColor: accentColor } : undefined}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: EDITORIAL MAGAZINE BENTO COLLAGE */}
      {mode === 'editorial' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
          {images.map((url, idx) => {
            // Dynamic asymmetric editorial spans for visual rhythm
            let spanClass = 'col-span-1 aspect-[3/4] sm:col-span-2';
            if (idx === 0) {
              spanClass = 'col-span-2 aspect-[4/3] sm:col-span-4 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]';
            } else if (idx === 1 || idx === 2) {
              spanClass = 'col-span-1 aspect-[4/5] sm:col-span-2';
            } else if (idx === 3) {
              spanClass = 'col-span-2 aspect-[16/10] sm:col-span-3 sm:aspect-[4/3]';
            } else if (idx === 4) {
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
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-stone-200 shadow-md ring-1 ring-black/10 ${roundedClass} ${spanClass}`}
              >
                <img
                  src={url}
                  alt={`Ảnh cưới ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 opacity-70 transition group-hover:opacity-90" />

                {/* Corner Index Badge */}
                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white/95 backdrop-blur-xs">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Expand Icon on Hover */}
                <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-stone-900 opacity-0 shadow-sm transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>

                {/* Editorial Caption on Lead Photo */}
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

      {/* MODE 2: INTERACTIVE 3D POLAROID CARD STACK */}
      {mode === 'polaroid' && (
        <div className="mx-auto max-w-sm py-3">
          <div className="relative mx-auto h-[440px] w-full sm:h-[470px]">
            {/* Stacked Background Polaroid Cards */}
            {[2, 1].map((offset) => {
              if (images.length <= offset) return null;
              const bgIdx = (deckIndex + offset) % images.length;
              const angle = offset === 1 ? 4.5 : -5;
              return (
                <div
                  key={`bg-${bgIdx}-${offset}`}
                  onClick={nextDeck}
                  style={{
                    transform: `rotate(${angle}deg) translateY(${offset * 6}px) scale(${1 - offset * 0.04})`,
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
                initial={{ opacity: 0, x: 45, rotate: 5, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: POLAROID_ROTATIONS[deckIndex % POLAROID_ROTATIONS.length] * 0.35,
                  scale: 1,
                }}
                exit={{ opacity: 0, x: -65, rotate: -7, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_e, info) => {
                  if (info.offset.x < -55) nextDeck();
                  if (info.offset.x > 55) prevDeck();
                }}
                className="absolute inset-0 cursor-grab rounded-3xl border border-stone-200 bg-white p-3.5 pb-16 text-stone-900 shadow-2xl active:cursor-grabbing"
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src={images[deckIndex]}
                    alt={`Ảnh cưới ${deckIndex + 1}`}
                    className="h-full w-full select-none object-cover pointer-events-none"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(deckIndex)}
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

          {/* Deck Controls */}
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
              Vuốt hoặc bấm để lật ảnh ({deckIndex + 1}/{images.length})
            </span>
            <button
              type="button"
              onClick={nextDeck}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: accentColor }}
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: CINEMATIC KEN-BURNS SLIDESHOW + FILMSTRIP */}
      {mode === 'slideshow' && (
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-950 shadow-xl sm:aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.img
                key={slideIndex}
                src={images[slideIndex]}
                alt={`Trình chiếu ảnh cưới ${slideIndex + 1}`}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                onClick={() => setLightboxIndex(slideIndex)}
                className="h-full w-full cursor-pointer object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

            {/* Top Controls */}
            <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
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
                  onClick={() => setLightboxIndex(slideIndex)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs hover:bg-black/75"
                  aria-label="Phóng to"
                >
                  <Expand className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Prev/Next Arrows */}
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-xs hover:bg-black/70"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-xs hover:bg-black/70"
              aria-label="Ảnh sau"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 text-left text-white">
              <p className="font-script-wedding text-2xl drop-shadow-sm">
                {CAPTION_NOTES[slideIndex % CAPTION_NOTES.length]}
              </p>
            </div>
          </div>

          {/* Thumbnail Filmstrip Scrubber */}
          <div className="flex gap-2 overflow-x-auto pb-1">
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
                    ? 'scale-105 border-white shadow-md ring-2'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                style={
                  slideIndex === idx
                    ? { borderColor: accentColor, boxShadow: `0 0 0 2px ${accentColor}40` }
                    : undefined
                }
              >
                <img src={url} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* LUXURY FULL-SCREEN LIGHTBOX WITH SWIPE + THUMBNAILS */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="flex w-full max-w-4xl items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="rounded-full bg-white/15 px-3.5 py-1 font-mono text-xs font-semibold">
                {lightboxIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
                aria-label="Đóng ảnh"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Swipable Image */}
            <div
              className="relative flex flex-1 items-center justify-center w-full max-w-5xl py-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={prevLightbox}
                className="absolute left-1 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/30 sm:left-3"
                aria-label="Ảnh trước"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.img
                key={lightboxIndex}
                src={images[lightboxIndex]}
                alt={`Ảnh cưới ${lightboxIndex + 1}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_e, info) => {
                  if (info.offset.x < -60) nextLightbox();
                  if (info.offset.x > 60) prevLightbox();
                }}
                className="max-h-[72dvh] max-w-full rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={nextLightbox}
                className="absolute right-1 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/30 sm:right-3"
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Bottom Filmstrip */}
            <div
              className="flex max-w-full gap-2 overflow-x-auto pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((url, idx) => (
                <button
                  key={`lb-thumb-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`h-12 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    lightboxIndex === idx ? 'border-white opacity-100 scale-105' : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
