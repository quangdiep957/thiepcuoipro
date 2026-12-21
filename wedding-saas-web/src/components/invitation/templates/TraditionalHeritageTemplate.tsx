'use client';

import { useState } from 'react';
import { Calendar, MapPin, Volume2 } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function TraditionalHeritageTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [entered, setEntered] = useState(previewMode);
  const accent = data.settings.primaryColor || '#7A1C1C';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="paper-texture min-h-dvh-safe bg-[#F9F1E4] text-[#3B1D1A]">
      {!entered && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F9F1E4] px-5">
          <div className="w-full max-w-sm rounded-3xl border-2 border-[#7A1C1C] p-2 shadow-xl">
            <div className="rounded-2xl border border-[#C69C6D] bg-[#FFFBF4] px-6 py-10 text-center">
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl border-2 border-[#7A1C1C] font-display-heritage text-3xl font-bold text-[#7A1C1C]"
                style={{ borderColor: accent, color: accent }}
              >
                囍
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#8F6842]">
                Thiệp Hồng Báo Hỷ
              </p>
              <h1
                className="mt-3 font-display-heritage text-3xl font-bold"
                style={{ color: accent }}
              >
                {data.couple.groom.shortName} & {data.couple.bride.shortName}
              </h1>
              {guestName && (
                <p className="mt-3 text-sm text-stone-700">
                  Kính mời: <strong className="text-[#7A1C1C]">{guestName}</strong>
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
                <Volume2 className="h-4 w-4" />
                Mở Thiệp Cưới
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Formal Heritage Card */}
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <div className="rounded-[2rem] border-2 border-[#7A1C1C]/80 bg-[#FFFBF4] p-2 shadow-lg">
          <div className="rounded-[1.6rem] border border-[#C69C6D]/80 px-5 py-10 text-center sm:px-10">
            {/* Triện Son Stamp */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#C69C6D]" />
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border-2 font-display-heritage text-2xl font-bold"
                style={{ borderColor: accent, color: accent }}
              >
                囍
              </span>
              <span className="h-px w-12 bg-[#C69C6D]" />
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-[#8F6842]">
              Trân Trọng Báo Tin Lễ Thành Hôn
            </p>

            {/* Two Families Announcement */}
            <div className="mt-6 grid gap-4 border-y border-[#E6D3B8] py-5 text-xs sm:grid-cols-2">
              <div>
                <p className="font-bold uppercase tracking-widest" style={{ color: accent }}>
                  Nhà Trai
                </p>
                <p className="mt-1 text-stone-700">{data.couple.groom.parentTitle || 'Gia đình họ nhà trai'}</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-widest" style={{ color: accent }}>
                  Nhà Gái
                </p>
                <p className="mt-1 text-stone-700">{data.couple.bride.parentTitle || 'Gia đình họ nhà gái'}</p>
              </div>
            </div>

            {/* Couple Names */}
            <div className="mt-8">
              <p className="font-display-heritage text-3xl font-bold sm:text-4xl" style={{ color: accent }}>
                {data.couple.groom.fullName}
              </p>
              <p className="my-2 font-script-wedding text-3xl text-[#B0834A]">&</p>
              <p className="font-display-heritage text-3xl font-bold sm:text-4xl" style={{ color: accent }}>
                {data.couple.bride.fullName}
              </p>
            </div>

            {/* Framed Cover Photo */}
            <div className="mt-8 overflow-hidden rounded-t-full rounded-b-3xl border-4 border-[#E6D3B8] shadow-md">
              <img
                src={data.media.coverImage}
                alt="Ảnh cưới truyền thống"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {/* Personalized Greeting */}
            <div className="mt-8 rounded-2xl bg-[#F8EFE0] px-5 py-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8F6842]">
                {data.content.greetingTitle}
              </p>
              {guestName && (
                <p className="mt-2 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                  {guestName}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                {data.content.invitationMessage}
              </p>
              {mainDate && (
                <div className="mt-5 inline-flex flex-col items-center border-y border-[#C69C6D]/60 px-6 py-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8F6842]">
                    {mainDate.weekday} • {mainDate.time}
                  </span>
                  <span className="mt-1 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                    {mainDate.day} . {mainDate.month} . {mainDate.year}
                  </span>
                  {mainEvent?.lunarDate && (
                    <span className="mt-1 text-xs italic text-stone-600">
                      (Nhằm {mainEvent.lunarDate})
                    </span>
                  )}
                </div>
              )}
            </div>

            {data.settings.showCountdown && mainEvent && (
              <div className="mt-8">
                <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="paper" />
              </div>
            )}

            {/* Events */}
            <div className="mt-10 space-y-4 text-left">
              {data.events.map((ev) => {
                const d = formatWeddingDate(ev.dateTime);
                return (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-[#DFC9A8] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display-heritage text-xl font-bold" style={{ color: accent }}>
                          {ev.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-stone-700">
                          <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                          {d.full}
                        </p>
                        {ev.lunarDate && (
                          <p className="mt-0.5 text-xs italic text-stone-500">{ev.lunarDate}</p>
                        )}
                      </div>
                      {ev.mapUrl && (
                        <a
                          href={ev.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:bg-[#7A1C1C] hover:text-white"
                          style={{ borderColor: accent, color: accent }}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          Xem bản đồ
                        </a>
                      )}
                    </div>
                    <p className="mt-3 text-sm font-semibold text-stone-800">{ev.venueName}</p>
                    <p className="text-xs text-stone-600">{ev.address}</p>
                  </div>
                );
              })}
            </div>

            {/* Album */}
            {data.media.gallery.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-5 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                  Kỷ Niệm Tình Yêu
                </h3>
                <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" />
              </div>
            )}

            {data.settings.showGiftQr && (
              <div className="mt-10">
                <GiftQrSection
                  groomName={data.couple.groom.fullName}
                  brideName={data.couple.bride.fullName}
                  groomBank={data.couple.groom.bank}
                  brideBank={data.couple.bride.bank}
                  accentColor={accent}
                />
              </div>
            )}
          </div>
        </div>
      </div>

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
