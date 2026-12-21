'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Crown, MapPin, ScrollText } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

/**
 * Ngũ Sắc 5-color royal stripe inspired by Nguyễn Dynasty Áo Nhật Bình
 */
function NguSacBand() {
  return (
    <div className="flex h-2 w-full overflow-hidden">
      <div className="flex-1 bg-[#8C1D18]" />
      <div className="flex-1 bg-[#D8A84E]" />
      <div className="flex-1 bg-[#1E5B4C]" />
      <div className="flex-1 bg-[#1E4D6B]" />
      <div className="flex-1 bg-[#F5EAD6]" />
    </div>
  );
}

export function NhatBinhRoyalTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#6B1117';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#FBF4E6] text-[#3A1412]">
      {/* Imperial Phụng Thư / Chiếu Chỉ Scroll Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#42090D] px-5"
          >
            <div className="w-full max-w-sm overflow-hidden rounded-3xl border-2 border-[#D8A84E] bg-gradient-to-b from-[#6B1117] via-[#530C11] to-[#3B080B] shadow-[0_0_60px_rgba(216,168,78,0.28)]">
              <NguSacBand />
              <div className="p-8 text-center text-[#F9E8C8]">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D8A84E] bg-[#D8A84E]/15 text-[#F4D58D]">
                  <Crown className="h-8 w-8" />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.35em] text-[#E6C070]">
                  Phụng Thư Hoàng Cung • Nhật Bình
                </p>
                <h1 className="mt-3 font-display-heritage text-3xl font-bold text-[#FFF4DC]">
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                <p className="mt-1 text-xs italic text-[#E6C070]">
                  Loan Phụng Hòa Minh • Bách Niên Giai Lão
                </p>

                {guestName && (
                  <div className="mt-4 rounded-2xl border border-[#D8A84E]/40 bg-black/25 px-4 py-2.5">
                    <p className="text-[10px] uppercase tracking-widest text-[#E6C070]">
                      Kính Chuyển Quý Khách
                    </p>
                    <p className="mt-0.5 font-display-heritage text-xl font-bold text-white">
                      {guestName}
                    </p>
                  </div>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleOpen}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F4D58D] bg-gradient-to-r from-[#D8A84E] via-[#ECC876] to-[#C6933A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#3B080B] shadow-lg"
                >
                  <ScrollText className="h-4 w-4" />
                  Khai Ấn Phụng Thư
                </motion.button>
              </div>
              <NguSacBand />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Royal Ngũ Sắc Ribbon */}
      <NguSacBand />

      {/* Imperial Hue Palace Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5E0E14] via-[#6B1117] to-[#4A0B10] px-5 pb-16 pt-12 text-center text-[#FBF0D9]">
        <div className="mx-auto max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.38em] text-[#E6C070]">
            Đại Lễ Vu Quy &amp; Thành Hôn
          </p>
          <div className="mt-3 flex items-center justify-center gap-4 text-[#E6C070]">
            <span className="h-px w-12 bg-[#D8A84E]/60" />
            <span className="font-display-heritage text-3xl">囍</span>
            <span className="h-px w-12 bg-[#D8A84E]/60" />
          </div>

          {/* Royal Double-Framed Portrait */}
          <div className="mx-auto mt-7 max-w-xs rounded-[2rem] border-2 border-[#D8A84E] p-2 shadow-2xl">
            <div className="overflow-hidden rounded-[1.5rem] border border-[#D8A84E]/60">
              <img
                src={data.media.coverImage}
                alt="Cổ phục Nhật Bình"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          <h1 className="mt-7 font-display-heritage text-4xl font-bold text-[#FFF5E0] sm:text-5xl">
            {data.couple.groom.shortName}
            <span className="mx-3 font-script-wedding text-3xl text-[#E6C070]">&amp;</span>
            {data.couple.bride.shortName}
          </h1>

          {mainDate && (
            <div className="mt-4 inline-flex flex-col items-center rounded-2xl border border-[#D8A84E]/50 bg-black/20 px-6 py-2.5">
              <span className="text-xs font-bold tracking-[0.3em] text-[#F4D58D]">
                {mainDate.day} • {mainDate.month} • {mainDate.year}
              </span>
              {mainEvent?.lunarDate && (
                <span className="mt-0.5 text-xs italic text-[#FBF0D9]/80">
                  ({mainEvent.lunarDate})
                </span>
              )}
            </div>
          )}

          {guestName && (
            <p className="mt-5 text-sm text-[#F4D58D]">
              {data.content.greetingTitle}:{' '}
              <strong className="font-display-heritage text-xl text-white">{guestName}</strong>
            </p>
          )}
        </div>
      </section>

      <NguSacBand />

      {/* Royal Edict & Two Families Section */}
      <section className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-[2rem] border-2 border-[#8C1D18] bg-[#FFFBF2] p-2 shadow-lg">
          <div className="rounded-[1.6rem] border border-[#D8A84E] px-5 py-8 text-center sm:px-9">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9A6E27]">
              Song Hỷ Lâm Môn • Lưỡng Gia Hợp Hoan
            </p>

            {/* Parents Royal Cards */}
            <div className="mt-6 grid gap-5 border-y border-[#E6D2AE] py-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#FAF2E1] p-4">
                <span className="inline-block rounded-full bg-[#1E4D6B] px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FFF4DC]">
                  Họ Nhà Trai
                </span>
                <p className="mt-2 text-xs text-stone-700">
                  {data.couple.groom.parentTitle || 'Song thân phụ mẫu nhà trai'}
                </p>
                <p className="mt-2 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                  {data.couple.groom.fullName}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF2E1] p-4">
                <span className="inline-block rounded-full bg-[#8C1D18] px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FFF4DC]">
                  Họ Nhà Gái
                </span>
                <p className="mt-2 text-xs text-stone-700">
                  {data.couple.bride.parentTitle || 'Song thân phụ mẫu nhà gái'}
                </p>
                <p className="mt-2 font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                  {data.couple.bride.fullName}
                </p>
              </div>
            </div>

            <p className="mt-6 font-display-heritage text-lg italic leading-relaxed text-[#5C231D]">
              “{data.content.quote || 'Loan phụng hòa minh, trăm năm duyên thắm.'}”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {data.content.invitationMessage}
            </p>

            {data.settings.showCountdown && mainEvent && (
              <div className="mt-8">
                <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="paper" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Royal Ceremonies */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-display-heritage text-3xl font-bold" style={{ color: accent }}>
          Nghi Thức Đại Lễ
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="overflow-hidden rounded-3xl border border-[#D8A84E] bg-[#FFFBF2] shadow-xs"
              >
                <div className="h-1.5 bg-gradient-to-r from-[#8C1D18] via-[#D8A84E] to-[#1E4D6B]" />
                <div className="flex flex-wrap items-start justify-between gap-3 p-6">
                  <div>
                    <h4 className="font-display-heritage text-2xl font-bold" style={{ color: accent }}>
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-[#1E4D6B]">
                      <Calendar className="h-3.5 w-3.5" />
                      {d.full}
                    </p>
                    {ev.lunarDate && (
                      <p className="mt-0.5 text-xs italic text-stone-500">({ev.lunarDate})</p>
                    )}
                    <p className="mt-2.5 text-sm font-bold text-stone-800">{ev.venueName}</p>
                    <p className="text-xs text-stone-600">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#FFF4DC]"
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
            Họa Ảnh Cổ Phục
          </h3>
          <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" />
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

      <NguSacBand />
    </div>
  );
}
