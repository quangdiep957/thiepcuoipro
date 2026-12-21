'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Waves } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

export function OceanBlueTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#2B4C6F';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="relative min-h-dvh-safe bg-[#F2F6FA] text-[#1D354D]">
      {/* Serenity Dusty Blue Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#E5EFF8] to-[#F4F8FC] px-5 text-center"
          >
            <div className="w-full max-w-sm rounded-[2rem] border border-[#C6DAEC] bg-white/95 p-8 shadow-2xl">
              <Waves className="mx-auto h-8 w-8" style={{ color: accent }} />
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#5B7FA3]">
                Serenity Blue Wedding
              </p>
              <h1 className="mt-2 font-script-wedding text-4xl" style={{ color: accent }}>
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {mainDate && (
                <p className="mt-2 text-xs font-semibold tracking-[0.25em] text-[#6B8DAE]">
                  {mainDate.day} • {mainDate.month} • {mainDate.year}
                </p>
              )}
              {guestName && (
                <p className="mt-3 rounded-xl bg-[#EEF5FB] px-4 py-2 text-xs text-[#2B4C6F]">
                  Trân trọng kính mời: <strong className="block text-sm">{guestName}</strong>
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpened(true);
                  onReveal?.();
                }}
                className="mt-6 w-full rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                Mở Thiệp Xanh Thanh Lịch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dusty Blue Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#23415F] via-[#2B4C6F] to-[#1E3650] px-5 pb-16 pt-12 text-center text-white">
        <div className="mx-auto max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#BFD8F0]">
            Something Blue • Forever You
          </p>
          <div className="mx-auto mt-6 max-w-xs overflow-hidden rounded-t-[11rem] rounded-b-3xl border-[6px] border-white/85 shadow-2xl">
            <img
              src={data.media.coverImage}
              alt="Blue Wedding"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <h1 className="mt-7 font-script-wedding text-5xl text-white sm:text-6xl">
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-2 text-xs font-semibold tracking-[0.3em] text-[#CBE0F5]">
              {mainDate.day} . {mainDate.month} . {mainDate.year}
            </p>
          )}
          {guestName && (
            <div className="mt-5 inline-block rounded-2xl border border-white/30 bg-white/10 px-6 py-2.5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-widest text-[#CBE0F5]">
                {data.content.greetingTitle}
              </p>
              <p className="font-serif-luxury text-xl font-bold text-white">{guestName}</p>
            </div>
          )}
        </div>
      </section>

      {/* Couple + Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-12 text-center space-y-10">
        <div className="rounded-3xl border border-[#D4E3F0] bg-white p-7 shadow-xs sm:p-10">
          <p className="font-lora-editorial text-base italic text-[#385878]">
            “{data.content.quote || data.content.invitationMessage}”
          </p>
          <p className="mt-3 text-sm text-[#587490]">{data.content.invitationMessage}</p>
          <div className="mt-8 grid gap-6 border-t border-[#E6EFF7] pt-7 sm:grid-cols-2">
            {[
              { label: 'Chú Rể', p: data.couple.groom },
              { label: 'Cô Dâu', p: data.couple.bride },
            ].map(({ label, p }) => (
              <div key={label}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-4 border-[#E3EEF8] object-cover"
                  />
                )}
                <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-[#6D8FAE]">
                  {label}
                </p>
                <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-[#647E99]">{p.parentTitle}</p>}
              </div>
            ))}
          </div>
        </div>

        {mainEvent && (
          <WeddingMonthCalendar
            dateTime={mainEvent.dateTime}
            accentColor={accent}
            surfaceClass="bg-white border-[#D4E3F0]"
            textClass="text-[#1D354D]"
          />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Trình Lễ Cưới
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-[#D4E3F0] bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FA] px-3 py-0.5 text-xs font-bold text-[#2B4C6F]">
                      <Calendar className="h-3 w-3" /> {d.full}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-[#1D354D]">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#385878]">{ev.venueName}</p>
                    <p className="text-xs text-[#647E99]">{ev.address}</p>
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
            Album Kỷ Niệm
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
