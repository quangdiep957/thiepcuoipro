'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Globe, Heart, MapPin } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

const COPY = {
  vi: {
    subtitle: 'Thiệp Cưới Song Ngữ • Việt – Anh',
    openBtn: 'Mở Thiệp Cưới / Open Invitation',
    invited: 'Trân trọng kính mời',
    groom: 'Chú Rể',
    bride: 'Cô Dâu',
    countdown: 'Cùng đếm ngược tới ngày chung đôi',
    schedule: 'Lịch Trình Hôn Lễ',
    map: 'Xem bản đồ',
    story: 'Câu Chuyện Tình Yêu',
    album: 'Khoảnh Khắc Đáng Nhớ',
    thankYou: 'Cảm ơn bạn đã chung vui cùng chúng mình!',
  },
  en: {
    subtitle: 'Bilingual Wedding Invitation • VI – EN',
    openBtn: 'Open Wedding Invitation',
    invited: 'Cordially Invite',
    groom: 'The Groom',
    bride: 'The Bride',
    countdown: 'Counting down to our forever',
    schedule: 'Wedding Schedule & Venues',
    map: 'Get Directions',
    story: 'Our Love Story',
    album: 'Our Precious Moments',
    thankYou: 'Thank you for celebrating our love!',
  },
};

export function BilingualLuxuryTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [lang, setLang] = useState<'vi' | 'en'>('vi');
  const t = COPY[lang];
  const accent = data.settings.primaryColor || '#2C3E50';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="relative min-h-dvh-safe bg-[#FBFBF9] text-[#1F2933]">
      {/* Language Switcher Floating Top-Right */}
      {!previewMode && opened && (
        <div className="fixed right-4 top-4 z-40 inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white/90 p-1 text-xs font-bold shadow-md backdrop-blur-md">
          <Globe className="ml-1.5 h-3.5 w-3.5 text-stone-400" />
          <button
            type="button"
            onClick={() => setLang('vi')}
            className={`rounded-full px-2.5 py-1 transition ${
              lang === 'vi' ? 'text-white' : 'text-stone-600 hover:bg-stone-100'
            }`}
            style={lang === 'vi' ? { backgroundColor: accent } : undefined}
          >
            VI
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-full px-2.5 py-1 transition ${
              lang === 'en' ? 'text-white' : 'text-stone-600 hover:bg-stone-100'
            }`}
            style={lang === 'en' ? { backgroundColor: accent } : undefined}
          >
            EN
          </button>
        </div>
      )}

      {/* Bilingual Splash with Language Toggle */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F4F3EE] px-5 text-center"
          >
            <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white p-8 shadow-2xl">
              <div className="inline-flex rounded-full bg-stone-100 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setLang('vi')}
                  className={`rounded-full px-3.5 py-1 ${lang === 'vi' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}
                >
                  Tiếng Việt
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded-full px-3.5 py-1 ${lang === 'en' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}
                >
                  English
                </button>
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">
                {t.subtitle}
              </p>
              <h1 className="mt-3 font-serif-luxury text-3xl font-bold" style={{ color: accent }}>
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {mainDate && (
                <p className="mt-2 text-xs tracking-[0.28em] text-stone-500">
                  {mainDate.day} • {mainDate.month} • {mainDate.year}
                </p>
              )}
              {guestName && (
                <div className="mt-4 rounded-xl bg-stone-50 px-4 py-2.5 text-xs text-stone-600">
                  {t.invited}: <strong className="block text-sm text-stone-900">{guestName}</strong>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setOpened(true);
                  onReveal?.();
                }}
                className="mt-6 w-full rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                {t.openBtn}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Bilingual Hero */}
      <section className="relative flex min-h-dvh-safe flex-col justify-end overflow-hidden bg-stone-900 pb-14 pt-20 text-center text-white">
        <img
          src={data.media.coverImage}
          alt="Bilingual wedding hero"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

        <div className="relative z-10 mx-auto max-w-xl px-5">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/80">{t.subtitle}</p>
          <h1 className="mt-3 font-serif-luxury text-4xl font-bold tracking-wide sm:text-6xl">
            {data.couple.groom.shortName}{' '}
            <span className="font-script-wedding font-normal text-amber-200">&amp;</span>{' '}
            {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-3 text-xs tracking-[0.32em] text-white/90">
              {mainDate.day} . {mainDate.month} . {mainDate.year}
            </p>
          )}
          {guestName && (
            <div className="mt-5 inline-block rounded-2xl border border-white/35 bg-black/35 px-6 py-2.5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-widest text-amber-200">{t.invited}</p>
              <p className="font-serif-luxury text-xl font-bold text-white">{guestName}</p>
            </div>
          )}
        </div>
      </section>

      {/* Couple & Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-12 text-center space-y-10">
        <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-xs sm:p-10">
          <Heart className="mx-auto h-6 w-6 fill-current" style={{ color: accent }} />
          <p className="mt-4 font-lora-editorial text-base italic text-stone-700">
            “{data.content.quote || 'Two hearts, one journey, forever together.'}”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            {lang === 'en'
              ? 'Together with our families, we joyfully invite you to share in our happiness as we unite in marriage.'
              : data.content.invitationMessage}
          </p>

          <div className="mt-8 grid gap-6 border-t border-stone-100 pt-7 sm:grid-cols-2">
            {[
              { label: t.groom, p: data.couple.groom },
              { label: t.bride, p: data.couple.bride },
            ].map(({ label, p }) => (
              <div key={label}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-2 border-stone-200 object-cover"
                  />
                )}
                <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-stone-400">
                  {label}
                </p>
                <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-stone-500">{p.parentTitle}</p>}
              </div>
            ))}
          </div>
        </div>

        {mainEvent && (
          <WeddingMonthCalendar dateTime={mainEvent.dateTime} accentColor={accent} lang={lang} />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
              {t.countdown}
            </p>
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          {t.schedule}
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-0.5 text-xs font-bold text-stone-700">
                      <Calendar className="h-3 w-3" /> {d.full}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-stone-900">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-stone-700">{ev.venueName}</p>
                    <p className="text-xs text-stone-500">{ev.address}</p>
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
                      {t.map}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Album */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            {t.album}
          </h3>
          <GalleryLightbox images={data.media.gallery} accentColor={accent} />
        </section>
      )}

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

      <RsvpAndWishesSection
        slug={slug}
        initialGuestName={guestName}
        initialWishes={wishes}
        showRsvp={data.settings.showRsvp}
        showWishes={data.settings.showWishes}
        accentColor={accent}
        previewMode={previewMode}
      />

      <footer className="pb-16 pt-4 text-center text-xs text-stone-500">
        <p className="font-script-wedding text-3xl" style={{ color: accent }}>
          {t.thankYou}
        </p>
      </footer>
    </div>
  );
}
