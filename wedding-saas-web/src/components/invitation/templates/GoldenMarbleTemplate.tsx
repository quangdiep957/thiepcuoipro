'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Crown, MapPin, Sparkles } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { WeddingMonthCalendar } from '../WeddingMonthCalendar';
import { TemplateProps } from './WaxSealRedTemplate';

export function GoldenMarbleTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#B68D40';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div
      className="relative min-h-dvh-safe bg-[#FBF9F4] text-[#2F261A]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 20%, rgba(214,180,108,0.12), transparent 55%), radial-gradient(circle at 80% 70%, rgba(182,141,64,0.10), transparent 50%)',
      }}
    >
      {/* Golden Marble Gala Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.65 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F7F3EA] px-5 text-center"
          >
            <div className="w-full max-w-sm rounded-3xl border-2 border-[#C9A255] bg-white p-2 shadow-2xl">
              <div className="rounded-2xl border border-[#E5CFA0] bg-[#FFFDF8] px-6 py-9">
                <Crown className="mx-auto h-9 w-9" style={{ color: accent }} />
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A28141]">
                  Royal Gold Marble
                </p>
                <h1 className="mt-2 font-script-wedding text-4xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                {mainDate && (
                  <p className="mt-2 font-serif-luxury text-xs tracking-[0.28em] text-stone-500">
                    {mainDate.day} • {mainDate.month} • {mainDate.year}
                  </p>
                )}
                {guestName && (
                  <div className="mt-4 rounded-xl border border-[#EAD9B4] bg-[#FBF6EB] px-4 py-2 text-xs text-[#6B5324]">
                    Trân trọng kính mời: <strong className="block text-sm">{guestName}</strong>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setOpened(true);
                    onReveal?.();
                  }}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B68D40] via-[#D4AE5E] to-[#A67D32] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.22em] text-white shadow-lg"
                >
                  <Sparkles className="h-4 w-4" />
                  Mở Thiệp Hoàng Gia
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Gold Marble Hero */}
      <section className="px-4 pb-12 pt-10 text-center">
        <div className="mx-auto max-w-xl rounded-[2.2rem] border-2 border-[#C9A255]/80 bg-white/95 p-2.5 shadow-xl">
          <div className="rounded-[1.8rem] border border-[#E6D1A2] px-5 py-9 sm:px-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#A28141]">
              Luxury Wedding Invitation
            </p>
            <h1 className="mt-3 font-script-wedding text-5xl sm:text-6xl" style={{ color: accent }}>
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>

            <div className="mx-auto mt-7 max-w-sm overflow-hidden rounded-3xl border-4 border-[#EFE2C6] shadow-lg">
              <img
                src={data.media.coverImage}
                alt="Gold Marble Wedding"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {mainDate && (
              <div className="mt-6 inline-flex items-center gap-3 border-y border-[#E3CCA0] px-6 py-2 text-xs font-bold tracking-[0.28em] text-[#8B6A2B]">
                <span>{mainDate.day}</span>
                <span>•</span>
                <span>THÁNG {mainDate.month}</span>
                <span>•</span>
                <span>{mainDate.year}</span>
              </div>
            )}

            {guestName && (
              <div className="mt-5 rounded-2xl bg-[#FAF4E8] px-5 py-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#A28141]">
                  {data.content.greetingTitle}
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold text-stone-900">
                  {guestName}
                </p>
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-stone-600">
              {data.content.invitationMessage}
            </p>
          </div>
        </div>
      </section>

      {/* Couple + Heart Calendar */}
      <section className="mx-auto max-w-2xl px-4 py-8 text-center space-y-10">
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { label: 'Chú Rể • Groom', p: data.couple.groom },
            { label: 'Cô Dâu • Bride', p: data.couple.bride },
          ].map(({ label, p }) => (
            <div
              key={label}
              className="rounded-3xl border border-[#E5D3AD] bg-white p-6 shadow-xs"
            >
              {p.avatarUrl && (
                <img
                  src={p.avatarUrl}
                  alt={p.fullName}
                  className="mx-auto h-24 w-24 rounded-full border-2 border-[#C9A255] object-cover"
                />
              )}
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-[#A28141]">
                {label}
              </p>
              <h2 className="mt-1 font-serif-luxury text-xl font-bold text-stone-900">
                {p.fullName}
              </h2>
              {p.parentTitle && <p className="mt-1 text-xs text-stone-500">{p.parentTitle}</p>}
            </div>
          ))}
        </div>

        {mainEvent && (
          <WeddingMonthCalendar
            dateTime={mainEvent.dateTime}
            accentColor={accent}
            surfaceClass="bg-white border-[#E5D3AD]"
            textClass="text-[#2F261A]"
          />
        )}

        {data.settings.showCountdown && mainEvent && (
          <div className="mx-auto max-w-md">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}
      </section>

      {/* Events */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Chương Trình Lễ Cưới
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-[#E5D3AD] bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF3E3] px-3 py-0.5 text-xs font-bold text-[#8E6A26]">
                      <Calendar className="h-3 w-3" /> {d.full}
                    </span>
                    <h4 className="mt-2 font-serif-luxury text-xl font-bold text-stone-900">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-stone-700">{ev.venueName}</p>
                    <p className="text-xs text-stone-500">{ev.address}</p>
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
            Bộ Ảnh Cưới Hoàng Gia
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
