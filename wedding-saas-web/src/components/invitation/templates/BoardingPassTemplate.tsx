'use client';

import { useState } from 'react';
import { Calendar, MapPin, Plane, Ticket } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function BoardingPassTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [checkedIn, setCheckedIn] = useState(previewMode);
  const accent = data.settings.primaryColor || '#1E3A5F';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#EEF2F6] text-[#14253B]">
      {/* Check-in Boarding Splash */}
      {!checkedIn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5 text-white"
          style={{ background: `linear-gradient(135deg, ${accent}, #0F1F36)` }}
        >
          <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/10 p-7 text-center backdrop-blur-md">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-[#14253B]">
              <Plane className="h-7 w-7" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-300">
              Wedding Airlines • Flight LOVE2026
            </p>
            <h1 className="mt-2 font-serif-luxury text-3xl font-bold">
              {data.couple.groom.shortName} & {data.couple.bride.shortName}
            </h1>
            {guestName && (
              <p className="mt-2 text-sm text-white/85">
                Hành khách VIP: <strong className="text-amber-300">{guestName}</strong>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setCheckedIn(true);
                onReveal?.();
              }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#14253B] shadow-lg transition hover:bg-amber-300"
            >
              <Ticket className="h-4 w-4" />
              CHECK-IN & NHẬN VÉ CƯỚI
            </button>
          </div>
        </div>
      )}

      {/* Luxury Boarding Pass Hero */}
      <section className="mx-auto max-w-2xl px-4 pb-10 pt-8 sm:pt-12">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
          {/* Top Airline Header */}
          <div
            className="flex items-center justify-between px-6 py-4 text-white"
            style={{ backgroundColor: accent }}
          >
            <div className="flex items-center gap-2">
              <Plane className="h-5 w-5 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-[0.25em]">
                Wedding Boarding Pass
              </span>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-0.5 font-mono text-xs font-semibold text-amber-200">
              FIRST CLASS
            </span>
          </div>

          {/* Photo Banner */}
          <div className="relative h-64 sm:h-80">
            <img
              src={data.media.coverImage}
              alt="Couple travel wedding"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <p className="text-[11px] uppercase tracking-[0.3em] text-amber-300">
                Flight To Forever
              </p>
              <h1 className="mt-1 font-serif-luxury text-3xl font-bold sm:text-4xl">
                {data.couple.groom.shortName} & {data.couple.bride.shortName}
              </h1>
            </div>
          </div>

          {/* Route Section */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">From</p>
                <p className="font-mono text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
                  SGL
                </p>
                <p className="text-xs text-slate-500">Single Life</p>
              </div>
              <div className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-center gap-2">
                  <span className="h-px flex-1 border-t border-dashed border-slate-300" />
                  <Plane className="h-5 w-5 rotate-45" style={{ color: accent }} />
                  <span className="h-px flex-1 border-t border-dashed border-slate-300" />
                </div>
                <span className="mt-1 font-mono text-[10px] text-slate-400">DIRECT • FOREVER</span>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-slate-400">To</p>
                <p className="font-mono text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
                  MRD
                </p>
                <p className="text-xs text-slate-500">Happily Married</p>
              </div>
            </div>

            {/* Perforated Divider */}
            <div className="my-6 border-t-2 border-dashed border-slate-200" />

            {/* Ticket Details Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Passenger</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  {guestName || 'Quý Khách VIP'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Date</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                  {mainDate ? `${mainDate.day}/${mainDate.month}/${mainDate.year}` : '2026'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Boarding</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                  {mainDate?.time || '17:30'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Gate / Seat</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-amber-600">LOVE • 01A</p>
              </div>
            </div>

            <p className="mt-6 rounded-2xl bg-slate-50 p-4 text-center text-sm leading-relaxed text-slate-600">
              {data.content.invitationMessage}
            </p>
          </div>
        </div>
      </section>

      {/* Countdown */}
      {data.settings.showCountdown && mainEvent && (
        <section className="mx-auto max-w-xl px-4 pb-10">
          <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
        </section>
      )}

      {/* Flight Itinerary (Events) */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Trình Chuyến Bay Hạnh Phúc
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev, i) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-amber-600">
                      CHẶNG 0{i + 1}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-slate-900">{ev.title}</h4>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                      <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                      {d.full}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-800">{ev.venueName}</p>
                    <p className="text-xs text-slate-500">{ev.address}</p>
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
                      Bản đồ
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
            Nhật Ký Hành Trình
          </h3>
          <GalleryLightbox images={data.media.gallery} defaultMode="polaroid" accentColor={accent} />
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
