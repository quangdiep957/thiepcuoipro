'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Crown,
  Film,
  Flower2,
  Globe,
  Heart,
  Leaf,
  MailOpen,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { DynamicThemePreset, TemplateOrnament } from '@/lib/templateCatalog100';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from './CountdownTimer';
import { ExtraDynamicHeroBanner } from './DynamicHeroBanners';
import { GalleryLightbox } from './GalleryLightbox';
import { GiftQrSection } from './GiftQrModal';
import { RsvpAndWishesSection } from './RsvpAndWishesSection';
import {
  ArtDecoCorners,
  BaroqueCorners,
  BotanicalCornerLeaves,
  ImperialCorners,
  LoveDaysBadge,
  MonogramCrest,
  OrnamentalFlourish,
  WaveSectionDivider,
} from './TemplateOrnaments';
import { WeddingMonthCalendar } from './WeddingMonthCalendar';
import { TemplateProps } from './templates/WaxSealRedTemplate';

function OrnamentBadge({
  ornament,
  color,
}: {
  ornament: TemplateOrnament;
  color: string;
}) {
  switch (ornament) {
    case 'song-hy':
      return (
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 font-display-heritage text-2xl font-bold"
          style={{ borderColor: color, color }}
        >
          囍
        </span>
      );
    case 'crown':
      return <Crown className="mx-auto h-7 w-7" style={{ color }} />;
    case 'floral':
      return <Flower2 className="mx-auto h-7 w-7" style={{ color }} />;
    case 'botanical':
      return <Leaf className="mx-auto h-7 w-7" style={{ color }} />;
    case 'sparkle':
      return <Sparkles className="mx-auto h-7 w-7" style={{ color }} />;
    case 'minimal':
      return <span className="mx-auto block h-px w-14" style={{ backgroundColor: color }} />;
    case 'heart':
    default:
      return <Heart className="mx-auto h-6 w-6 fill-current" style={{ color }} />;
  }
}

