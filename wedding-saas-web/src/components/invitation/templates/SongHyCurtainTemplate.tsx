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

export function SongHyCurtainTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#9E1B24';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#200709] text-[#F9EEDB]">
      {/* Double Song Hy Velvet Doors */}
      <AnimatePresence>
        {!opened && (
          <div className="fixed inset-0 z-50 flex overflow-hidden">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="relative flex h-full w-1/2 items-center justify-end border-r border-[#E2BA6C]/40 bg-gradient-to-r from-[#5D0E14] to-[#8A161F]"
            >
              <div className="m-4 hidden h-[85%] w-full rounded-l-3xl border border-[#E2BA6C]/25 sm:block" />
            </motion.div>
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="relative flex h-full w-1/2 items-center justify-start border-l border-[#E2BA6C]/40 bg-gradient-to-l from-[#5D0E14] to-[#8A161F]"
            >
              <div className="m-4 hidden h-[85%] w-full rounded-r-3xl border border-[#E2BA6C]/25 sm:block" />
            </motion.div>

            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-[#E9C985]">Lễ Thành Hôn</p>
              {guestName && (
                <p className="mt-2 text-sm text-[#F9EEDB]">
                  Trân trọng đón tiếp: <strong>{guestName}</strong>
                </p>
              )}

              <button
                type="button"
                onClick={handleOpen}
                className="mt-6 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-[#E9C985] bg-[#641016]/95 shadow-[0_0_50px_rgba(233,201,133,0.3)] transition hover:scale-105 active:scale-95"
              >
                <span className="font-display-heritage text-5xl font-bold text-[#F3D799]">囍</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3D799]">
                  Khai Màn
                </span>
              </button>

              <p className="mt-6 font-display-heritage text-2xl italic text-[#F8E2B4]">
                {data.couple.groom.shortName} & {data.couple.bride.shortName}
              </p>
              <p className="mt-2 animate-pulse text-xs text-[#E9C985]/80">
                Chạm chữ Song Hỷ để mở cửa bước vào tiệc cưới
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Invitation Body */}
      <section className="relative flex min-h-dvh-safe flex-col items-center justify-center overflow-hidden px-5 py-16 text-center">
        <img
          src={data.media.coverImage}
          alt="Ảnh cưới"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A080A]/80 via-[#2A080A]/50 to-[#200709]" />

        <div className="relative z-10 mx-auto max-w-lg rounded-[2rem] border border-[#E2BA6C]/45 bg-[#2A080B]/70 p-8 backdrop-blur-md">
          <span className="font-display-heritage text-4xl text-[#E9C985]">囍</span>
          <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-[#E9C985]">
            {data.content.greetingTitle}
          </p>
          {guestName && (
            <p className="mt-2 font-display-heritage text-2xl font-semibold text-white">
              {guestName}
            </p>
          )}

          <h1 className="mt-5 font-display-heritage text-4xl font-bold tracking-wide text-[#F9EEDB] sm:text-5xl">
            {data.couple.groom.shortName}
            <span className="my-1 block font-script-wedding text-3xl text-[#E9C985]">&</span>
            {data.couple.bride.shortName}
          </h1>

          {mainDate && (
            <div className="mt-6 inline-flex items-center gap-3 border-y border-[#E2BA6C]/40 px-5 py-2 text-xs tracking-[0.25em] text-[#F3D799]">
              <span>{mainDate.day}</span>
              <span>•</span>
              <span>THÁNG {mainDate.month}</span>
              <span>•</span>
              <span>{mainDate.year}</span>
            </div>
          )}

          <p className="mt-5 text-sm leading-relaxed text-[#F9EEDB]/80">
            {data.content.invitationMessage}
          </p>
        </div>
      </section>

      {/* Countdown & Couple */}
      <section className="mx-auto max-w-2xl px-4 py-12">
        {data.settings.showCountdown && mainEvent && (
          <div className="mb-12">
            <p className="mb-3 text-center text-xs uppercase tracking-[0.25em] text-[#E9C985]">
              Cùng đếm ngược khoảnh khắc hạnh phúc
            </p>
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor="#E9C985" variant="dark" />
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { label: 'Chú Rể', person: data.couple.groom },
            { label: 'Cô Dâu', person: data.couple.bride },
          ].map(({ label, person }) => (
            <div
              key={label}
              className="rounded-3xl border border-[#E2BA6C]/30 bg-white/5 p-6 text-center"
            >
              {person.avatarUrl && (
                <img
                  src={person.avatarUrl}
                  alt={person.fullName}
                  className="mx-auto h-28 w-28 rounded-full border-2 border-[#E2BA6C] object-cover"
                />
              )}
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-[#E9C985]">{label}</p>
              <h2 className="mt-1 font-display-heritage text-2xl font-bold text-white">
                {person.fullName}
              </h2>
              {person.parentTitle && (
                <p className="mt-1.5 text-xs text-[#F9EEDB]/70">{person.parentTitle}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-6 flex items-center justify-center gap-2 text-[#E9C985]">
          <Sparkles className="h-4 w-4" />
          <h3 className="font-display-heritage text-2xl font-bold uppercase tracking-widest">
            Thời Gian & Địa Điểm
          </h3>
        </div>
        <div className="space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#E2BA6C]/35 bg-[#320A0E] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-display-heritage text-xl font-bold text-[#F3D799]">
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F9EEDB]/90">
                      <Calendar className="h-3.5 w-3.5 text-[#E9C985]" />
                      {d.full}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-1 text-xs italic text-[#E9C985]/75">{ev.lunarDate}</p>
                    )}
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E9C985] px-4 py-2 text-xs font-bold text-[#2C090C] hover:bg-[#f4dca6]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Bản đồ
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-white">{ev.venueName}</p>
                <p className="text-xs text-[#F9EEDB]/70">{ev.address}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-10">
          <h3 className="mb-6 text-center font-display-heritage text-2xl font-bold uppercase tracking-widest text-[#E9C985]">
            Khoảnh Khắc Hạnh Phúc
          </h3>
          <GalleryLightbox images={data.media.gallery} />
        </section>
      )}

      {/* Gift QR */}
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

      {/* RSVP */}
      <div className="bg-[#FAF5EE] text-stone-900">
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
    </div>
  );
}
