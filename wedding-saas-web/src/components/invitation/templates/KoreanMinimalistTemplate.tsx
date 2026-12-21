'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Play } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function KoreanMinimalistTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [entered, setEntered] = useState(previewMode);
  const accent = data.settings.primaryColor || '#5C4B43';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#FCFBF9] text-[#2B2623]">
      {/* Minimalist Magazine Splash */}
      {!entered && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FCFBF9] px-6 text-center">
          <div className="w-full max-w-xs">
            <div className="overflow-hidden rounded-t-full shadow-lg">
              <img
                src={data.media.coverImage}
                alt="Cover"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <p className="mt-5 text-[10px] uppercase tracking-[0.35em] text-stone-400">
              Wedding Invitation
            </p>
            <h1 className="mt-1 font-serif-luxury text-2xl font-medium text-stone-900">
              {data.couple.groom.shortName} & {data.couple.bride.shortName}
            </h1>
            {guestName && (
              <p className="mt-1 text-xs text-stone-500">Gửi tới: {guestName}</p>
            )}
            <button
              type="button"
              onClick={() => {
                setEntered(true);
                onReveal?.();
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-stone-900 bg-stone-900 px-7 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-stone-800"
            >
              <Play className="h-3 w-3 fill-current" />
              Mở Thiệp
            </button>
          </div>
        </div>
      )}

      {/* Editorial Full-screen Hero */}
      <section className="relative flex min-h-dvh-safe flex-col justify-between px-6 py-12 text-white">
        <img
          src={data.media.coverImage}
          alt="Pre-wedding"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/65" />

        <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-white/90">
          <span>Wedding Issue</span>
          <span>{mainDate ? `${mainDate.year}` : '2026'}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 mx-auto max-w-lg text-center"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-white/80">
            We are getting married
          </p>
          <h1 className="mt-3 font-serif-luxury text-4xl font-normal tracking-wide sm:text-5xl">
            {data.couple.groom.shortName} <span className="italic">&</span>{' '}
            {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-4 text-xs tracking-[0.3em] text-white/90">
              {mainDate.day} . {mainDate.month} . {mainDate.year} — {mainDate.time}
            </p>
          )}
          <ArrowDown className="mx-auto mt-8 h-4 w-4 animate-bounce opacity-70" />
        </motion.div>
      </section>

      {/* Quote & Greeting */}
      <section className="mx-auto max-w-xl px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-stone-400">
          {data.content.greetingTitle}
        </p>
        {guestName && (
          <p className="mt-3 font-serif-luxury text-2xl italic" style={{ color: accent }}>
            {guestName}
          </p>
        )}
        <p className="mt-5 font-serif-luxury text-lg italic leading-relaxed text-stone-700">
          “{data.content.quote || data.content.invitationMessage}”
        </p>
        <p className="mt-4 text-sm leading-relaxed text-stone-500">
          {data.content.invitationMessage}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-stone-200 py-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">Groom</p>
            <p className="mt-1 font-serif-luxury text-lg font-semibold text-stone-900">
              {data.couple.groom.fullName}
            </p>
            <p className="mt-1 text-xs text-stone-500">{data.couple.groom.parentTitle}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">Bride</p>
            <p className="mt-1 font-serif-luxury text-lg font-semibold text-stone-900">
              {data.couple.bride.fullName}
            </p>
            <p className="mt-1 text-xs text-stone-500">{data.couple.bride.parentTitle}</p>
          </div>
        </div>
      </section>

      {/* Countdown */}
      {data.settings.showCountdown && mainEvent && (
        <section className="mx-auto max-w-md px-6 pb-14">
          <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
        </section>
      )}

      {/* Editorial Schedule */}
      <section className="bg-[#F4EFEA] px-6 py-14">
        <div className="mx-auto max-w-xl">
          <p className="text-center text-[11px] uppercase tracking-[0.3em] text-stone-400">
            Schedule & Venue
          </p>
          <h3 className="mt-2 text-center font-serif-luxury text-2xl text-stone-900">
            Thông Tin Lễ Cưới
          </h3>

          <div className="mt-8 space-y-4">
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div key={ev.id} className="rounded-2xl bg-white p-6 shadow-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                        {d.time} • {d.day}/{d.month}/{d.year}
                      </p>
                      <h4 className="mt-1 font-serif-luxury text-xl text-stone-900">{ev.title}</h4>
                      <p className="mt-2 text-sm font-medium text-stone-700">{ev.venueName}</p>
                      <p className="text-xs text-stone-500">{ev.address}</p>
                    </div>
                    {ev.mapUrl && (
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-900 hover:text-white transition"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Map
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-5 py-14">
          <p className="text-center text-[11px] uppercase tracking-[0.3em] text-stone-400">
            Gallery
          </p>
          <h3 className="mb-8 mt-1 text-center font-serif-luxury text-2xl text-stone-900">
            Our Moments
          </h3>
          <GalleryLightbox images={data.media.gallery} roundedClass="rounded-lg" />
        </section>
      )}

      {data.settings.showGiftQr && (
        <section className="px-4 py-6">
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
