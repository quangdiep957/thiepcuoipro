'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Flower2, Heart, MapPin } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

export function BlushPinkRomanceTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#BE4B6A';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="relative min-h-dvh-safe bg-[#FFF6F8] text-[#401D28]">
      {/* Dreamy Blush Rose Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#FFEAF0] via-[#FFF6F8] to-[#FFEFF4] px-5 text-center"
          >
            <div className="w-full max-w-sm rounded-[2.2rem] border border-[#F3C5D2] bg-white/95 p-8 shadow-2xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-[#BE4B6A]">
                <Flower2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#C56E86]">
                Sweet Rose Romance
              </p>
              <h1 className="mt-2 font-script-wedding text-4xl" style={{ color: accent }}>
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-3 rounded-xl bg-rose-50 px-4 py-2 text-xs text-[#8C334C]">
                  Thân mời: <strong className="block text-sm">{guestName}</strong>
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpened(true);
                  onReveal?.();
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                <Heart className="h-4 w-4 fill-current" />
                Mở Thiệp Hồng Ngọt Ngào
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Romantic Blush Hero */}
      <section className="relative overflow-hidden px-5 pb-14 pt-12 text-center">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-rose-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/85 px-4 py-1 text-xs font-semibold text-[#BE4B6A]">
            <Heart className="h-3.5 w-3.5 fill-current" /> Forever In Love
          </span>

          <div className="mx-auto mt-6 max-w-sm overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] border-[8px] border-white shadow-xl">
            <img
              src={data.media.coverImage}
              alt="Blush wedding"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          <h1 className="mt-7 font-script-wedding text-5xl sm:text-6xl" style={{ color: accent }}>
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </h1>

          {mainDate && (
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.28em] text-[#9E5267]">
              {mainDate.weekday} • {mainDate.day} . {mainDate.month} . {mainDate.year}
            </p>
          )}

          {guestName && (
            <div className="mt-5 inline-block rounded-2xl border border-rose-200 bg-white/90 px-6 py-3 shadow-xs">
              <p className="text-[10px] uppercase tracking-widest text-[#B56A7E]">
                {data.content.greetingTitle}
              </p>
              <p className="mt-0.5 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {guestName}
              </p>
            </div>
          )}

          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#6E4450]">
            {data.content.invitationMessage}
          </p>
        </div>
      </section>

      {/* Couple + Heart Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-8 text-center space-y-10">
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { label: 'Chú Rể', p: data.couple.groom },
            { label: 'Cô Dâu', p: data.couple.bride },
          ].map(({ label, p }) => (
            <div key={label} className="rounded-3xl border border-rose-200/80 bg-white p-6 shadow-xs">
              {p.avatarUrl && (
                <img
                  src={p.avatarUrl}
                  alt={p.fullName}
                  className="mx-auto h-24 w-24 rounded-full border-4 border-rose-100 object-cover"
                />
              )}
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-[#C56E86]">
                {label}
              </p>
              <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {p.fullName}
              </h2>
              {p.parentTitle && <p className="mt-1 text-xs text-[#7E5560]">{p.parentTitle}</p>}
            </div>
          ))}
        </div>

        {mainEvent && (
          <WeddingMonthCalendar
            dateTime={mainEvent.dateTime}
            accentColor={accent}
            surfaceClass="bg-white border-rose-200/80"
            textClass="text-[#401D28]"
          />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Trình Ngày Hạnh Phúc
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-rose-200/80 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-0.5 text-xs font-bold text-[#BE4B6A]">
                      <Calendar className="h-3 w-3" /> {d.full}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-[#401D28]">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#6E4450]">{ev.venueName}</p>
                    <p className="text-xs text-[#916A74]">{ev.address}</p>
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

      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Album Cưới Lãng Mạn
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
