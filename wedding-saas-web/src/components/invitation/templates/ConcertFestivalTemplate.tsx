'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Mic2, Music4, QrCode, Sparkles, Ticket } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function ConcertFestivalTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [entered, setEntered] = useState(previewMode);
  const accent = data.settings.primaryColor || '#EC4899';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleEnter = () => {
    setEntered(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#090514] text-white">
      {/* Backstage VIP Pass Splash */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06030E] px-5"
          >
            <div className="relative w-full max-w-sm">
              {/* Lanyard Clip visual */}
              <div className="mx-auto mb-[-10px] h-8 w-16 rounded-t-xl border-2 border-fuchsia-400/50 bg-gradient-to-b from-fuchsia-500/30 to-transparent" />

              <div className="overflow-hidden rounded-3xl border border-fuchsia-500/40 bg-gradient-to-br from-[#190B2E] via-[#100720] to-[#0A192F] p-6 text-center shadow-[0_0_60px_rgba(236,72,153,0.3)]">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
                  <span>★ ALL ACCESS VIP</span>
                  <span>WORLD TOUR 2026</span>
                </div>

                <div className="mt-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-fuchsia-500 via-pink-500 to-amber-400 text-white shadow-lg">
                  <Mic2 className="h-7 w-7" />
                </div>

                <p className="mt-4 bg-gradient-to-r from-fuchsia-400 via-amber-300 to-cyan-300 bg-clip-text text-xs font-extrabold uppercase tracking-[0.35em] text-transparent">
                  LOVE FEST LIVE IN CONCERT
                </p>
                <h1 className="mt-2 font-serif-luxury text-3xl font-black tracking-tight text-white">
                  {data.couple.groom.shortName} × {data.couple.bride.shortName}
                </h1>

                {guestName && (
                  <div className="mt-4 rounded-2xl border border-cyan-400/30 bg-white/5 px-4 py-2.5">
                    <p className="text-[10px] uppercase tracking-widest text-cyan-300">
                      VIP Pass Holder • Front Row
                    </p>
                    <p className="mt-0.5 text-base font-bold text-amber-300">{guestName}</p>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-white/60">
                  <QrCode className="h-4 w-4 text-fuchsia-400" />
                  <span>GATE: FOREVER • ZONE: VIP-01</span>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleEnter}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-stone-950 shadow-lg"
                >
                  <Ticket className="h-4 w-4" />
                  Quét Vé VIP &amp; Vào Show!
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Neon Festival Poster Hero */}
      <section className="relative flex min-h-dvh-safe flex-col justify-between overflow-hidden px-5 py-10 text-center">
        <img
          src={data.media.coverImage}
          alt="Concert wedding hero"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090514]/80 via-[#250B38]/35 to-[#090514]" />

        {/* Ambient stage glows */}
        <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-20 h-64 w-64 rounded-full bg-cyan-500/25 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-300">
          <span className="inline-flex items-center gap-1">
            <Music4 className="h-3.5 w-3.5" /> LIVE ON STAGE
          </span>
          <span className="rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-0.5 text-amber-300">
            SOLD OUT FOREVER
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-xl pb-4">
          <p className="bg-gradient-to-r from-fuchsia-400 via-amber-300 to-cyan-300 bg-clip-text text-xs font-black uppercase tracking-[0.4em] text-transparent">
            ★ Headliners ★
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white drop-shadow-[0_0_25px_rgba(236,72,153,0.6)] sm:text-6xl">
            {data.couple.groom.shortName}
            <span className="mx-3 text-fuchsia-400">&amp;</span>
            {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-4 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-1.5 font-mono text-xs font-bold tracking-[0.25em] text-amber-300 backdrop-blur-md">
              {mainDate.day}.{mainDate.month}.{mainDate.year} • DOORS OPEN {mainDate.time}
            </p>
          )}
          {guestName && (
            <p className="mt-4 text-sm text-cyan-200">
              VIP Guest List: <strong className="text-white underline">{guestName}</strong>
            </p>
          )}
        </div>
      </section>

      {/* Countdown & Artist Lineup */}
      <section className="mx-auto max-w-2xl px-4 py-10">
        {data.settings.showCountdown && mainEvent && (
          <div className="mb-10">
            <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-400">
              Đếm Ngược Giờ Lên Đèn Sân Khấu
            </p>
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="dark" />
          </div>
        )}

        <div className="rounded-3xl border border-fuchsia-500/25 bg-white/5 p-6 text-center backdrop-blur-md sm:p-8">
          <Sparkles className="mx-auto h-6 w-6 text-amber-300" />
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
            {data.content.greetingTitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/80">
            {data.content.invitationMessage}
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {[
              { tag: 'LEAD VOCAL • CHÚ RỂ', p: data.couple.groom, ring: 'border-cyan-400' },
              { tag: 'MAIN STAR • CÔ DÂU', p: data.couple.bride, ring: 'border-fuchsia-400' },
            ].map(({ tag, p, ring }) => (
              <div key={tag} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                {p.avatarUrl && (
                  <img
                    src={p.avatarUrl}
                    alt={p.fullName}
                    className={`mx-auto h-24 w-24 rounded-full border-2 object-cover ${ring}`}
                  />
                )}
                <p className="mt-3 font-mono text-[10px] font-bold tracking-widest text-amber-300">
                  {tag}
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-white">{p.fullName}</h2>
                {p.parentTitle && <p className="mt-1 text-xs text-white/60">{p.parentTitle}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Festival Set Times (Events) */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <h3 className="bg-gradient-to-r from-fuchsia-400 to-cyan-300 bg-clip-text text-center text-2xl font-black uppercase tracking-wider text-transparent">
          Main Stage Set Times
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev, idx) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="relative overflow-hidden rounded-3xl border border-fuchsia-500/30 bg-gradient-to-r from-[#180C2B] to-[#111530] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-fuchsia-500/20 px-3 py-0.5 font-mono text-[11px] font-bold text-fuchsia-300">
                      STAGE 0{idx + 1} • {d.time}
                    </span>
                    <h4 className="mt-2 text-xl font-extrabold text-white">{ev.title}</h4>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {d.weekday}, {d.day}/{d.month}/{d.year}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-amber-200">{ev.venueName}</p>
                    <p className="text-xs text-white/65">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 py-2 text-xs font-extrabold text-stone-950"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Check-in Map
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
          <h3 className="mb-5 text-center text-xl font-black uppercase tracking-widest text-amber-300">
            Tour Highlights &amp; Backstage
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

      <div className="bg-[#FAF7F5] text-stone-900">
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
