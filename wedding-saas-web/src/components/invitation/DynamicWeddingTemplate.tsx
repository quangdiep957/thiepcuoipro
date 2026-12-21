'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Crown,
  Flower2,
  Globe,
  Heart,
  Leaf,
  MailOpen,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { DynamicThemePreset, TemplateOrnament } from '@/lib/templateCatalog100';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from './CountdownTimer';
import { GalleryLightbox } from './GalleryLightbox';
import { GiftQrSection } from './GiftQrModal';
import { RsvpAndWishesSection } from './RsvpAndWishesSection';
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
          schedule: 'Wedding Schedule',
          map: 'Directions',
          story: 'Our Love Story',
          album: 'Wedding Album',
          countdown: 'Counting down to forever',
          thankYou: 'Thank You!',
        }
      : {
          invited: data.content.greetingTitle || 'Trân trọng kính mời',
          groom: 'Nhà Trai • Chú Rể',
          bride: 'Nhà Gái • Cô Dâu',
          schedule: 'Lịch Trình Hôn Lễ',
          map: 'Chỉ đường',
          story: 'Chuyện Tình Của Chúng Mình',
          album: 'Album Ảnh Cưới',
          countdown: 'Đếm ngược tới ngày chung đôi',
          thankYou: 'Cảm ơn quý khách!',
        };

  return (
    <div
      className="relative min-h-dvh-safe"
      style={{ backgroundColor: theme.pageBg, color: theme.textColor }}
    >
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

      {/* === INTERACTIVE SPLASH BY ARCHETYPE === */}
      <AnimatePresence>
        {!opened && theme.layout === 'gate-heritage' && (
          <div className="fixed inset-0 z-50 flex overflow-hidden">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-1/2 border-r"
              style={{ backgroundColor: theme.heroBg, borderColor: `${theme.secondaryColor}66` }}
            />
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-1/2 border-l"
              style={{ backgroundColor: theme.heroBg, borderColor: `${theme.secondaryColor}66` }}
            />
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <p
                className="text-[11px] font-bold uppercase tracking-[0.35em]"
                style={{ color: theme.secondaryColor }}
              >
                {theme.badgeText}
              </p>
              {guestName && (
                <p className="mt-2 text-sm text-white/90">
                  Kính gửi: <strong className="text-white">{guestName}</strong>
                </p>
              )}
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleOpen}
                className="mt-6 flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 shadow-2xl"
                style={{
                  borderColor: theme.secondaryColor,
                  backgroundColor: `${accent}EE`,
                  color: '#FFF8EB',
                }}
              >
                <span className="font-display-heritage text-4xl font-bold">
                  {theme.ornament === 'song-hy' ? '囍' : '♥'}
                </span>
                <span className="mt-1 px-2 text-[9px] font-bold uppercase tracking-[0.2em]">
                  Mở Thiệp
                </span>
              </motion.button>
              <h1 className="mt-6 font-script-wedding text-4xl text-white">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              <p className="mt-2 animate-pulse text-xs opacity-75">{theme.openButtonText}</p>
            </motion.div>
          </div>
        )}

        {!opened && theme.layout === 'envelope-luxury' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-5"
            style={{ backgroundColor: theme.pageBg }}
          >
            <div className="w-full max-w-sm">
              <div
                className="mx-4 -mb-6 rounded-t-3xl border px-6 pb-10 pt-7 text-center shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: theme.mutedText }}>
                  {theme.badgeText}
                </p>
                <h1 className="mt-2 font-script-wedding text-4xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                {mainDate && (
                  <p className="mt-1 text-xs tracking-[0.25em]" style={{ color: theme.mutedText }}>
                    {mainDate.day} • {mainDate.month} • {mainDate.year}
                  </p>
                )}
              </div>
              <div
                className="relative overflow-hidden rounded-3xl px-6 pb-8 pt-10 text-center text-white shadow-2xl"
                style={{ backgroundColor: theme.heroBg }}
              >
                {guestName && (
                  <div className="mb-5">
                    <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: theme.secondaryColor }}>
                      {labels.invited}
                    </p>
                    <p className="mt-1 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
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

        {!opened && theme.layout !== 'gate-heritage' && theme.layout !== 'envelope-luxury' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-5 text-center"
            style={{ backgroundColor: isDark ? theme.heroBg : theme.pageBg }}
          >
            <div
              className="w-full max-w-sm rounded-[2rem] border-2 p-7 shadow-2xl"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.borderColor,
                color: theme.textColor,
              }}
            >
              <OrnamentBadge ornament={theme.ornament} color={accent} />
              <p
                className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em]"
                style={{ color: theme.mutedText }}
              >
                {theme.badgeText}
              </p>

              {(theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story') && (
                <div
                  className={`mx-auto mt-4 w-40 overflow-hidden border-4 border-white shadow-md ${
                    theme.layout === 'arch-botanical' ? 'rounded-t-full rounded-b-2xl' : 'rounded-xl'
                  }`}
                >
                  <img
                    src={data.media.coverImage}
                    alt="Cover"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              )}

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

      {/* === HERO SECTION VARIED BY ARCHETYPE === */}
      {theme.layout === 'magazine-editorial' || theme.layout === 'gala-dark' ? (
        <section className="relative flex min-h-dvh-safe flex-col justify-between overflow-hidden px-5 py-12 text-center text-white">
          <img
            src={data.media.coverImage}
            alt="Ảnh bìa cưới"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${theme.heroBg}B3 0%, transparent 45%, ${theme.heroBg}E6 100%)`,
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.32em] text-white/85">
            <span>{theme.badgeText}</span>
            <span>{mainDate ? mainDate.year : '2026'}</span>
          </div>
          <div className="relative z-10 mx-auto max-w-xl pb-4">
            <h1 className="font-serif-luxury text-4xl font-bold tracking-wide sm:text-6xl">
              {data.couple.groom.shortName}{' '}
              <span className="font-script-wedding font-normal" style={{ color: theme.secondaryColor }}>
                &amp;
              </span>{' '}
              {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p className="mt-3 text-xs font-semibold tracking-[0.32em]" style={{ color: theme.secondaryColor }}>
                {mainDate.day} • {mainDate.month} • {mainDate.year} — {mainDate.time}
              </p>
            )}
            {guestName && (
              <div className="mt-5 inline-block rounded-2xl border border-white/35 bg-black/35 px-6 py-2.5 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-widest" style={{ color: theme.secondaryColor }}>
                  {labels.invited}
                </p>
                <p className="font-serif-luxury text-xl font-bold text-white">{guestName}</p>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section
          className="relative overflow-hidden px-5 pb-14 pt-12 text-center"
          style={{
            backgroundColor:
              theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                ? theme.pageBg
                : theme.heroBg,
            color:
              theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                ? theme.textColor
                : '#FFF9F0',
          }}
        >
          <div className="mx-auto max-w-xl">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.35em]"
              style={{
                color:
                  theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                    ? accent
                    : theme.secondaryColor,
              }}
            >
              {theme.badgeText}
            </p>

            {/* Portrait Frame Shaped by Layout */}
            <div
              className={`mx-auto mt-6 max-w-xs overflow-hidden shadow-2xl ${
                theme.layout === 'arch-botanical' || theme.layout === 'envelope-luxury'
                  ? 'rounded-t-[11rem] rounded-b-3xl border-[6px] border-white/90'
                  : theme.layout === 'royal-frame'
                  ? 'rounded-3xl border-4 p-1.5'
                  : theme.layout === 'polaroid-story'
                  ? 'rotate-[-1.5deg] rounded-2xl border border-stone-200 bg-white p-3 pb-10'
                  : 'rounded-3xl border-4 border-white/80'
              }`}
              style={
                theme.layout === 'royal-frame' ? { borderColor: theme.secondaryColor } : undefined
              }
            >
              <img
                src={data.media.coverImage}
                alt="Ảnh bìa cưới"
                className={`aspect-[3/4] w-full object-cover ${
                  theme.layout === 'royal-frame' ? 'rounded-2xl' : theme.layout === 'polaroid-story' ? 'rounded-xl' : ''
                }`}
              />
            </div>

            <h1
              className="mt-7 font-script-wedding text-5xl sm:text-6xl"
              style={{
                color:
                  theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                    ? accent
                    : '#FFF8EC',
              }}
            >
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>

            {mainDate && (
              <p
                className="mt-2.5 text-xs font-bold tracking-[0.3em]"
                style={{
                  color:
                    theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                      ? theme.mutedText
                      : theme.secondaryColor,
                }}
              >
                {mainDate.weekday.toUpperCase()} • {mainDate.day} . {mainDate.month} . {mainDate.year}
              </p>
            )}

            {guestName && (
              <div
                className="mt-5 inline-block rounded-2xl border px-6 py-3 backdrop-blur-xs"
                style={{
                  borderColor: `${theme.secondaryColor}88`,
                  backgroundColor:
                    theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                      ? theme.cardBg
                      : 'rgba(0,0,0,0.2)',
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.25em]"
                  style={{
                    color:
                      theme.layout === 'arch-botanical' || theme.layout === 'polaroid-story'
                        ? theme.mutedText
                        : theme.secondaryColor,
                  }}
                >
                  {labels.invited}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold">{guestName}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* === COUPLE + QUOTE + HEART CALENDAR === */}
      <section className="mx-auto max-w-2xl px-4 py-12 text-center space-y-10">
        <div
          className="rounded-3xl border p-7 shadow-xs sm:p-10"
          style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
        >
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
              { role: labels.groom, p: data.couple.groom },
              { role: labels.bride, p: data.couple.bride },
            ].map(({ role, p }) => (
              <div key={role}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-2 object-cover"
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

        {/* Save The Date Heart Calendar */}
        {mainEvent && (
          <WeddingMonthCalendar
            dateTime={mainEvent.dateTime}
            accentColor={accent}
            lang={lang}
            surfaceClass={isDark ? 'bg-white/5 border-white/15' : 'bg-white border-stone-200/80'}
            textClass={isDark ? 'text-white' : 'text-stone-800'}
          />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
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

      {/* === LOVE STORY === */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-2xl px-4 pb-10">
          <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            {labels.story}
          </h3>
          <div
            className="mt-6 space-y-4 border-l-2 pl-5"
            style={{ borderColor: `${theme.secondaryColor}99` }}
          >
            {data.content.loveStory.map((story, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border p-5"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <span
                  className="absolute -left-[29px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white"
                  style={{ backgroundColor: accent }}
                />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
                  {story.year}
                </span>
                <h4 className="mt-1 font-serif-luxury text-lg font-bold">{story.title}</h4>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: theme.mutedText }}>
                  {story.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* === EVENTS === */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          {labels.schedule}
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border p-6 shadow-xs"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
                      <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                      {d.full}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-0.5 text-xs italic" style={{ color: theme.mutedText }}>
                        ({ev.lunarDate})
                      </p>
                    )}
                    <p className="mt-2.5 text-sm font-bold">{ev.venueName}</p>
                    <p className="text-xs" style={{ color: theme.mutedText }}>
                      {ev.address}
                    </p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: accent }}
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
      </section>

      {/* === INTERACTIVE 3-MODE ALBUM === */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            {labels.album}
          </h3>
          <GalleryLightbox
            images={data.media.gallery}
            defaultMode={theme.albumMode}
            accentColor={accent}
          />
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

      <footer className="pb-16 pt-6 text-center text-xs" style={{ color: theme.mutedText }}>
        <p className="font-script-wedding text-3xl" style={{ color: accent }}>
          {labels.thankYou}
        </p>
        <p className="mt-1">
          {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
        </p>
      </footer>
    </div>
  );
}
