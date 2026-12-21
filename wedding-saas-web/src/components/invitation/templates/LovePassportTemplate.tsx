'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Calendar, Globe2, MapPin, Stamp } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function LovePassportTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#13294B';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleOpen = () => {
    setOpened(true);
    onReveal?.();
  };

  const mrzCode = `P<VNM${data.couple.groom.shortName.replace(/\s+/g, '<').toUpperCase()}<<${data.couple.bride.shortName
    .replace(/\s+/g, '<')
    .toUpperCase()}<<<<<<<<<<<<<`;

  return (
    <div className="relative min-h-dvh-safe bg-[#F3EFE7] text-[#13294B]">
      {/* Gold-Embossed Passport Booklet Cover Splash */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, rotateY: -35, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B172A] px-5"
          >
            <div className="w-full max-w-xs rounded-r-3xl rounded-l-lg border-2 border-[#DFC07C]/50 bg-gradient-to-br from-[#16315B] via-[#122647] to-[#0D1C36] p-8 text-center text-[#DFC07C] shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em]">
                Cộng Hòa Hạnh Phúc
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#DFC07C]/75">
                Republic Of Eternal Love
              </p>

              <div className="mx-auto my-7 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#DFC07C]/70 bg-[#DFC07C]/10">
                <Globe2 className="h-12 w-12 text-[#DFC07C]" />
              </div>

              <h1 className="font-serif-luxury text-3xl font-bold tracking-[0.18em] text-[#F4D99B]">
                PASSPORT
              </h1>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-[#DFC07C]/90">
                Hộ Chiếu Tình Yêu
              </p>

              <p className="mt-5 font-script-wedding text-3xl text-white">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </p>

              {guestName && (
                <p className="mt-2 text-xs text-[#DFC07C]/90">
                  Cấp cho: <strong className="text-white">{guestName}</strong>
                </p>
              )}

              {/* Biometric e-passport icon */}
              <div className="mx-auto mt-5 flex h-5 w-8 items-center justify-center rounded-sm border border-[#DFC07C]/70">
                <span className="h-2 w-2 rounded-full border border-[#DFC07C]" />
              </div>

              <button
                type="button"
                onClick={handleOpen}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#DFC07C] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#102341] shadow-md hover:bg-[#edd193]"
              >
                <BookOpen className="h-4 w-4" />
                Mở Trang Hộ Chiếu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Passport Data Page */}
      <section className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <div className="overflow-hidden rounded-3xl border-2 border-[#13294B]/20 bg-[#FFFDF8] shadow-xl">
          <div
            className="flex items-center justify-between px-6 py-4 text-[#F4D99B]"
            style={{ backgroundColor: accent }}
          >
            <div className="flex items-center gap-2">
              <Globe2 className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-[0.25em]">
                Wedding Passport • VN-2026
              </span>
            </div>
            <span className="font-mono text-xs">TYPE: VIP</span>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid gap-6 sm:grid-cols-12">
              {/* Passport Photo */}
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-2xl border-2 border-[#13294B]/20 bg-stone-100">
                  <img
                    src={data.media.coverImage}
                    alt="Passport Couple Photo"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              </div>

              {/* Passport Metadata Fields */}
              <div className="flex flex-col justify-between space-y-3 sm:col-span-7 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-400">
                    Chủ Hộ Chiếu / Couple Names
                  </p>
                  <h1 className="mt-1 font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                </div>

                <div className="grid grid-cols-2 gap-3 border-y border-stone-200 py-3">
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Chú Rể / Groom</p>
                    <p className="font-bold text-stone-900">{data.couple.groom.fullName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Cô Dâu / Bride</p>
                    <p className="font-bold text-stone-900">{data.couple.bride.fullName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Ngày Cấp / Wedding Date</p>
                    <p className="font-mono font-bold text-stone-900">
                      {mainDate ? `${mainDate.day}/${mainDate.month}/${mainDate.year}` : '2026'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Thời Hạn / Expiry</p>
                    <p className="font-bold text-rose-700">VĨNH VIỄN (FOREVER)</p>
                  </div>
                </div>

                {guestName && (
                  <div className="rounded-xl border border-amber-300/70 bg-amber-50/70 px-3.5 py-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-amber-800">
                      Hành Khách Đồng Hành / Invited Guest
                    </p>
                    <p className="font-serif-luxury text-base font-bold text-stone-900">
                      {guestName}
                    </p>
                  </div>
                )}

                <p className="leading-relaxed text-stone-600">{data.content.invitationMessage}</p>
              </div>
            </div>

            {/* MRZ Machine Readable Zone */}
            <div className="mt-6 overflow-hidden rounded-xl bg-stone-100 px-4 py-3 font-mono text-[10px] tracking-[0.2em] text-stone-600">
              <p className="truncate">{mrzCode}</p>
              <p className="truncate">LOVE20269VNM9901018F9912315&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;08</p>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown */}
      {data.settings.showCountdown && mainEvent && (
        <section className="mx-auto max-w-xl px-4 pb-8">
          <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
        </section>
      )}

      {/* VISA STAMPS PAGE (Events) */}
      <section className="mx-auto max-w-2xl px-4 py-6">
        <div className="mb-5 flex items-center justify-center gap-2">
          <Stamp className="h-5 w-5" style={{ color: accent }} />
          <h3 className="font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Trang Đóng Dấu Visa — Lịch Trình Cưới
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {data.events.map((ev, idx) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="relative rounded-3xl border-2 border-dashed border-[#13294B]/30 bg-[#FFFDF8] p-5"
              >
                <span className="absolute right-4 top-4 rotate-12 rounded-lg border-2 border-rose-700/70 px-2 py-0.5 font-mono text-[10px] font-black uppercase text-rose-700">
                  VISA #{idx + 1} OK
                </span>
                <h4 className="pr-20 font-serif-luxury text-xl font-bold text-[#13294B]">
                  {ev.title}
                </h4>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                  <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                  {d.full}
                </p>
                {ev.lunarDate && (
                  <p className="mt-0.5 text-xs italic text-stone-500">{ev.lunarDate}</p>
                )}
                <p className="mt-3 text-sm font-bold text-stone-800">{ev.venueName}</p>
                <p className="text-xs text-stone-500">{ev.address}</p>
                {ev.mapUrl && (
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#F4D99B]"
                    style={{ backgroundColor: accent }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Bản đồ điểm đến
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Travel Memories Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-5 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Kỷ Niệm Những Chuyến Đi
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