export function DynamicWeddingTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
  theme,
}: TemplateProps & { theme: DynamicThemePreset }) {
  const [opened, setOpened] = useState(previewMode);
  const [lang, setLang] = useState<'vi' | 'en'>('vi');

  const accent = data.settings.primaryColor || theme.primaryColor;
  const isDark = Boolean(theme.isDark);
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;
  const gallery = data.media.gallery || [];
  const secondaryPhoto1 = gallery[0] || data.media.coverImage;
  const secondaryPhoto2 = gallery[1] || data.media.coverImage;
  const firstStoryYear = data.content.loveStory[0]?.year;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  const labels =
    lang === 'en'
      ? {
          invited: 'Cordially Invite',
          groom: 'The Groom',
          bride: 'The Bride',
          groomHouse: "Groom's Family",
          brideHouse: "Bride's Family",
          schedule: 'Wedding Schedule',
          map: 'Directions',
          story: 'Our Love Story',
          album: 'Wedding Album',
          countdown: 'Counting down to forever',
          thankYou: 'Thank You!',
        }
      : {
          invited: data.content.greetingTitle || 'Trân trọng kính mời',
          groom: 'Chú Rể',
          bride: 'Cô Dâu',
          groomHouse: 'Nhà Trai',
          brideHouse: 'Nhà Gái',
          schedule: 'Lịch Trình Hôn Lễ',
          map: 'Chỉ đường Google Maps',
          story: 'Chuyện Tình Của Chúng Mình',
          album: 'Album Ảnh Cưới',
          countdown: 'Đếm ngược tới ngày chung đôi',
          thankYou: 'Trân trọng cảm ơn!',
        };

  // Subtle background texture tailored per archetype
  const pageTextureStyle: React.CSSProperties =
    theme.layout === 'polaroid-story'
      ? {
          backgroundColor: theme.pageBg,
          color: theme.textColor,
          backgroundImage: `radial-gradient(${theme.borderColor} 1.2px, transparent 1.2px)`,
          backgroundSize: '20px 20px',
        }
      : theme.layout === 'split-modern'
      ? {
          backgroundColor: theme.pageBg,
          color: theme.textColor,
          backgroundImage: `linear-gradient(to right, ${theme.borderColor}40 1px, transparent 1px), linear-gradient(to bottom, ${theme.borderColor}40 1px, transparent 1px)`,
          backgroundSize: '42px 42px',
        }
      : theme.layout === 'arch-botanical'
      ? {
          backgroundColor: theme.pageBg,
          color: theme.textColor,
          backgroundImage: `radial-gradient(circle at 12% 18%, ${theme.secondaryColor}28 0%, transparent 45%), radial-gradient(circle at 88% 42%, ${accent}16 0%, transparent 45%)`,
        }
      : theme.layout === 'gala-dark'
      ? {
          backgroundColor: theme.pageBg,
          color: theme.textColor,
          backgroundImage: `radial-gradient(circle at 50% 0%, ${accent}28 0%, transparent 55%)`,
        }
      : {
          backgroundColor: theme.pageBg,
          color: theme.textColor,
        };

  return (
    <div className="relative min-h-dvh-safe overflow-x-clip" style={pageTextureStyle}>
      {/* Optional Bilingual Toggle */}
      {theme.bilingual && !previewMode && opened && (
        <div className="fixed right-4 top-4 z-40 inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white/90 p-1 text-xs font-bold text-stone-800 shadow-md backdrop-blur-md">
          <Globe className="ml-1.5 h-3.5 w-3.5 text-stone-400" />
          <button
            type="button"
            onClick={() => setLang('vi')}
            className="rounded-full px-2.5 py-1 transition"
            style={lang === 'vi' ? { backgroundColor: accent, color: '#fff' } : undefined}
          >
            VI
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className="rounded-full px-2.5 py-1 transition"
            style={lang === 'en' ? { backgroundColor: accent, color: '#fff' } : undefined}
          >
            EN
          </button>
        </div>
      )}

      {/* =================================================================
          1. INTERACTIVE SPLASH SCREENS (5 DISTINCT OPENINGS)
      ================================================================== */}
      <AnimatePresence>
        {!opened && theme.layout === 'gate-heritage' && (
          <div className="fixed inset-0 z-50 flex overflow-hidden">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 border-r-2"
              style={{ backgroundColor: theme.heroBg, borderColor: theme.secondaryColor }}
            >
              <div
                className="pointer-events-none absolute inset-4 border opacity-35"
                style={{ borderColor: theme.secondaryColor }}
              />
            </motion.div>
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="relative h-full w-1/2 border-l-2"
              style={{ backgroundColor: theme.heroBg, borderColor: theme.secondaryColor }}
            >
              <div
                className="pointer-events-none absolute inset-4 border opacity-35"
                style={{ borderColor: theme.secondaryColor }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <p
                className="text-[11px] font-bold uppercase tracking-[0.38em]"
                style={{ color: theme.secondaryColor }}
              >
                {theme.badgeText}
              </p>
              {guestName && (
                <p className="mt-2 rounded-full border border-white/25 bg-black/25 px-4 py-1 text-xs text-white/95 backdrop-blur-xs">
                  Kính gửi: <strong className="text-white">{guestName}</strong>
                </p>
              )}
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.93 }}
                onClick={handleOpen}
                className="mt-6 flex h-36 w-36 flex-col items-center justify-center rounded-full border-[3px] shadow-2xl ring-4 ring-black/20"
                style={{
                  borderColor: theme.secondaryColor,
                  backgroundColor: `${accent}F2`,
                  color: '#FFF8EB',
                }}
              >
                <span className="font-display-heritage text-5xl font-bold">
                  {theme.ornament === 'song-hy' ? '囍' : '♥'}
                </span>
                <span className="mt-1 px-2 text-[9px] font-bold uppercase tracking-[0.22em]">
                  Chạm Khai Màn
                </span>
              </motion.button>
              <h1 className="mt-6 font-script-wedding text-4xl text-white sm:text-5xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              <p className="mt-2 animate-pulse text-xs opacity-80">{theme.openButtonText}</p>
            </motion.div>
          </div>
        )}

        {!opened && theme.layout === 'envelope-luxury' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-5"
            style={{ backgroundColor: theme.pageBg }}
          >
            <div className="w-full max-w-sm">
              {/* Rising inner stationery card */}
              <div
                className="relative mx-4 -mb-8 rounded-t-3xl border px-6 pb-12 pt-7 text-center shadow-lg"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <MonogramCrest
                  groomName={data.couple.groom.shortName}
                  brideName={data.couple.bride.shortName}
                  accent={accent}
                  secondary={theme.secondaryColor}
                />
                <p
                  className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em]"
                  style={{ color: theme.mutedText }}
                >
                  {theme.badgeText}
                </p>
                <h1 className="mt-1 font-script-wedding text-4xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
              </div>

              {/* Pocket Envelope with V-flap SVG */}
              <div
                className="relative overflow-hidden rounded-3xl px-6 pb-8 pt-12 text-center text-white shadow-2xl"
                style={{ backgroundColor: theme.heroBg }}
              >
                <svg
                  viewBox="0 0 400 72"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full opacity-25"
                >
                  <polygon points="0,0 200,68 400,0" fill="#ffffff" />
                </svg>

                {guestName && (
                  <div className="mb-5">
                    <p
                      className="text-[10px] uppercase tracking-[0.28em]"
                      style={{ color: theme.secondaryColor }}
                    >
                      {labels.invited}
                    </p>
                    <p className="mt-1 font-serif-luxury text-xl font-bold text-white">
                      {guestName}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleOpen}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-extrabold uppercase tracking-[0.2em] shadow-lg transition hover:scale-105"
                  style={{ color: accent }}
                >
                  <MailOpen className="h-4 w-4" />
                  {theme.openButtonText}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {!opened && theme.layout === 'magazine-editorial' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-stone-950 p-6 text-white"
          >
            <img
              src={data.media.coverImage}
              alt="Magazine Cover"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/85" />
            <div className="relative z-10 border-b border-white/30 pb-3 text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/80">
                SPECIAL WEDDING EDITION • {mainDate?.year || '2026'}
              </p>
              <h2 className="mt-1 font-display-heritage text-5xl font-bold tracking-[0.18em] sm:text-7xl">
                AMOUR
              </h2>
            </div>

            <div className="relative z-10 mx-auto max-w-md text-center">
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: theme.secondaryColor }}>
                {theme.badgeText}
              </p>
              <h1 className="mt-2 font-script-wedding text-5xl sm:text-6xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/85">
                  Exclusive Invite For <strong className="text-white">{guestName}</strong>
                </p>
              )}
              <button
                type="button"
                onClick={handleOpen}
                className="mt-6 rounded-full border border-white/70 bg-white px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.25em] text-stone-950 shadow-xl transition hover:scale-105"
              >
                {theme.openButtonText}
              </button>
            </div>
          </motion.div>
        )}

        {!opened &&
          theme.layout !== 'gate-heritage' &&
          theme.layout !== 'envelope-luxury' &&
          theme.layout !== 'magazine-editorial' && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-5 text-center"
              style={{ backgroundColor: isDark ? theme.heroBg : theme.pageBg }}
            >
              <div
                className="relative w-full max-w-sm overflow-hidden rounded-[2rem] border-2 p-7 shadow-2xl"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.borderColor,
                  color: theme.textColor,
                }}
              >
                {theme.layout === 'royal-frame' && <BaroqueCorners color={theme.secondaryColor} />}
                {theme.layout === 'gala-dark' && <ArtDecoCorners color={theme.secondaryColor} />}
                {theme.layout === 'arch-botanical' && (
                  <BotanicalCornerLeaves color={accent} secondary={theme.secondaryColor} />
                )}

                <OrnamentBadge ornament={theme.ornament} color={accent} />
                <p
                  className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.35em]"
                  style={{ color: theme.mutedText }}
                >
                  {theme.badgeText}
                </p>

                <div
                  className={`mx-auto mt-4 w-40 overflow-hidden shadow-md ${
                    theme.layout === 'arch-botanical'
                      ? 'rounded-t-full rounded-b-2xl border-4 border-white'
                      : theme.layout === 'polaroid-story'
                      ? '-rotate-2 rounded-xl border border-stone-200 bg-white p-2 pb-6'
                      : theme.layout === 'gala-dark'
                      ? 'rounded-full border-2 p-1'
                      : 'rounded-2xl border-4 border-white'
                  }`}
                  style={
                    theme.layout === 'gala-dark' ? { borderColor: theme.secondaryColor } : undefined
                  }
                >
                  <img
                    src={data.media.coverImage}
                    alt="Cover"
                    className={`w-full object-cover ${
                      theme.layout === 'gala-dark'
                        ? 'aspect-square rounded-full'
                        : 'aspect-[3/4] rounded-lg'
                    }`}
                  />
                </div>

                <h1 className="mt-4 font-script-wedding text-4xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                {mainDate && (
                  <p className="mt-1.5 text-xs tracking-[0.25em]" style={{ color: theme.mutedText }}>
                    {mainDate.day} • {mainDate.month} • {mainDate.year}
                  </p>
                )}
                {guestName && (
                  <div
                    className="mt-4 rounded-xl border px-4 py-2 text-xs"
                    style={{ borderColor: theme.borderColor }}
                  >
                    <span style={{ color: theme.mutedText }}>{labels.invited}: </span>
                    <strong className="block text-sm">{guestName}</strong>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleOpen}
                  className="mt-6 w-full rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white shadow-lg transition hover:opacity-95"
                  style={{ backgroundColor: accent }}
                >
                  {theme.openButtonText}
                </button>
              </div>
            </motion.div>
          )}
      </AnimatePresence>

      {/* =================================================================
          2. 8 COMPLETELY DISTINCT HERO ARCHITECTURES
      ================================================================== */}

      {/* HERO A: GATE-HERITAGE (IMPERIAL VIETNAMESE CEREMONIAL BANNER) */}
      {theme.layout === 'gate-heritage' && (
        <section
          className="relative overflow-hidden px-4 pb-16 pt-12 text-center text-[#FFF8EB]"
          style={{ backgroundColor: theme.heroBg }}
        >
          <ImperialCorners color={theme.secondaryColor} />
          {/* Side Vertical Traditional Ribbons on Desktop */}
          <div
            className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] border-y py-4 text-[11px] font-bold tracking-[0.45em] opacity-65 md:block"
            style={{ borderColor: theme.secondaryColor, color: theme.secondaryColor }}
          >
            TRĂM NĂM HẠNH PHÚC
          </div>
          <div
            className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] border-y py-4 text-[11px] font-bold tracking-[0.45em] opacity-65 md:block"
            style={{ borderColor: theme.secondaryColor, color: theme.secondaryColor }}
          >
            BÁCH NIÊN GIAI LÃO
          </div>

          <div className="relative z-10 mx-auto max-w-xl">
            <div
              className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-lg"
              style={{ borderColor: theme.secondaryColor, backgroundColor: `${accent}88` }}
            >
              <span
                className="font-display-heritage text-3xl font-bold"
                style={{ color: theme.secondaryColor }}
              >
                囍
              </span>
            </div>
            <p
              className="mt-3 text-[11px] font-bold uppercase tracking-[0.38em]"
              style={{ color: theme.secondaryColor }}
            >
              {theme.badgeText}
            </p>

            {/* Double-framed Octagonal/Arch Imperial Portrait */}
            <div
              className="relative mx-auto mt-6 max-w-[290px] rounded-t-[10rem] rounded-b-2xl border-2 p-2 shadow-2xl"
              style={{ borderColor: theme.secondaryColor }}
            >
              <div className="overflow-hidden rounded-t-[9.4rem] rounded-b-xl border border-white/40">
                <img
                  src={data.media.coverImage}
                  alt="Ảnh cưới truyền thống"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            <h1 className="mt-7 font-script-wedding text-5xl text-[#FFF8EC] sm:text-6xl">
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>

            {mainDate && (
              <div
                className="mx-auto mt-4 inline-flex items-center gap-3 rounded-full border px-5 py-1.5 text-xs font-bold tracking-[0.26em]"
                style={{ borderColor: `${theme.secondaryColor}99`, color: theme.secondaryColor }}
              >
                <span>{mainDate.day}</span>
                <span>•</span>
                <span>THÁNG {mainDate.month}</span>
                <span>•</span>
                <span>{mainDate.year}</span>
              </div>
            )}

            {guestName && (
              <div
                className="mx-auto mt-5 max-w-xs rounded-2xl border bg-black/20 px-5 py-3 backdrop-blur-xs"
                style={{ borderColor: `${theme.secondaryColor}88` }}
              >
                <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: theme.secondaryColor }}>
                  {labels.invited}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
              </div>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0">
            <WaveSectionDivider fill={theme.pageBg} />
          </div>
        </section>
      )}

      {/* HERO B: MAGAZINE-EDITORIAL (VOGUE / HARPER'S FULL-BLEED COVER) */}
      {theme.layout === 'magazine-editorial' && (
        <section className="relative flex min-h-dvh-safe flex-col justify-between overflow-hidden bg-stone-950 px-5 py-8 text-white">
          <img
            src={data.media.coverImage}
            alt="Bìa tạp chí cưới"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${theme.heroBg}C8 0%, transparent 40%, ${theme.heroBg}EB 100%)`,
            }}
          />

          {/* Top Magazine Masthead */}
          <div className="relative z-10 mx-auto w-full max-w-3xl border-b border-white/35 pb-4">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.32em] text-white/85">
              <span>VOL. 2026 • ISSUE NO. 01</span>
              <span>{theme.badgeText}</span>
              <span>{mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}</span>
            </div>
            <p className="mt-2 text-center font-display-heritage text-5xl font-bold tracking-[0.22em] text-white sm:text-7xl">
              THE WEDDING
            </p>
          </div>

          {/* Bottom Asymmetric Magazine Headline + Barcode */}
          <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-wrap items-end justify-between gap-4 pb-4">
            <div className="text-left">
              <p
                className="text-[11px] font-bold uppercase tracking-[0.32em]"
                style={{ color: theme.secondaryColor }}
              >
                Exclusive Love Story Feature
              </p>
              <h1 className="mt-1 font-serif-luxury text-4xl font-bold leading-tight sm:text-6xl">
                {data.couple.groom.shortName}
                <span
                  className="mx-2 font-script-wedding font-normal"
                  style={{ color: theme.secondaryColor }}
                >
                  &amp;
                </span>
                {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-3 inline-block border-l-2 pl-3 text-sm text-white/95" style={{ borderColor: theme.secondaryColor }}>
                  {labels.invited}: <strong>{guestName}</strong>
                </p>
              )}
            </div>

            {/* Faux Editorial Issue Barcode */}
            <div className="hidden rounded-lg bg-white/95 px-3 py-2 text-stone-900 shadow-md sm:block">
              <div className="flex h-8 items-end gap-[2px]">
                {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1].map((w, i) => (
                  <span key={i} className="h-full bg-stone-900" style={{ width: `${w * 2}px` }} />
                ))}
              </div>
              <p className="mt-1 text-center font-mono text-[8px] font-bold tracking-widest">
                LOVE • 2026 • VIP
              </p>
            </div>
          </div>
        </section>
      )}

      {/* HERO C: ARCH-BOTANICAL (TRIPLE FLOATING GARDEN ARCH COMPOSITION) */}
      {theme.layout === 'arch-botanical' && (
        <section className="relative overflow-hidden px-4 pb-12 pt-12 text-center">
          <BotanicalCornerLeaves color={accent} secondary={theme.secondaryColor} />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em]" style={{ color: accent }}>
              {theme.badgeText}
            </p>
            <h1 className="mt-2 font-script-wedding text-5xl sm:text-7xl" style={{ color: accent }}>
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p className="mt-2 text-xs font-bold tracking-[0.32em]" style={{ color: theme.mutedText }}>
                {mainDate.weekday.toUpperCase()} • {mainDate.day} . {mainDate.month} . {mainDate.year}
              </p>
            )}

            {/* Triple Overlapping Botanical Arch Composition */}
            <div className="relative mx-auto mt-8 flex max-w-2xl items-end justify-center gap-3 sm:gap-5">
              {/* Left Oval Vignette */}
              <div className="hidden w-36 -rotate-3 overflow-hidden rounded-t-full rounded-b-full border-4 border-white bg-white shadow-lg sm:block">
                <img
                  src={secondaryPhoto1}
                  alt="Ảnh phụ trái"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              {/* Main Cathedral Arch */}
              <div
                className="relative z-10 w-64 overflow-hidden rounded-t-[10rem] rounded-b-3xl border-[6px] border-white bg-white shadow-2xl sm:w-72"
                style={{ boxShadow: `0 22px 50px -15px ${accent}45` }}
              >
                <img
                  src={data.media.coverImage}
                  alt="Ảnh cưới chính"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              {/* Right Oval Vignette */}
              <div className="hidden w-36 rotate-3 overflow-hidden rounded-t-full rounded-b-full border-4 border-white bg-white shadow-lg sm:block">
                <img
                  src={secondaryPhoto2}
                  alt="Ảnh phụ phải"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            {guestName && (
              <div
                className="mt-6 inline-block rounded-full border bg-white/90 px-6 py-2.5 shadow-sm backdrop-blur-xs"
                style={{ borderColor: theme.borderColor }}
              >
                <span className="text-xs" style={{ color: theme.mutedText }}>
                  {labels.invited}:{' '}
                </span>
                <strong className="font-serif-luxury text-base" style={{ color: accent }}>
                  {guestName}
                </strong>
              </div>
            )}
          </div>
        </section>
      )}

      {/* HERO D: SPLIT-MODERN (50/50 KOREAN ARCHITECTURAL EDITORIAL SPLIT) */}
      {theme.layout === 'split-modern' && (
        <section className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:pt-12">
          <div
            className="grid overflow-hidden rounded-[2rem] border shadow-xl md:grid-cols-12"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
          >
            {/* Left Minimalist Editorial Typography Column */}
            <div className="flex flex-col justify-between p-7 text-left sm:p-10 md:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: theme.borderColor }}>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: theme.mutedText }}>
                    {theme.badgeText}
                  </span>
                  <span className="font-mono text-xs font-bold" style={{ color: accent }}>
                    NO. 2026
                  </span>
                </div>

                {mainDate && (
                  <div className="mt-6 flex items-baseline gap-2">
                    <span
                      className="font-display-heritage text-6xl font-bold leading-none sm:text-7xl"
                      style={{ color: accent }}
                    >
                      {mainDate.day}
                    </span>
                    <div className="border-l pl-3" style={{ borderColor: theme.borderColor }}>
                      <p className="text-xs font-bold uppercase tracking-[0.25em]">
                        THÁNG {mainDate.month}
                      </p>
                      <p className="text-xs" style={{ color: theme.mutedText }}>
                        {mainDate.year} • {mainDate.time}
                      </p>
                    </div>
                  </div>
                )}

                <h1 className="mt-7 font-serif-luxury text-3xl font-bold leading-snug sm:text-4xl">
                  {data.couple.groom.shortName}
                  <span className="block font-script-wedding text-3xl font-normal" style={{ color: accent }}>
                    &amp;
                  </span>
                  {data.couple.bride.shortName}
                </h1>
              </div>

              <div className="mt-8 space-y-4">
                <p className="font-lora-editorial text-sm italic leading-relaxed" style={{ color: theme.mutedText }}>
                  “{data.content.quote || data.content.invitationMessage}”
                </p>
                {guestName && (
                  <div
                    className="rounded-xl border-l-4 px-4 py-2.5"
                    style={{ borderColor: accent, backgroundColor: theme.pageBg }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: theme.mutedText }}>
                      {labels.invited}
                    </p>
                    <p className="font-serif-luxury text-lg font-bold">{guestName}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Tall Architectural Portrait */}
            <div className="relative min-h-[380px] md:col-span-6">
              <img
                src={data.media.coverImage}
                alt="Ảnh bìa hiện đại"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-4 border border-white/55" />
            </div>
          </div>
        </section>
      )}

      {/* HERO E: POLAROID-STORY (FANNED 3-PHOTO TAPED SCRAPBOOK HERO + LOVE DAYS) */}
      {theme.layout === 'polaroid-story' && (
        <section className="relative overflow-hidden px-4 pb-12 pt-10 text-center">
          <div className="mx-auto max-w-3xl">
            <LoveDaysBadge firstYear={firstStoryYear} accent={accent} muted={theme.mutedText} />

            <p
              className="mt-4 text-[11px] font-bold uppercase tracking-[0.35em]"
              style={{ color: theme.mutedText }}
            >
              {theme.badgeText}
            </p>
            <h1 className="mt-1 font-script-wedding text-5xl sm:text-7xl" style={{ color: accent }}>
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>

            {/* Fanned 3-Photo Taped Polaroid Collage */}
            <div className="relative mx-auto mt-8 flex h-[340px] max-w-xl items-center justify-center sm:h-[400px]">
              {/* Left Tilted Polaroid */}
              <div className="absolute left-2 top-8 w-40 -rotate-12 rounded-xl border border-stone-200 bg-white p-2 pb-8 shadow-lg sm:left-6 sm:w-52">
                <span
                  className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rounded-xs opacity-60"
                  style={{ backgroundColor: theme.secondaryColor }}
                />
                <img
                  src={secondaryPhoto1}
                  alt="Polaroid 1"
                  className="aspect-[4/5] w-full rounded-md object-cover"
                />
              </div>

              {/* Right Tilted Polaroid */}
              <div className="absolute right-2 top-10 w-40 rotate-12 rounded-xl border border-stone-200 bg-white p-2 pb-8 shadow-lg sm:right-6 sm:w-52">
                <span
                  className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rounded-xs opacity-60"
                  style={{ backgroundColor: theme.secondaryColor }}
                />
                <img
                  src={secondaryPhoto2}
                  alt="Polaroid 2"
                  className="aspect-[4/5] w-full rounded-md object-cover"
                />
              </div>

              {/* Center Main Polaroid */}
              <div className="relative z-10 w-56 -rotate-1 rounded-2xl border border-stone-200 bg-white p-3 pb-12 shadow-2xl sm:w-64">
                <span
                  className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-xs opacity-70"
                  style={{ backgroundColor: accent }}
                />
                <img
                  src={data.media.coverImage}
                  alt="Polaroid chính"
                  className="aspect-[4/5] w-full rounded-lg object-cover"
                />
                <p className="mt-2.5 font-script-wedding text-xl text-stone-700">
                  Save The Date • {mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}
                </p>
              </div>
            </div>

            {guestName && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white/95 px-5 py-2.5 shadow-xs">
                <Heart className="h-4 w-4 fill-current" style={{ color: accent }} />
                <span className="text-xs text-stone-600">{labels.invited}:</span>
                <strong className="font-serif-luxury text-base text-stone-900">{guestName}</strong>
              </div>
            )}
          </div>
        </section>
      )}

      {/* HERO F: ROYAL-FRAME (BAROQUE GOLD DOUBLE-FILIGREE PALACE MEDALLION) */}
      {theme.layout === 'royal-frame' && (
        <section className="px-4 pb-10 pt-8 sm:pt-12">
          <div
            className="relative mx-auto max-w-2xl overflow-hidden rounded-[2.2rem] border-2 px-6 py-12 text-center shadow-2xl sm:px-12"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.secondaryColor,
            }}
          >
            <BaroqueCorners color={theme.secondaryColor} />
            <div
              className="pointer-events-none absolute inset-3 rounded-[1.6rem] border opacity-50"
              style={{ borderColor: theme.secondaryColor }}
            />

            <div className="relative z-10">
              <MonogramCrest
                groomName={data.couple.groom.shortName}
                brideName={data.couple.bride.shortName}
                accent={accent}
                secondary={theme.secondaryColor}
              />
              <p
                className="mt-4 text-[11px] font-bold uppercase tracking-[0.38em]"
                style={{ color: theme.mutedText }}
              >
                {theme.badgeText}
              </p>

              {/* Ornate Double Oval Portrait */}
              <div
                className="mx-auto mt-6 w-56 rounded-full border-2 p-2 shadow-xl sm:w-64"
                style={{ borderColor: theme.secondaryColor }}
              >
                <div className="overflow-hidden rounded-full border-4 border-white">
                  <img
                    src={data.media.coverImage}
                    alt="Chân dung hoàng gia"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>

              <h1 className="mt-6 font-display-heritage text-4xl font-bold tracking-wide sm:text-5xl" style={{ color: accent }}>
                {data.couple.groom.shortName}{' '}
                <span className="font-script-wedding font-normal" style={{ color: theme.secondaryColor }}>
                  &amp;
                </span>{' '}
                {data.couple.bride.shortName}
              </h1>
              <OrnamentalFlourish color={theme.secondaryColor} variant="diamond" />

              {mainDate && (
                <p className="text-xs font-bold uppercase tracking-[0.32em]" style={{ color: theme.mutedText }}>
                  {mainDate.weekday} • {mainDate.day} . {mainDate.month} . {mainDate.year}
                </p>
              )}

              {guestName && (
                <div
                  className="mx-auto mt-6 max-w-xs rounded-2xl border px-5 py-3"
                  style={{ borderColor: theme.secondaryColor, backgroundColor: theme.pageBg }}
                >
                  <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: theme.mutedText }}>
                    {labels.invited}
                  </p>
                  <p className="mt-0.5 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                    {guestName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* HERO G: GALA-DARK (ART-DECO SPOTLIGHT DIAMOND CINEMA HERO) */}
      {theme.layout === 'gala-dark' && (
        <section
          className="relative flex min-h-dvh-safe flex-col items-center justify-center overflow-hidden px-5 py-14 text-center text-white"
          style={{ backgroundColor: theme.heroBg }}
        >
          <img
            src={data.media.coverImage}
            alt="Dạ tiệc đêm"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 50% 42%, transparent 10%, ${theme.heroBg} 82%)`,
            }}
          />
          <ArtDecoCorners color={theme.secondaryColor} />

          <div className="relative z-10 mx-auto max-w-xl">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[10px] font-bold uppercase tracking-[0.35em]"
              style={{ borderColor: `${theme.secondaryColor}88`, color: theme.secondaryColor }}
            >
              <Sparkles className="h-3 w-3" />
              {theme.badgeText}
            </span>

            {/* Glowing Spotlight Portrait with Art-Deco Frame */}
            <div className="relative mx-auto mt-7 w-56 sm:w-64">
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl border opacity-60"
                style={{ borderColor: theme.secondaryColor }}
              />
              <div className="overflow-hidden rounded-2xl border-2 border-white/25 shadow-2xl">
                <img
                  src={data.media.coverImage}
                  alt="Ảnh bìa dạ tiệc"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            <h1 className="mt-7 font-display-heritage text-4xl font-bold tracking-[0.08em] text-white sm:text-6xl">
              {data.couple.groom.shortName}{' '}
              <span className="font-script-wedding font-normal" style={{ color: theme.secondaryColor }}>
                &amp;
              </span>{' '}
              {data.couple.bride.shortName}
            </h1>

            {mainDate && (
              <p
                className="mt-3 text-xs font-bold uppercase tracking-[0.35em]"
                style={{ color: theme.secondaryColor }}
              >
                {mainDate.day} • {mainDate.month} • {mainDate.year} — {mainDate.time}
              </p>
            )}

            {guestName && (
              <div
                className="mt-6 inline-block rounded-2xl border bg-black/45 px-6 py-3 backdrop-blur-md"
                style={{ borderColor: `${theme.secondaryColor}88` }}
              >
                <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: theme.secondaryColor }}>
                  VIP GUEST • {labels.invited}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* HERO H: ENVELOPE-LUXURY (BOUTIQUE LETTERPRESS STATIONERY HERO) */}
      {theme.layout === 'envelope-luxury' && (
        <section
          className="relative overflow-hidden px-4 pb-16 pt-12 text-center text-[#FFF9F0]"
          style={{ backgroundColor: theme.heroBg }}
        >
          <div className="mx-auto max-w-xl">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.38em]"
              style={{ color: theme.secondaryColor }}
            >
              {theme.badgeText}
            </p>
            <div className="relative mx-auto mt-6 max-w-xs">
              {/* Tilted backing stationery card */}
              <div
                className="pointer-events-none absolute -inset-2 rotate-2 rounded-t-[10rem] rounded-b-3xl border opacity-55"
                style={{ borderColor: theme.secondaryColor }}
              />
              <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-3xl border-[5px] border-white/95 shadow-2xl">
                <img
                  src={data.media.coverImage}
                  alt="Ảnh bìa phong bì"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            <h1 className="mt-7 font-script-wedding text-5xl text-[#FFF8EC] sm:text-6xl">
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p
                className="mt-2.5 text-xs font-bold tracking-[0.3em]"
                style={{ color: theme.secondaryColor }}
              >
                {mainDate.weekday.toUpperCase()} • {mainDate.day} . {mainDate.month} . {mainDate.year}
              </p>
            )}
            {guestName && (
              <div
                className="mt-5 inline-block rounded-2xl border bg-black/20 px-6 py-3 backdrop-blur-xs"
                style={{ borderColor: `${theme.secondaryColor}88` }}
              >
                <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: theme.secondaryColor }}>
                  {labels.invited}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold">{guestName}</p>
              </div>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0">
            <WaveSectionDivider fill={theme.pageBg} />
          </div>
        </section>
      )}

      {/* HEROES #9 -> #16 (STAMP, DIAGONAL, TRIPTYCH FILM, ORIENTAL SCROLL, HEART CUTOUT, MUSEUM, OVERLAP, RIBBON GLASS) */}
      {(theme.layout === 'stamp-vintage' ||
        theme.layout === 'diagonal-editorial' ||
        theme.layout === 'triptych-film' ||
        theme.layout === 'scroll-oriental' ||
        theme.layout === 'heart-cutout' ||
        theme.layout === 'gallery-museum' ||
        theme.layout === 'overlap-collage' ||
        theme.layout === 'ribbon-glass') && (
        <ExtraDynamicHeroBanner
          data={data}
          theme={theme}
          accent={accent}
          guestName={guestName}
          invitedLabel={labels.invited}
          mainDate={mainDate}
          secondaryPhoto1={secondaryPhoto1}
          secondaryPhoto2={secondaryPhoto2}
        />
      )}

      {/* =================================================================
          3. COUPLE & GIA PHẢ SECTION (6 INDEPENDENT LAYOUTS)
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-10">
        {/* STYLE 1: MAGAZINE-EDITORIAL ALTERNATING FULL-WIDTH FEATURE ROWS */}
        {theme.coupleLayout === 'editorial-rows' ? (
          <div className="space-y-8">
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: theme.mutedText }}>
                THE PROTAGONISTS
              </p>
              <p className="mx-auto mt-3 max-w-xl font-lora-editorial text-lg italic leading-relaxed">
                “{data.content.quote || data.content.invitationMessage}”
              </p>
            </div>

            {[
              { num: '01', role: labels.groom, house: labels.groomHouse, p: data.couple.groom, reverse: false },
              { num: '02', role: labels.bride, house: labels.brideHouse, p: data.couple.bride, reverse: true },
            ].map(({ num, role, house, p, reverse }) => (
              <div
                key={num}
                className={`grid items-center gap-6 rounded-3xl border p-5 sm:grid-cols-12 sm:p-6 ${
                  reverse ? 'sm:text-right' : 'text-left'
                }`}
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <div className={`sm:col-span-5 ${reverse ? 'sm:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl bg-stone-200">
                    <img
                      src={p.avatarUrl || data.media.coverImage}
                      alt={p.fullName}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                </div>
                <div className={`sm:col-span-7 ${reverse ? 'sm:order-1' : ''}`}>
                  <span
                    className="font-display-heritage text-5xl font-bold opacity-20"
                    style={{ color: accent }}
                  >
                    {num}
                  </span>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em]" style={{ color: accent }}>
                    {house} • {role}
                  </p>
                  <h2 className="mt-1 font-serif-luxury text-3xl font-bold">{p.fullName}</h2>
                  {p.parentTitle && (
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.mutedText }}>
                      {p.parentTitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : theme.coupleLayout === 'polaroid-taped' ? (
          /* STYLE 2: POLAROID-STORY TILTED TAPED COUPLE CARDS */
          <div className="text-center">
            <p className="mx-auto max-w-lg font-script-wedding text-3xl" style={{ color: accent }}>
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {[
                { role: labels.groom, p: data.couple.groom, tilt: '-rotate-2' },
                { role: labels.bride, p: data.couple.bride, tilt: 'rotate-2' },
              ].map(({ role, p, tilt }) => (
                <div
                  key={role}
                  className={`relative mx-auto w-full max-w-xs rounded-2xl border border-stone-200 bg-white p-4 pb-6 text-center text-stone-900 shadow-xl transition hover:rotate-0 ${tilt}`}
                >
                  <span
                    className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-xs opacity-65"
                    style={{ backgroundColor: accent }}
                  />
                  <div className="aspect-square overflow-hidden rounded-xl bg-stone-100">
                    <img
                      src={p.avatarUrl || data.media.coverImage}
                      alt={p.fullName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400">
                    {role}
                  </p>
                  <h2 className="mt-0.5 font-script-wedding text-3xl" style={{ color: accent }}>
                    {p.fullName}
                  </h2>
                  {p.parentTitle && <p className="mt-1 text-xs text-stone-500">{p.parentTitle}</p>}
                </div>
              ))}
            </div>
          </div>
        ) : theme.coupleLayout === 'song-than-plaque' ? (
          /* STYLE 3: TRADITIONAL VIETNAMESE SONG THÂN GIA PHẢ PLAQUE */
          <div
            className="relative overflow-hidden rounded-3xl border-2 p-7 text-center shadow-md sm:p-10"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.secondaryColor }}
          >
            <ImperialCorners color={theme.secondaryColor} />
            <p className="text-[11px] font-bold uppercase tracking-[0.32em]" style={{ color: accent }}>
              Trân Trọng Báo Tin Lễ Thành Hôn
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed" style={{ color: theme.mutedText }}>
              {data.content.invitationMessage}
            </p>

            <div className="mt-7 grid items-center gap-6 sm:grid-cols-11">
              <div className="rounded-2xl border p-4 sm:col-span-5" style={{ borderColor: theme.borderColor }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: accent }}>
                  {labels.groomHouse}
                </p>
                {data.couple.groom.parentTitle && (
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                    {data.couple.groom.parentTitle}
                  </p>
                )}
                <div className="my-3 h-px w-12 mx-auto opacity-40" style={{ backgroundColor: accent }} />
                <p className="text-[10px] uppercase tracking-widest opacity-65">{labels.groom}</p>
                <h2 className="mt-0.5 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {data.couple.groom.fullName}
                </h2>
              </div>

              <div className="sm:col-span-1">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 font-display-heritage text-xl font-bold"
                  style={{ borderColor: theme.secondaryColor, color: accent }}
                >
                  囍
                </span>
              </div>

              <div className="rounded-2xl border p-4 sm:col-span-5" style={{ borderColor: theme.borderColor }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: accent }}>
                  {labels.brideHouse}
                </p>
                {data.couple.bride.parentTitle && (
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                    {data.couple.bride.parentTitle}
                  </p>
                )}
                <div className="my-3 h-px w-12 mx-auto opacity-40" style={{ backgroundColor: accent }} />
                <p className="text-[10px] uppercase tracking-widest opacity-65">{labels.bride}</p>
                <h2 className="mt-0.5 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {data.couple.bride.fullName}
                </h2>
              </div>
            </div>
          </div>
        ) : theme.coupleLayout === 'botanical-arch' ? (
          /* STYLE 4: BOTANICAL ARCHED CAMEO PORTRAITS */
          <div className="text-center">
            <OrnamentBadge ornament={theme.ornament} color={accent} />
            <p className="mx-auto mt-3 max-w-xl font-lora-editorial text-base italic leading-relaxed">
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { role: `${labels.groomHouse} • ${labels.groom}`, p: data.couple.groom },
                { role: `${labels.brideHouse} • ${labels.bride}`, p: data.couple.bride },
              ].map(({ role, p }) => (
                <div
                  key={role}
                  className="relative overflow-hidden rounded-t-[8rem] rounded-b-3xl border bg-white/90 p-6 shadow-sm"
                  style={{ borderColor: theme.borderColor }}
                >
                  <div className="mx-auto h-40 w-32 overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-md">
                    <img
                      src={p.avatarUrl || data.media.coverImage}
                      alt={p.fullName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.mutedText }}>
                    {role}
                  </p>
                  <h2 className="mt-1 font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
                    {p.fullName}
                  </h2>
                  {p.parentTitle && (
                    <p className="mt-1.5 text-xs" style={{ color: theme.mutedText }}>
                      {p.parentTitle}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : theme.coupleLayout === 'museum-mat' ? (
          /* STYLE 5: MUSEUM FINE-ART MATBOARD DUAL PORTRAITS */
          <div className="space-y-6 text-center">
            <p className="mx-auto max-w-xl font-lora-editorial text-base italic leading-relaxed" style={{ color: theme.mutedText }}>
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { num: 'I', role: `${labels.groomHouse} • ${labels.groom}`, p: data.couple.groom },
                { num: 'II', role: `${labels.brideHouse} • ${labels.bride}`, p: data.couple.bride },
              ].map(({ num, role, p }) => (
                <div
                  key={num}
                  className="border-8 p-5 shadow-lg"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="overflow-hidden border" style={{ borderColor: theme.borderColor }}>
                    <img
                      src={p.avatarUrl || data.media.coverImage}
                      alt={p.fullName}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: theme.mutedText }}>
                    PORTRAIT {num} • {role}
                  </p>
                  <h2 className="mt-1 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                    {p.fullName}
                  </h2>
                  {p.parentTitle && (
                    <p className="mt-1 text-xs" style={{ color: theme.mutedText }}>
                      {p.parentTitle}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* STYLE 6: CLASSICAL / ROYAL / GALA / SPLIT / ENVELOPE COUPLE CARD */
          <div
            className="relative overflow-hidden rounded-3xl border p-7 text-center shadow-xs sm:p-10"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
          >
            {theme.layout === 'royal-frame' && <BaroqueCorners color={theme.secondaryColor} />}
            {theme.layout === 'gala-dark' && <ArtDecoCorners color={theme.secondaryColor} />}

            <OrnamentBadge ornament={theme.ornament} color={accent} />
            <p className="mt-4 font-lora-editorial text-base italic leading-relaxed opacity-90">
              “{data.content.quote || data.content.invitationMessage}”
            </p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: theme.mutedText }}>
              {data.content.invitationMessage}
            </p>

            <div
              className="mt-8 grid gap-6 border-t pt-7 sm:grid-cols-2"
              style={{ borderColor: theme.borderColor }}
            >
              {[
                { role: `${labels.groomHouse} • ${labels.groom}`, p: data.couple.groom },
                { role: `${labels.brideHouse} • ${labels.bride}`, p: data.couple.bride },
              ].map(({ role, p }) => (
                <div key={role}>
                  {p.avatarUrl && (
                    <img
                      src={p.avatarUrl}
                      alt={p.fullName}
                      className={`mx-auto h-28 w-28 border-2 object-cover shadow-md ${
                        theme.layout === 'split-modern' ? 'rounded-2xl' : 'rounded-full'
                      }`}
                      style={{ borderColor: theme.secondaryColor }}
                    />
                  )}
                  <p
                    className="mt-3 text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: theme.mutedText }}
                  >
                    {role}
                  </p>
                  <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                    {p.fullName}
                  </h2>
                  {p.parentTitle && (
                    <p className="mt-1 text-xs" style={{ color: theme.mutedText }}>
                      {p.parentTitle}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save The Date Heart Calendar */}
        {mainEvent && (
          <div className="mx-auto max-w-md">
            <WeddingMonthCalendar
              dateTime={mainEvent.dateTime}
              accentColor={accent}
              lang={lang}
              surfaceClass={isDark ? 'bg-white/5 border-white/15' : 'bg-white border-stone-200/80'}
              textClass={isDark ? 'text-white' : 'text-stone-800'}
            />
          </div>
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md text-center">
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-widest"
              style={{ color: theme.mutedText }}
            >
              {labels.countdown}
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
          4. LOVE STORY SECTION (5 DISTINCT LAYOUTS)
      ================================================================== */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-12">
          <div className="text-center">
            <h3 className="font-serif-luxury text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
              {labels.story}
            </h3>
            <OrnamentalFlourish
              color={theme.secondaryColor}
              variant={theme.layout === 'gate-heritage' ? 'song-hy' : 'floral'}
            />
          </div>

          {/* STORY A: HORIZONTAL MAGAZINE CHAPTER CARDS */}
          {theme.storyLayout === 'chapters-scroll' ? (
            <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto pb-3 snap-x">
              {data.content.loveStory.map((story, idx) => (
                <article
                  key={idx}
                  className="w-72 shrink-0 snap-center overflow-hidden rounded-3xl border shadow-sm sm:w-80"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="relative h-40 w-full overflow-hidden bg-stone-200">
                    <img
                      src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                      alt={story.title}
                      className="h-full w-full object-cover"
                    />
                    <span
                      className="absolute left-3 top-3 rounded-full px-3 py-0.5 font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      CHAPTER 0{idx + 1} • {story.year}
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="font-serif-luxury text-lg font-bold">{story.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                      {story.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : theme.storyLayout === 'scrapbook-pins' ? (
            /* STORY B: SCRAPBOOK PINNED NOTE CARDS */
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {data.content.loveStory.map((story, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-2xl border border-stone-200 bg-white p-4 text-left text-stone-900 shadow-lg ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  <span
                    className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rounded-xs opacity-65"
                    style={{ backgroundColor: accent }}
                  />
                  <div className="mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                    <img
                      src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                      alt={story.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-mono text-[11px] font-bold" style={{ color: accent }}>
                    #{story.year}
                  </span>
                  <h4 className="mt-0.5 font-script-wedding text-2xl">{story.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{story.description}</p>
                </div>
              ))}
            </div>
          ) : theme.storyLayout === 'cinema-acts' ? (
            /* STORY C: DARK CINEMA ACT STORYBOARD */
            <div className="mt-6 space-y-4">
              {data.content.loveStory.map((story, idx) => (
                <div
                  key={idx}
                  className="grid items-center gap-4 overflow-hidden rounded-2xl border p-4 sm:grid-cols-12"
                  style={{ backgroundColor: theme.cardBg, borderColor: `${theme.secondaryColor}44` }}
                >
                  <div className="sm:col-span-4">
                    <img
                      src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                      alt={story.title}
                      className="aspect-[16/10] w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em]" style={{ color: theme.secondaryColor }}>
                      <Film className="h-3.5 w-3.5" />
                      <span>ACT {idx + 1} • {story.year}</span>
                    </div>
                    <h4 className="mt-1 font-serif-luxury text-xl font-bold text-white">{story.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                      {story.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : theme.storyLayout === 'minimal-index' ? (
            /* STORY D: MINIMALIST NUMBERED EDITORIAL INDEX */
            <div
              className="mt-6 divide-y rounded-3xl border"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
            >
              {data.content.loveStory.map((story, idx) => (
                <div
                  key={idx}
                  className="grid items-center gap-4 p-5 sm:grid-cols-12"
                  style={{ borderColor: theme.borderColor }}
                >
                  <div className="sm:col-span-2">
                    <span className="font-display-heritage text-3xl font-bold opacity-35" style={{ color: accent }}>
                      0{idx + 1}
                    </span>
                    <p className="font-mono text-[11px] font-bold" style={{ color: accent }}>
                      {story.year}
                    </p>
                  </div>
                  <div className="sm:col-span-7">
                    <h4 className="font-serif-luxury text-lg font-bold">{story.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                      {story.description}
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <img
                      src={story.imageUrl || gallery[idx % Math.max(1, gallery.length)] || data.media.coverImage}
                      alt={story.title}
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* STORY E: ZIGZAG ALTERNATING PHOTO-MILESTONE TIMELINE */
            <div className="relative mt-8 space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-current before:opacity-15 sm:before:left-1/2">
              {data.content.loveStory.map((story, idx) => {
                const isRight = idx % 2 === 1;
                return (
                  <div
                    key={idx}
                    className={`relative pl-10 sm:flex sm:items-center sm:gap-8 sm:pl-0 ${
                      isRight ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    <span
                      className="absolute left-2.5 top-5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm sm:left-1/2 sm:-translate-x-1/2"
                      style={{ backgroundColor: accent }}
                    />
                    <div className="sm:w-1/2">
                      <div
                        className="overflow-hidden rounded-2xl border p-4 shadow-xs"
                        style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                      >
                        <div className="mb-3 aspect-[16/10] overflow-hidden rounded-xl bg-stone-100">
                          <img
                            src={
                              story.imageUrl ||
                              gallery[idx % Math.max(1, gallery.length)] ||
                              data.media.coverImage
                            }
                            alt={story.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: accent }}>
                          {story.year}
                        </span>
                        <h4 className="mt-0.5 font-serif-luxury text-lg font-bold">{story.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
                          {story.description}
                        </p>
                      </div>
                    </div>
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* =================================================================
          5. WEDDING SCHEDULE / EVENTS (4 DISTINCT LAYOUTS)
      ================================================================== */}
      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="text-center">
          <h3 className="font-serif-luxury text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
            {labels.schedule}
          </h3>
          <OrnamentalFlourish color={theme.secondaryColor} variant="diamond" />
        </div>

        {/* SCHEDULE A: PERFORATED TICKET STUBS */}
        {theme.scheduleLayout === 'ticket-stubs' ? (
          <div className="mt-6 space-y-4">
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="relative flex flex-col overflow-hidden rounded-3xl border shadow-md sm:flex-row"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  {/* Left Date Ticket Stub */}
                  <div
                    className="flex flex-col items-center justify-center border-b border-dashed px-6 py-5 text-center sm:w-40 sm:shrink-0 sm:border-b-0 sm:border-r"
                    style={{
                      borderColor: theme.borderColor,
                      backgroundColor: `${accent}14`,
                    }}
                  >
                    <Ticket className="mb-1 h-4 w-4 opacity-70" style={{ color: accent }} />
                    <span className="font-display-heritage text-4xl font-bold leading-none" style={{ color: accent }}>
                      {d.day}
                    </span>
                    <span className="mt-1 text-[11px] font-bold uppercase tracking-widest" style={{ color: theme.mutedText }}>
                      TH {d.month} • {d.year}
                    </span>
                    <span
                      className="mt-2 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {d.time}
                    </span>
                  </div>

                  {/* Right Details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h4 className="font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                        {ev.title}
                      </h4>
                      {ev.lunarDate && (
                        <p className="mt-0.5 text-xs italic" style={{ color: theme.mutedText }}>
                          ({ev.lunarDate})
                        </p>
                      )}
                      <p className="mt-3 text-sm font-bold">{ev.venueName}</p>
                      <p className="mt-0.5 text-xs" style={{ color: theme.mutedText }}>
                        {ev.address}
                      </p>
                    </div>
                    {ev.mapUrl && (
                      <div className="mt-4">
                        <a
                          href={ev.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                          style={{ backgroundColor: accent }}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          {labels.map}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : theme.scheduleLayout === 'swiss-timetable' ? (
          /* SCHEDULE B: MINIMALIST SWISS EDITORIAL TIMETABLE */
          <div
            className="mt-6 divide-y rounded-3xl border"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
          >
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="grid items-center gap-4 p-6 sm:grid-cols-12"
                  style={{ borderColor: theme.borderColor }}
                >
                  <div className="sm:col-span-3">
                    <p className="flex items-center gap-1 font-mono text-2xl font-bold" style={{ color: accent }}>
                      <Clock className="h-4 w-4" />
                      {d.time}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider" style={{ color: theme.mutedText }}>
                      {d.day}.{d.month}.{d.year}
                    </p>
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="font-serif-luxury text-xl font-bold">{ev.title}</h4>
                    <p className="mt-1 text-sm font-semibold">{ev.venueName}</p>
                    <p className="text-xs" style={{ color: theme.mutedText }}>
                      {ev.address}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    {ev.mapUrl && (
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition hover:opacity-80"
                        style={{ borderColor: accent, color: accent }}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Bản đồ
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : theme.scheduleLayout === 'glass-ribbon' ? (
          /* SCHEDULE C: RIBBON BANNER HORIZONTAL EVENT CARDS */
          <div className="mt-6 space-y-4">
            {data.events.map((ev, idx) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="overflow-hidden rounded-3xl border shadow-sm"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div
                    className="flex items-center justify-between px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <span>
                      0{idx + 1} • {ev.title}
                    </span>
                    <span className="font-mono">
                      {d.time} • {d.day}.{d.month}.{d.year}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div>
                      <p className="text-base font-bold">{ev.venueName}</p>
                      <p className="mt-0.5 text-xs" style={{ color: theme.mutedText }}>
                        {ev.address}
                      </p>
                      {ev.lunarDate && (
                        <p className="mt-1 text-xs italic" style={{ color: theme.mutedText }}>
                          ({ev.lunarDate})
                        </p>
                      )}
                    </div>
                    {ev.mapUrl && (
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition hover:opacity-80"
                        style={{ borderColor: accent, color: accent }}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        {labels.map}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* SCHEDULE D: ORNATE CEREMONIAL / BOTANICAL DUAL GRID CARDS */
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className={`relative overflow-hidden border p-6 text-center shadow-sm ${
                    theme.layout === 'arch-botanical'
                      ? 'rounded-t-[5rem] rounded-b-3xl'
                      : 'rounded-3xl'
                  }`}
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  {theme.layout === 'gate-heritage' && <ImperialCorners color={theme.secondaryColor} />}
                  {theme.layout === 'royal-frame' && <BaroqueCorners color={theme.secondaryColor} />}

                  <div
                    className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${accent}16`, color: accent }}
                  >
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h4 className="mt-3 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                    {ev.title}
                  </h4>
                  <p className="mt-2 text-xs font-bold uppercase tracking-widest">
                    {d.time} • {d.day}.{d.month}.{d.year}
                  </p>
                  {ev.lunarDate && (
                    <p className="mt-0.5 text-xs italic" style={{ color: theme.mutedText }}>
                      ({ev.lunarDate})
                    </p>
                  )}
                  <p className="mt-3 text-sm font-bold">{ev.venueName}</p>
                  <p className="mt-0.5 text-xs" style={{ color: theme.mutedText }}>
                    {ev.address}
                  </p>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {labels.map}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* =================================================================
          6. INTERACTIVE 8-STYLE WEDDING PHOTO ALBUM
      ================================================================== */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-10">
          <div className="mb-6 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: theme.mutedText }}>
              {theme.badgeText} • GALLERY
            </p>
            <h3 className="mt-1 font-serif-luxury text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
              {labels.album}
            </h3>
            <OrnamentalFlourish color={theme.secondaryColor} variant="floral" />
          </div>
          <GalleryLightbox images={gallery} defaultMode={theme.albumMode} accentColor={accent} />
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

      {/* === FOOTER === */}
      <footer className="pb-16 pt-8 text-center text-xs" style={{ color: theme.mutedText }}>
        <MonogramCrest
          groomName={data.couple.groom.shortName}
          brideName={data.couple.bride.shortName}
          accent={accent}
          secondary={theme.secondaryColor}
        />
        <p className="mt-4 font-script-wedding text-3xl" style={{ color: accent }}>
          {labels.thankYou}
        </p>
        <p className="mt-1 tracking-widest uppercase">
          {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
        </p>
      </footer>
    </div>
  );
}
