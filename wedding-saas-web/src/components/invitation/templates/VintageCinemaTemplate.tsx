'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clapperboard, Film, MapPin, Star, Ticket } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function VintageCinemaTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [admitted, setAdmitted] = useState(previewMode);
  const accent = data.settings.primaryColor || '#D4A359';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleAdmit = () => {
    setAdmitted(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#120E0D] text-[#F5EAD6]">
      {/* Vintage Cinema Ticket Tear-Off Splash */}
      <AnimatePresence>
        {!admitted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.65 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A09] px-5"
          >
            <div className="w-full max-w-sm">
              <div className="overflow-hidden rounded-3xl border-2 border-[#D4A359]/60 bg-gradient-to-b from-[#231915] to-[#140E0C] shadow-[0_0_60px_rgba(212,163,89,0.2)]">
                <div className="flex items-center justify-between border-b border-dashed border-[#D4A359]/40 bg-[#8B1E24] px-5 py-3 text-[#F9E7C4]">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.25em]">
                    <Film className="h-4 w-4" />
                    Premiere Ticket
                  </span>
                  <span className="font-mono text-xs font-bold">ADMIT ONE</span>
                </div>

                <div className="p-7 text-center">
                  <div className="flex items-center justify-center gap-1 text-[#D4A359]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-[#C9A875]">
                    A Love Story Film
                  </p>
                  <h1 className="mt-3 font-serif-luxury text-3xl font-bold tracking-wide text-[#FFF4DE]">
                    {data.couple.groom.shortName}
                    <span className="mx-2 font-script-wedding text-2xl text-[#D4A359]">&</span>
                    {data.couple.bride.shortName}
                  </h1>
                  {mainDate && (
                    <p className="mt-2 font-mono text-xs tracking-[0.25em] text-[#D4A359]">
                      SHOWTIME: {mainDate.day}.{mainDate.month}.{mainDate.year} • {mainDate.time}
                    </p>
                  )}

                  {guestName && (
                    <div className="mt-4 rounded-xl border border-[#D4A359]/30 bg-black/30 px-4 py-2.5">
                      <p className="text-[10px] uppercase tracking-widest text-[#C9A875]">
                        VIP Guest Seat
                      </p>
                      <p className="mt-0.5 font-serif-luxury text-base font-bold text-white">
                        {guestName}
                      </p>
                    </div>
                  )}

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleAdmit}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4A359] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#1A120F] shadow-lg hover:bg-[#e2b46c]"
                  >
                    <Ticket className="h-4 w-4" />
                    Xé Vé Vào Rạp & Bật Nhạc
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Movie Poster Hero */}
      <section className="relative flex min-h-dvh-safe flex-col justify-between overflow-hidden px-5 py-10 text-center">
        <img
          src={data.media.coverImage}
          alt="Wedding Movie Poster"
          className="absolute inset-0 h-full w-full object-cover sepia-[0.22] contrast-[1.06] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-[#120E0D]" />

        <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E6C792]">
          <span>★ Official Premiere</span>
          <span>Rated: Forever Love</span>
        </div>

        <div className="relative z-10 mx-auto max-w-xl pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#D4A359]">
            Starring
          </p>
          <h1 className="mt-3 font-serif-luxury text-4xl font-bold uppercase tracking-wider text-[#FFF7E6] drop-shadow-lg sm:text-6xl">
            {data.couple.groom.shortName}
            <span className="my-1 block font-script-wedding text-3xl normal-case text-[#D4A359] sm:text-4xl">
              &amp;
            </span>
            {data.couple.bride.shortName}
          </h1>

          {guestName && (
            <div className="mt-6 inline-block rounded-full border border-[#D4A359]/50 bg-black/55 px-6 py-2 backdrop-blur-md">
              <span className="text-xs text-[#E6C792]">
                Khách mời danh dự: <strong className="text-white">{guestName}</strong>
              </span>
            </div>
          )}

          {/* Classic Cinema Billing Block */}
          <div className="mt-8 border-t border-[#D4A359]/30 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4C3A3]/80">
            DIRECTED BY DESTINY • PRODUCED BY TWO FAMILIES • MUSIC BY HEARTBEATS •{' '}
            {mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}
          </div>
        </div>
      </section>

      {/* Synopsis & Cast */}
      <section className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-3xl border border-[#D4A359]/30 bg-[#1B1513] p-6 text-center sm:p-9">
          <Clapperboard className="mx-auto h-7 w-7 text-[#D4A359]" />
          <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#D4A359]">
            {data.content.greetingTitle}
          </p>
          <p className="mt-3 font-serif-luxury text-lg italic leading-relaxed text-[#FFF3DB]">
            “{data.content.quote || data.content.invitationMessage}”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#C9B99F]">
            {data.content.invitationMessage}
          </p>

          <div className="mt-8 grid gap-5 border-t border-[#D4A359]/20 pt-7 sm:grid-cols-2">
            {[
              { role: 'NAM CHÍNH • CHÚ RỂ', p: data.couple.groom },
              { role: 'NỮ CHÍNH • CÔ DÂU', p: data.couple.bride },
            ].map(({ role, p }) => (
              <div key={role} className="rounded-2xl bg-black/30 p-4">
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className="mx-auto h-24 w-24 rounded-full border-2 border-[#D4A359] object-cover sepia-[0.15]"
                  />
                )}
                <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#D4A359]">{role}</p>
                <h2 className="mt-1 font-serif-luxury text-xl font-bold text-white">
                  {p.fullName}
                </h2>
                {p.parentTitle && <p className="mt-1 text-xs text-[#C9B99F]/80">{p.parentTitle}</p>}
              </div>
            ))}
          </div>

          {data.settings.showCountdown && mainEvent && (
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#D4A359]">
                Đếm ngược giờ công chiếu
              </p>
              <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="dark" />
            </div>
          )}
        </div>
      </section>

      {/* Film-Strip Love Story */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-2xl px-4 py-8">
          <h3 className="text-center font-serif-luxury text-2xl font-bold text-[#F5D79E]">
            Các Phân Cảnh Đáng Nhớ
          </h3>
          <div className="mt-6 space-y-4">
            {data.content.loveStory.map((s, idx) => (
              <div
                key={idx}
                className="flex gap-4 rounded-2xl border border-[#D4A359]/25 bg-[#1B1513] p-5"
              >
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#D4A359]/15 font-mono text-xs font-bold text-[#D4A359]">
                  <span>SC</span>
                  <span>0{idx + 1}</span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#D4A359]">{s.year}</span>
                  <h4 className="font-serif-luxury text-lg font-bold text-white">{s.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#C9B99F]">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Showtimes (Events) */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <h3 className="text-center font-serif-luxury text-2xl font-bold text-[#F5D79E]">
          Lịch Công Chiếu (Showtimes)
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#D4A359]/35 bg-[#1B1513] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded bg-[#8B1E24] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F9E7C4]">
                      {d.time} • {d.day}/{d.month}/{d.year}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-white">
                      {ev.title}
                    </h4>
                    {ev.lunarDate && (
                      <p className="text-xs italic text-[#C9A875]">{ev.lunarDate}</p>
                    )}
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#F5EAD6]">
                      <Calendar className="h-3.5 w-3.5 text-[#D4A359]" />
                      {ev.venueName}
                    </p>
                    <p className="text-xs text-[#C9B99F]">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A359] px-4 py-2 text-xs font-bold text-[#1A120F] hover:bg-[#e5b86e]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Đường tới rạp
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Still Frames Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-10">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold text-[#F5D79E]">
            Thước Phim Kỷ Niệm
          </h3>
          <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" defaultMode="slideshow" accentColor={accent} />
        </section>
      )}

      {data.settings.showGiftQr && (
        <section className="px-4 py-8">
          <GiftQrSection
            groomName={data.couple.groom.fullName}
            brideName={data.couple.bride.fullName}
            groomBank={data.couple.groom.bank}
            brideBank={data.couple.bride.bank}
            accentColor="#8B1E24"
          />
        </section>
      )}

      <div className="bg-[#FAF5EE] text-stone-900">
        <RsvpAndWishesSection
          slug={slug}
          initialGuestName={guestName}
          initialWishes={wishes}
          showRsvp={data.settings.showRsvp}
          showWishes={data.settings.showWishes}
          accentColor="#8B1E24"
          previewMode={previewMode}
        />
      </div>
    </div>
  );
}
