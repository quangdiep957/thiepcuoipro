'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, Heart, MapPin } from 'lucide-react';
import { RsvpItem, WeddingData } from '@/lib/types';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';

export interface TemplateProps {
  data: WeddingData;
  guestName?: string;
  slug?: string;
  wishes?: RsvpItem[];
  onReveal?: () => void;
  previewMode?: boolean;
}

export function WaxSealRedTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#8B1E24';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#FBF6F0] text-[#2C1819]">
      {/* Interactive Wax Seal Envelope Overlay */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#5A1116] px-5 text-center text-[#F9EEDB]"
          >
            <div className="w-full max-w-sm">
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#E6C596]">
                Thiệp Mời Thành Hôn
              </p>
              {guestName && (
                <p className="mt-2 text-sm text-[#F9EEDB]/90">
                  Kính gửi: <strong className="font-semibold text-white">{guestName}</strong>
                </p>
              )}

              {/* Royal Envelope Card */}
              <div className="relative mx-auto mt-6 overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#7B181F] to-[#631117] p-8 shadow-2xl">
                {/* Envelope V-flap lines */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 border-b border-[#D4AF37]/30"
                  style={{
                    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.12))',
                  }}
                />

                <div className="relative z-10 pt-10">
                  <p className="font-script-wedding text-4xl text-[#F5D79E]">
                    {data.couple.groom.shortName} & {data.couple.bride.shortName}
                  </p>
                  {mainDate && (
                    <p className="mt-2 text-xs tracking-[0.25em] text-[#E6C596]">
                      {mainDate.day} . {mainDate.month} . {mainDate.year}
                    </p>
                  )}

                  {/* Wax Seal Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={handleOpen}
                    className="group relative mx-auto mt-8 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#B98B48]/70 bg-gradient-to-br from-[#A6212A] via-[#7A131A] to-[#4E0B10] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-8 ring-[#D4AF37]/15"
                  >
                    <span className="font-serif-luxury text-2xl font-bold text-[#F5D79E]">囍</span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5D79E]/90">
                      Mở Thiệp
                    </span>
                  </motion.button>

                  <p className="mt-5 animate-pulse text-xs text-[#E6C596]/80">
                    Chạm vào dấu sáp để mở phong bì & nghe nhạc cưới
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative flex min-h-dvh-safe flex-col items-center justify-end overflow-hidden bg-stone-900 pb-14 pt-20 text-center text-white">
        <img
          src={data.media.coverImage}
          alt="Ảnh bìa cưới"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#360A0D] via-[#360A0D]/35 to-black/25" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-xl px-5"
        >
          <span className="inline-block rounded-full border border-[#E6C596]/50 bg-black/25 px-4 py-1 text-[11px] uppercase tracking-[0.3em] text-[#F5D79E] backdrop-blur-xs">
            Save The Date
          </span>
          <h1 className="mt-4 font-serif-luxury text-4xl font-bold tracking-tight sm:text-5xl">
            {data.couple.groom.shortName}{' '}
            <span className="font-script-wedding font-normal text-[#F5D79E]">&</span>{' '}
            {data.couple.bride.shortName}
          </h1>
          {mainDate && (
            <p className="mt-3 text-sm tracking-[0.28em] text-[#F5D79E]">
              {mainDate.day} • {mainDate.month} • {mainDate.year}
            </p>
          )}
          {guestName && (
            <div className="mt-6 inline-block rounded-2xl border border-[#F5D79E]/40 bg-[#4E0D12]/70 px-6 py-3 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#E6C596]">
                {data.content.greetingTitle}
              </p>
              <p className="mt-1 font-serif-luxury text-xl font-semibold text-white">
                {guestName}
              </p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Invitation Card Section */}
      <section className="mx-auto max-w-2xl px-4 py-14 text-center">
        <div className="rounded-3xl border border-[#D4AF37]/40 bg-white p-7 shadow-sm sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1E24]/10 text-[#8B1E24]">
            <Heart className="h-5 w-5 fill-current" style={{ color: accent }} />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: accent }}>
            {data.content.greetingTitle}
          </p>
          {guestName && (
            <p className="mt-2 font-serif-luxury text-2xl font-bold text-stone-900">{guestName}</p>
          )}
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
            {data.content.invitationMessage}
          </p>

          <div className="mt-8 grid gap-6 border-y border-stone-100 py-7 sm:grid-cols-2">
            <div>
              {data.couple.groom.avatarUrl && (
                <img
                  src={data.couple.groom.avatarUrl}
                  alt={data.couple.groom.fullName}
                  className="mx-auto h-24 w-24 rounded-full border-2 border-[#D4AF37]/60 object-cover"
                />
              )}
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-stone-400">Chú Rể</p>
              <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {data.couple.groom.fullName}
              </h2>
              {data.couple.groom.parentTitle && (
                <p className="mt-1 text-xs text-stone-500">{data.couple.groom.parentTitle}</p>
              )}
            </div>
            <div>
              {data.couple.bride.avatarUrl && (
                <img
                  src={data.couple.bride.avatarUrl}
                  alt={data.couple.bride.fullName}
                  className="mx-auto h-24 w-24 rounded-full border-2 border-[#D4AF37]/60 object-cover"
                />
              )}
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-stone-400">Cô Dâu</p>
              <h2 className="mt-1 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                {data.couple.bride.fullName}
              </h2>
              {data.couple.bride.parentTitle && (
                <p className="mt-1 text-xs text-stone-500">{data.couple.bride.parentTitle}</p>
              )}
            </div>
          </div>

          {data.settings.showCountdown && mainEvent && (
            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
                Đếm ngược tới ngày chung đôi
              </p>
              <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="paper" />
            </div>
          )}
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-2xl px-4 pb-12">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Trình Hôn Lễ
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-3xl border border-[#D4AF37]/35 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
                      {ev.title}
                    </h4>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-stone-600">
                      <span className="inline-flex items-center gap-1 font-semibold" style={{ color: accent }}>
                        <Clock className="h-3.5 w-3.5" />
                        {d.time}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {d.weekday}, {d.day}/{d.month}/{d.year}
                      </span>
                    </div>
                    {ev.lunarDate && (
                      <p className="mt-1 text-xs italic text-stone-500">({ev.lunarDate})</p>
                    )}
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                      style={{ backgroundColor: accent }}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Chỉ đường
                    </a>
                  )}
                </div>
                <div className="mt-4 border-t border-stone-100 pt-3 text-sm text-stone-700">
                  <p className="font-semibold">{ev.venueName}</p>
                  <p className="text-xs text-stone-500">{ev.address}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Love Story */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-2xl px-4 py-10">
          <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Chuyện Tình Của Chúng Mình
          </h3>
          <div className="mt-6 space-y-4 border-l-2 border-[#D4AF37]/50 pl-5">
            {data.content.loveStory.map((story, idx) => (
              <div key={idx} className="relative rounded-2xl bg-white p-5 shadow-xs">
                <span
                  className="absolute -left-[29px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white"
                  style={{ backgroundColor: accent }}
                />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
                  {story.year}
                </span>
                <h4 className="mt-1 font-serif-luxury text-lg font-bold text-stone-900">
                  {story.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{story.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-10">
          <h3 className="mb-6 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Album Ảnh Cưới
          </h3>
          <GalleryLightbox images={data.media.gallery} />
        </section>
      )}

      {/* VietQR Gift */}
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

      {/* RSVP & Wishes */}
      <RsvpAndWishesSection
        slug={slug}
        initialGuestName={guestName}
        initialWishes={wishes}
        showRsvp={data.settings.showRsvp}
        showWishes={data.settings.showWishes}
        accentColor={accent}
        previewMode={previewMode}
      />

      {/* Footer */}
      <footer className="pb-16 pt-6 text-center text-xs text-stone-500">
        <p className="font-script-wedding text-3xl" style={{ color: accent }}>
          Thank You!
        </p>
        <p className="mt-1">
          {data.couple.groom.shortName} & {data.couple.bride.shortName}
        </p>
      </footer>
    </div>
  );
}
