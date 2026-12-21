'use client';

import { useState } from 'react';
import { MapPin, Newspaper } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function VietnamNewspaperTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#1C1917';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#F3EFE6] text-[#1C1917]">
      {/* Breaking News Splash */}
      {!opened && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#EBE5D9] px-5">
          <div className="w-full max-w-sm border-4 border-double border-stone-900 bg-[#FAF7F0] p-7 text-center shadow-2xl">
            <div className="border-y-2 border-stone-900 py-1.5 text-[10px] font-bold uppercase tracking-[0.35em]">
              Tin Chấn Động • Số Đặc Biệt
            </div>
            <p className="mt-4 font-serif-luxury text-3xl font-black tracking-tight text-stone-950">
              THE WEDDING TIMES
            </p>
            <p className="mt-2 text-xs italic text-stone-600">
              &ldquo;{data.couple.groom.shortName} &amp; {data.couple.bride.shortName} chính thức
              chốt đơn trọn đời!&rdquo;
            </p>
            {guestName && (
              <p className="mt-4 border-y border-dashed border-stone-400 py-2 text-xs text-stone-700">
                Ấn bản riêng gửi độc giả VIP: <strong className="block text-sm">{guestName}</strong>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setOpened(true);
                onReveal?.();
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-stone-950 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF7F0] hover:bg-stone-800"
            >
              <Newspaper className="h-4 w-4" />
              Đọc Báo Hỷ &amp; Bật Nhạc
            </button>
          </div>
        </div>
      )}

      {/* Broadsheet Front Page */}
      <article className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <div className="border-2 border-stone-900 bg-[#FAF7F0] p-5 shadow-md sm:p-9">
          {/* Masthead */}
          <div className="border-b-4 border-double border-stone-900 pb-4 text-center">
            <div className="flex items-center justify-between border-b border-stone-400 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-stone-600">
              <span>Vol. 2026 • No. 01</span>
              <span>Ấn Bản Hạnh Phúc</span>
              <span>Giá: Vô Giá</span>
            </div>
            <h1 className="mt-3 font-serif-luxury text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">
              THE WEDDING TIMES
            </h1>
            <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-stone-600">
              Báo Hỷ Chính Thức — Phát Hành Toàn Quốc
            </p>
          </div>

          {/* Breaking Headline */}
          <div className="border-b border-stone-900 py-5 text-center">
            <span className="inline-block bg-stone-950 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#FAF7F0]">
              Exclusive Breaking News
            </span>
            <h2 className="mt-3 font-serif-luxury text-3xl font-bold leading-tight text-stone-950 sm:text-4xl">
              {data.couple.groom.shortName.toUpperCase()} &amp;{' '}
              {data.couple.bride.shortName.toUpperCase()} CHÍNH THỨC VỀ CHUNG MỘT NHÀ!
            </h2>
            {guestName && (
              <p className="mt-2 text-sm italic text-stone-700">
                Bản tin đặc biệt trân trọng kính mời: <strong className="underline">{guestName}</strong>
              </p>
            )}
          </div>

          {/* Front Page Lead Photo */}
          <figure className="mt-6">
            <div className="overflow-hidden border border-stone-800">
              <img
                src={data.media.coverImage}
                alt="Front page photo"
                className="aspect-[4/3] w-full object-cover grayscale-[0.25] contrast-[1.08]"
              />
            </div>
            <figcaption className="mt-2 flex items-center justify-between text-[11px] italic text-stone-500">
              <span>
                Ảnh: Khoảnh khắc rạng rỡ của {data.couple.groom.shortName} &amp;{' '}
                {data.couple.bride.shortName}.
              </span>
              {mainDate && (
                <span className="font-mono font-bold not-italic text-stone-800">
                  {mainDate.day}.{mainDate.month}.{mainDate.year}
                </span>
              )}
            </figcaption>
          </figure>

          {/* Editorial 2-column article */}
          <div className="mt-6 grid gap-6 border-y border-stone-400 py-6 text-justify text-sm leading-relaxed text-stone-800 sm:grid-cols-2">
            <div>
              <p className="first-letter:float-left first-letter:mr-2 first-letter:font-serif-luxury first-letter:text-5xl first-letter:font-bold first-letter:leading-none">
                {data.content.invitationMessage}
              </p>
            </div>
            <div className="space-y-3 border-t border-stone-300 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                  Thông tin Chú Rể
                </p>
                <p className="font-serif-luxury text-lg font-bold">{data.couple.groom.fullName}</p>
                <p className="text-xs text-stone-600">{data.couple.groom.parentTitle}</p>
              </div>
              <div className="border-t border-dashed border-stone-300 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                  Thông tin Cô Dâu
                </p>
                <p className="font-serif-luxury text-lg font-bold">{data.couple.bride.fullName}</p>
                <p className="text-xs text-stone-600">{data.couple.bride.parentTitle}</p>
              </div>
            </div>
          </div>

          {data.settings.showCountdown && mainEvent && (
            <div className="mt-6">
              <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-stone-500">
                Đếm Ngược Giờ G
              </p>
              <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
            </div>
          )}

          {/* Classifieds Events Box */}
          <div className="mt-8 border-2 border-stone-900 p-5">
            <h3 className="border-b border-stone-900 pb-2 text-center font-serif-luxury text-xl font-black uppercase tracking-wider">
              Thông Báo Lịch Trình Chính Thức
            </h3>
            <div className="mt-4 divide-y divide-stone-300">
              {data.events.map((ev) => {
                const d = formatWeddingDate(ev.dateTime);
                return (
                  <div key={ev.id} className="flex flex-wrap items-start justify-between gap-3 py-4">
                    <div>
                      <h4 className="font-serif-luxury text-lg font-bold uppercase">{ev.title}</h4>
                      <p className="text-xs font-semibold text-stone-700">{d.full}</p>
                      {ev.lunarDate && <p className="text-xs italic text-stone-500">{ev.lunarDate}</p>}
                      <p className="mt-1 text-sm font-semibold">{ev.venueName}</p>
                      <p className="text-xs text-stone-600">{ev.address}</p>
                    </div>
                    {ev.mapUrl && (
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border border-stone-900 bg-stone-900 px-3.5 py-1.5 text-xs font-bold uppercase text-[#FAF7F0] hover:bg-stone-700"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Bản đồ
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Photo Supplement */}
          {data.media.gallery.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-4 border-b border-stone-900 pb-1.5 text-center font-serif-luxury text-xl font-black uppercase">
                Phóng Sự Ảnh Cưới
              </h3>
              <GalleryLightbox images={data.media.gallery} roundedClass="rounded-none border border-stone-800" />
            </div>
          )}

          {data.settings.showGiftQr && (
            <div className="mt-8">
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
      </article>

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
