'use client';

import { useState } from 'react';
import { Leaf, MapPin, Sparkles } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function GreeneryWatercolorTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [entered, setEntered] = useState(previewMode);
  const accent = data.settings.primaryColor || '#3E5C46';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#F3F7F2] text-[#243629]">
      {!entered && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#EDF4EC] px-6 text-center">
          <div className="w-full max-w-sm rounded-[2rem] border border-[#BFD3C0] bg-white/95 p-8 shadow-xl">
            <Leaf className="mx-auto h-9 w-9" style={{ color: accent }} />
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#5B7761]">
              Garden Wedding Invitation
            </p>
            <h1 className="mt-3 font-serif-luxury text-3xl font-bold" style={{ color: accent }}>
              {data.couple.groom.shortName} & {data.couple.bride.shortName}
            </h1>
            {guestName && (
              <p className="mt-2 text-sm text-[#4A6350]">
                Thân mời: <strong>{guestName}</strong>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setEntered(true);
                onReveal?.();
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
              style={{ backgroundColor: accent }}
            >
              <Sparkles className="h-4 w-4" />
              Mở Thiệp Vườn Xanh
            </button>
          </div>
        </div>
      )}

      {/* Botanical Hero */}
      <section className="relative overflow-hidden px-5 pb-14 pt-12 text-center">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#CFE2CE]/55 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-32 h-72 w-72 rounded-full bg-[#DCE9D5]/70 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B8CEBA] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#3E5C46]">
            <Leaf className="h-3.5 w-3.5" />
            <span>Together Forever</span>
          </div>

          <div className="mx-auto mt-6 max-w-sm overflow-hidden rounded-t-[12rem] rounded-b-3xl border-8 border-white shadow-xl">
            <img
              src={data.media.coverImage}
              alt="Garden wedding"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          <h1 className="mt-7 font-script-wedding text-5xl sm:text-6xl" style={{ color: accent }}>
            {data.couple.groom.shortName} & {data.couple.bride.shortName}
          </h1>

          {mainDate && (
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#5B7761]">
              {mainDate.day} • {mainDate.month} • {mainDate.year}
            </p>
          )}

          {guestName && (
            <div className="mt-6 inline-block rounded-2xl border border-[#C6DBC7] bg-white/90 px-6 py-3 shadow-xs">
              <p className="text-[11px] uppercase tracking-widest text-[#6E8B74]">
                {data.content.greetingTitle}
              </p>
              <p className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {guestName}
              </p>
            </div>
          )}

          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#4A6350]">
            {data.content.invitationMessage}
          </p>
        </div>
      </section>

      {/* Countdown & Couple */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        {data.settings.showCountdown && mainEvent && (
          <div className="mb-10">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { title: 'Chú Rể', p: data.couple.groom },
            { title: 'Cô Dâu', p: data.couple.bride },
          ].map(({ title, p }) => (
            <div
              key={title}
              className="rounded-3xl border border-[#CFE0D0] bg-white/90 p-6 text-center shadow-xs"
            >
              {p.avatarUrl && (
                <img
                  src={p.avatarUrl}
                  alt={p.fullName}
                  className="mx-auto h-24 w-24 rounded-full border-4 border-[#E5EFE5] object-cover"
                />
              )}
              <span className="mt-3 inline-block text-[11px] uppercase tracking-widest text-[#6E8B74]">
                {title}
              </span>
              <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {p.fullName}
              </h2>
              <p className="mt-1 text-xs text-[#5B7761]">{p.parentTitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 py-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Trình Ngày Vui
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#CFE0D0] bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#E8F1E8] px-3 py-0.5 text-xs font-semibold text-[#3E5C46]">
                      {d.time} — {d.day}/{d.month}/{d.year}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-[#243629]">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#3E5C46]">{ev.venueName}</p>
                    <p className="text-xs text-[#5B7761]">{ev.address}</p>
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
        <section className="mx-auto max-w-3xl px-4 py-10">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Album Cưới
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
