'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Heart, MailOpen, MapPin } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

export function CrimsonEnvelopeTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#7E1920';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="relative min-h-dvh-safe bg-[#FBF7F2] text-[#2D1819]">
      {/* Boutique Pull-Out Cream Card & Crimson Envelope Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.65 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F6EFE6] px-5"
          >
            <div className="w-full max-w-sm">
              {/* Cream Letter peeking out */}
              <div className="mx-4 -mb-6 rounded-t-3xl border border-[#DFCBB5] bg-[#FFFDF9] px-6 pb-10 pt-7 text-center shadow-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#9A6B5C]">
                  Wedding Invitation
                </p>
                <h1 className="mt-2 font-script-wedding text-4xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                {mainDate && (
                  <p className="mt-1 font-serif-luxury text-xs tracking-[0.25em] text-stone-500">
                    {mainDate.day} • {mainDate.month} • {mainDate.year}
                  </p>
                )}
              </div>

              {/* Crimson Velvet Pocket */}
              <div
                className="relative overflow-hidden rounded-3xl px-6 pb-8 pt-10 text-center text-[#F9EAD6] shadow-2xl"
                style={{ backgroundColor: accent }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/25 to-transparent" />
                {guestName && (
                  <div className="mb-5">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#E8CBA2]">
                      Trân trọng kính mời
                    </p>
                    <p className="mt-1 font-serif-luxury text-xl font-bold text-white">
                      {guestName}
                    </p>
                  </div>
                )}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setOpened(true);
                    onReveal?.();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F0D5A8] bg-[#FFFBF4] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.2em] shadow-lg"
                  style={{ color: accent }}
                >
                  <MailOpen className="h-4 w-4" />
                  Mở Thiệp Mời
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Boutique Mobile-First Editorial Hero */}
      <section className="relative overflow-hidden bg-[#5D1217] px-5 pb-14 pt-12 text-center text-[#FBF2E4]">
        <div className="mx-auto max-w-lg">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E6C391]">
            Thiệp Mời Thành Hôn
          </p>
          <h1 className="mt-3 font-script-wedding text-5xl text-[#FFF5E2] sm:text-6xl">
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </h1>

          {/* Arch Portrait Frame */}
          <div className="mx-auto mt-7 max-w-xs overflow-hidden rounded-t-[11rem] rounded-b-3xl border-[6px] border-[#F9EFE1]/90 shadow-2xl">
            <img
              src={data.media.coverImage}
              alt="Ảnh cưới"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          {mainDate && (
            <div className="mt-6 flex items-center justify-center gap-4 text-xs tracking-[0.28em] text-[#F1D4A5]">
              <span>{mainDate.weekday.toUpperCase()}</span>
              <span>|</span>
              <span className="font-serif-luxury text-lg font-bold text-white">
                {mainDate.day}.{mainDate.month}.{mainDate.year}
              </span>
            </div>
          )}

          {guestName && (
            <div className="mt-5 inline-block rounded-2xl border border-[#E6C391]/40 bg-black/20 px-6 py-3 backdrop-blur-xs">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#E6C391]">
                {data.content.greetingTitle}
              </p>
              <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
            </div>
          )}
        </div>
      </section>

      {/* Formal Family & Heart Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-12 text-center space-y-10">
        <div className="rounded-3xl border border-[#E7D8C8] bg-white p-7 shadow-xs sm:p-10">
          <Heart className="mx-auto h-6 w-6 fill-current" style={{ color: accent }} />
          <p className="mt-4 font-serif-luxury text-lg italic leading-relaxed text-stone-700">
            “{data.content.quote || data.content.invitationMessage}”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-500">
            {data.content.invitationMessage}
          </p>

          <div className="mt-8 grid gap-6 border-t border-stone-100 pt-7 sm:grid-cols-2">
            {[
              { side: 'Nhà Trai • Chú Rể', p: data.couple.groom },
              { side: 'Nhà Gái • Cô Dâu', p: data.couple.bride },
            ].map(({ side, p }) => (
              <div key={side}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-2 border-[#E6C391] object-cover"
                  />
                )}
                <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-stone-400">
                  {side}
                </p>
                <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-stone-500">{p.parentTitle}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Save The Date Heart Calendar */}
        {mainEvent && (
          <WeddingMonthCalendar dateTime={mainEvent.dateTime} accentColor={accent} />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="paper" />
          </div>
        )}
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Thời Gian &amp; Địa Điểm
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#E7D8C8] bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                      <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                      {d.full}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-0.5 text-xs italic text-stone-500">({ev.lunarDate})</p>
                    )}
                    <p className="mt-2.5 text-sm font-bold text-stone-900">{ev.venueName}</p>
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
                      Chỉ đường
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Album Ảnh Cưới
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
    </div>
  );
}
