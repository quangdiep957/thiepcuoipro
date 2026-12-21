'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Coffee, MapPin, Sparkles } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

export function MochaBrownTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#5E4032';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="relative min-h-dvh-safe bg-[#F5EFE9] text-[#35241C]">
      {/* Warm Mocha Minimalist Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#EFE6DC] px-5 text-center"
          >
            <div className="w-full max-w-sm rounded-[2rem] border border-[#D7C3B0] bg-[#FAF6F1] p-7 shadow-2xl">
              <div className="mx-auto w-44 overflow-hidden rounded-t-full border-4 border-white shadow-md">
                <img
                  src={data.media.coverImage}
                  alt="Mocha Wedding"
                  className="aspect-[3/4] w-full object-cover sepia-[0.1]"
                />
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#9A7B68]">
                The Wedding Of
              </p>
              <h1 className="mt-2 font-serif-luxury text-3xl font-bold" style={{ color: accent }}>
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-2 text-xs text-[#6B5144]">
                  Trân trọng mời: <strong>{guestName}</strong>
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
                <Sparkles className="h-4 w-4" />
                Mở Thiệp Nâu Trầm
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Warm Earthy Hero */}
      <section className="relative flex min-h-dvh-safe flex-col justify-end overflow-hidden bg-[#2E1F18] pb-14 pt-20 text-center text-[#FAF3EB]">
        <img
          src={data.media.coverImage}
          alt="Mocha editorial cover"
          className="absolute inset-0 h-full w-full object-cover sepia-[0.14] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A1B14] via-[#2A1B14]/30 to-black/20" />

        <div className="relative z-10 mx-auto max-w-xl px-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC4AA]/50 bg-black/25 px-4 py-1 text-[10px] uppercase tracking-[0.32em] text-[#F1D8BF] backdrop-blur-xs">
            <Coffee className="h-3 w-3" /> Autumn Mocha Edition
          </span>
          <h1 className="mt-4 font-serif-luxury text-4xl font-bold tracking-wide sm:text-5xl">
            {data.couple.groom.shortName}{' '}
            <span className="font-script-wedding font-normal text-[#E8C8A8]">&amp;</span>{' '}
            {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-3 text-xs tracking-[0.32em] text-[#F0D6BC]">
              {mainDate.day} • {mainDate.month} • {mainDate.year}
            </p>
          )}
          {guestName && (
            <div className="mt-5 inline-block rounded-2xl border border-[#DFC4AA]/40 bg-[#3B261C]/75 px-6 py-2.5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-widest text-[#E5C6A7]">
                {data.content.greetingTitle}
              </p>
              <p className="font-serif-luxury text-xl font-bold text-white">{guestName}</p>
            </div>
          )}
        </div>
      </section>

      {/* Couple & Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-12 text-center space-y-10">
        <div className="rounded-3xl border border-[#DFCDBE] bg-[#FCF9F6] p-7 shadow-xs sm:p-10">
          <p className="font-lora-editorial text-base italic leading-relaxed text-[#5C4336]">
            “{data.content.quote || data.content.invitationMessage}”
          </p>
          <p className="mt-3 text-sm text-[#7A6052]">{data.content.invitationMessage}</p>

          <div className="mt-8 grid gap-6 border-t border-[#EAE0D5] pt-7 sm:grid-cols-2">
            {[
              { role: 'Groom • Chú Rể', p: data.couple.groom },
              { role: 'Bride • Cô Dâu', p: data.couple.bride },
            ].map(({ role, p }) => (
              <div key={role}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-4 border-[#EFE5DB] object-cover"
                  />
                )}
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#A2816D]">
                  {role}
                </p>
                <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-[#7A6052]">{p.parentTitle}</p>}
              </div>
            ))}
          </div>
        </div>

        {mainEvent && (
          <WeddingMonthCalendar
            dateTime={mainEvent.dateTime}
            accentColor={accent}
            surfaceClass="bg-[#FCF9F6] border-[#DFCDBE]"
            textClass="text-[#35241C]"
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
          Lịch Trình Hôn Lễ
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-[#DFCDBE] bg-[#FCF9F6] p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE4D9] px-3 py-0.5 text-xs font-bold text-[#5E4032]">
                      <Calendar className="h-3 w-3" /> {d.full}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-[#35241C]">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#5C4336]">{ev.venueName}</p>
                    <p className="text-xs text-[#856A5C]">{ev.address}</p>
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
            Kỷ Niệm Ngọt Ngào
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
