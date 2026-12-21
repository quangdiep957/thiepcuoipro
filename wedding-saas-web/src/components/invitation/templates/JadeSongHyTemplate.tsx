'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function JadeSongHyTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#0D4A3E';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#F3F8F6] text-[#0E2F28]">
      {/* Imperial Jade Medallion Reveal */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#08332A] via-[#0D4A3E] to-[#062620] px-5 text-center text-[#F3E2BE]"
          >
            <div className="w-full max-w-sm rounded-[2.2rem] border border-[#E5C484]/45 bg-[#093A30]/85 p-8 shadow-2xl backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E5C484]">
                Cơi Trầu Giao Duyên • Song Hỷ
              </p>
              {guestName && (
                <p className="mt-2 text-sm text-[#F3E2BE]">
                  Trân trọng kính mời: <strong className="text-white">{guestName}</strong>
                </p>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                className="mx-auto mt-7 flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-[#E5C484] bg-gradient-to-br from-[#126253] to-[#083028] shadow-[0_0_45px_rgba(229,196,132,0.3)] ring-8 ring-[#E5C484]/15"
              >
                <span className="font-display-heritage text-5xl font-bold text-[#F5DCAA]">囍</span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[#E5C484]">
                  Mở Thiệp Ngọc
                </span>
              </motion.button>

              <h1 className="mt-6 font-display-heritage text-3xl font-bold text-[#FFF4DC]">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {mainDate && (
                <p className="mt-1.5 text-xs tracking-[0.28em] text-[#E5C484]">
                  {mainDate.day} • {mainDate.month} • {mainDate.year}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Imperial Jade Arch */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0A3D33] to-[#0E4F42] px-5 pb-16 pt-12 text-center text-[#F8EDD6]">
        <div className="mx-auto max-w-xl">
          <div className="flex items-center justify-center gap-3 text-[#E5C484]">
            <span className="h-px w-10 bg-[#E5C484]/50" />
            <span className="font-display-heritage text-2xl">囍</span>
            <span className="h-px w-10 bg-[#E5C484]/50" />
          </div>
          <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-[#E5C484]">
            Trăm Năm Hòa Hợp • Bách Niên Giai Lão
          </p>

          {/* Arch Portrait */}
          <div className="mx-auto mt-7 max-w-xs overflow-hidden rounded-t-[10rem] rounded-b-3xl border-4 border-[#E5C484]/70 shadow-2xl">
            <img
              src={data.media.coverImage}
              alt="Song Hỷ Xanh Ngọc"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          <h1 className="mt-7 font-display-heritage text-4xl font-bold text-[#FFF6E5] sm:text-5xl">
            {data.couple.groom.shortName}{' '}
            <span className="font-script-wedding font-normal text-[#E5C484]">&amp;</span>{' '}
            {data.couple.bride.shortName}
          </h1>

          {mainDate && (
            <p className="mt-3 text-sm tracking-[0.3em] text-[#E5C484]">
              {mainDate.day} . {mainDate.month} . {mainDate.year}
            </p>
          )}

          {guestName && (
            <div className="mt-6 inline-block rounded-2xl border border-[#E5C484]/50 bg-black/20 px-6 py-3 backdrop-blur-xs">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#E5C484]">
                {data.content.greetingTitle}
              </p>
              <p className="mt-1 font-display-heritage text-2xl font-bold text-white">
                {guestName}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Porcelain Heritage Body */}
      <section className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-[2rem] border-2 border-[#0D4A3E]/25 bg-white p-6 text-center shadow-sm sm:p-10">
          <Sparkles className="mx-auto h-6 w-6 text-[#C59A4B]" />
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            {data.content.invitationMessage}
          </p>

          <div className="mt-8 grid gap-6 border-y border-[#DCECE6] py-7 sm:grid-cols-2">
            {[
              { label: 'Nhà Trai • Chú Rể', p: data.couple.groom },
              { label: 'Nhà Gái • Cô Dâu', p: data.couple.bride },
            ].map(({ label, p }) => (
              <div key={label}>
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-2 border-[#E5C484] object-cover"
                  />
                )}
                <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-[#C59A4B]">
                  {label}
                </p>
                <h2 className="mt-1 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-stone-500">{p.parentTitle}</p>}
              </div>
            ))}
          </div>

          {data.settings.showCountdown && mainEvent && (
            <div className="mt-8">
              <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
            </div>
          )}
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-display-heritage text-3xl font-bold" style={{ color: accent }}>
          Nghi Lễ &amp; Tiệc Mừng
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#C6DFD6] bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#C59A4B]">
                      <Calendar className="h-3.5 w-3.5" />
                      {d.full}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-0.5 text-xs italic text-stone-500">({ev.lunarDate})</p>
                    )}
                    <p className="mt-2.5 text-sm font-semibold text-stone-800">{ev.venueName}</p>
                    <p className="text-xs text-stone-500">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#FFF4DC]"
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
          <h3 className="mb-6 text-center font-display-heritage text-3xl font-bold" style={{ color: accent }}>
            Album Ngọc Duyên
          </h3>
          <GalleryLightbox images={data.media.gallery} />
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
