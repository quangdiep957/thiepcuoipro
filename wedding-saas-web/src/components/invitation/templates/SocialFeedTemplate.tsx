'use client';

import { useState } from 'react';
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function SocialFeedTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const [liked, setLiked] = useState(true);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(2026);
  const accent = data.settings.primaryColor || '#DD2A7B';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleSlug = `${data.couple.groom.shortName}_${data.couple.bride.shortName}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_');

  const toggleLike = () => {
    setLiked((prev) => {
      setLikesCount((c) => (prev ? c - 1 : c + 1));
      return !prev;
    });
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAFAFA] text-stone-900">
      {/* Instagram Story Ring Notification Splash */}
      {!opened && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5">
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto inline-block rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-1">
              <div className="rounded-full bg-white p-1">
                <img
                  src={data.media.coverImage}
                  alt="Story avatar"
                  className="h-24 w-24 rounded-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1 font-bold text-stone-900">
              <span>@{handleSlug}</span>
              <BadgeCheck className="h-4 w-4 fill-sky-500 text-white" />
            </div>
            <p className="mt-1 text-xs text-stone-500">
              vừa chia sẻ một tin cực trọng đại với{' '}
              <strong className="text-stone-800">{guestName || 'bạn'}</strong> ❤️
            </p>

            <button
              type="button"
              onClick={() => {
                setOpened(true);
                onReveal?.();
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:opacity-95"
            >
              <Sparkles className="h-4 w-4" />
              Xem Bài Đăng &amp; Mở Thiệp
            </button>
          </div>
        </div>
      )}

      {/* Top Social App Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <span className="font-script-wedding text-3xl text-stone-950">Wedstagram</span>
          <div className="flex items-center gap-3 text-stone-700">
            <span className="rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold text-rose-600">
              ● LIVE WEDDING
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg pb-12">
        {/* Stories Bar */}
        <div className="flex gap-4 overflow-x-auto border-b border-stone-200 bg-white px-4 py-4">
          {[
            { label: 'Chú Rể', img: data.couple.groom.avatarUrl || data.media.coverImage },
            { label: 'Cô Dâu', img: data.couple.bride.avatarUrl || data.media.coverImage },
            ...data.media.gallery.slice(0, 4).map((img, i) => ({
              label: `Moment ${i + 1}`,
              img,
            })),
          ].map((st, idx) => (
            <div key={idx} className="flex shrink-0 flex-col items-center gap-1">
              <div className="rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px]">
                <div className="rounded-full bg-white p-[2px]">
                  <img
                    src={st.img}
                    alt={st.label}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                </div>
              </div>
              <span className="text-[11px] font-medium text-stone-600">{st.label}</span>
            </div>
          ))}
        </div>

        {/* Main Pinned Wedding Post */}
        <article className="mt-4 border-y border-stone-200 bg-white sm:rounded-3xl sm:border">
          {/* Post Header */}
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img
                src={data.media.coverImage}
                alt="Avatar"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-[#DD2A7B]"
              />
              <div>
                <p className="flex items-center gap-1 text-xs font-bold text-stone-900">
                  {handleSlug}
                  <BadgeCheck className="h-3.5 w-3.5 fill-sky-500 text-white" />
                </p>
                <p className="text-[11px] text-stone-500">
                  {mainEvent?.venueName || 'Vietnam'} • Đã ghim
                </p>
              </div>
            </div>
            <span className="rounded-full bg-stone-900 px-3 py-1 text-[11px] font-bold text-white">
              Đang theo dõi
            </span>
          </div>

          {/* Lead Image (Double-tap friendly) */}
          <div
            className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-stone-100"
            onDoubleClick={toggleLike}
          >
            <img
              src={data.media.coverImage}
              alt="Wedding post"
              className="h-full w-full object-cover"
            />
            {guestName && (
              <div className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                🏷️ Đã gắn thẻ: {guestName}
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button type="button" onClick={toggleLike} aria-label="Thích">
                  <Heart
                    className={`h-6 w-6 transition ${
                      liked ? 'scale-110 fill-rose-500 text-rose-500' : 'text-stone-800'
                    }`}
                  />
                </button>
                <a href="#rsvp-comments" aria-label="Bình luận chúc phúc">
                  <MessageCircle className="h-6 w-6 text-stone-800" />
                </a>
                <Send className="h-5 w-5 text-stone-800" />
              </div>
              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                aria-label="Lưu thiệp"
              >
                <Bookmark
                  className={`h-6 w-6 ${saved ? 'fill-stone-900 text-stone-900' : 'text-stone-800'}`}
                />
              </button>
            </div>

            <p className="mt-2.5 text-xs font-bold text-stone-900">
              {String(likesCount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} lượt thích
              {guestName ? ` (bao gồm ${guestName})` : ''}
            </p>

            {/* Caption */}
            <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-stone-800">
              <p>
                <strong className="mr-1.5">{handleSlug}</strong>
                {data.content.greetingTitle} 💍✨ {data.content.invitationMessage}
              </p>
              <p className="text-xs font-medium text-sky-700">
                #Wedding2026 #VeChungMotNha #{data.couple.groom.shortName.replace(/\s+/g, '')}
                {data.couple.bride.shortName.replace(/\s+/g, '')} #SaveTheDate
              </p>
              {mainDate && (
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  NGÀY CHUNG ĐÔI: {mainDate.day} THÁNG {mainDate.month}, {mainDate.year}
                </p>
              )}
            </div>
          </div>
        </article>

        {/* Countdown Card */}
        {data.settings.showCountdown && mainEvent && (
          <div className="mt-4 px-4 sm:px-0">
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
          </div>
        )}

        {/* Events as Check-In Location Posts */}
        <section className="mt-4 space-y-3 px-4 sm:px-0">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            📍 Địa điểm Check-in Đám Cưới
          </h2>
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-[#DD2A7B]">
                      <Calendar className="h-3 w-3" />
                      {d.full}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-stone-900">{ev.title}</h3>
                    <p className="text-sm font-medium text-stone-700">{ev.venueName}</p>
                    <p className="text-xs text-stone-500">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-stone-900 px-3 py-2 text-xs font-bold text-white"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Map
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* Instagram Profile Grid Gallery */}
        {data.media.gallery.length > 0 && (
          <section className="mt-6 px-4 sm:px-0">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              📸 Bộ Sưu Tập Ảnh Cưới
            </h2>
            <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" />
          </section>
        )}

        {data.settings.showGiftQr && (
          <div className="mt-6">
            <GiftQrSection
              groomName={data.couple.groom.fullName}
              brideName={data.couple.bride.fullName}
              groomBank={data.couple.groom.bank}
              brideBank={data.couple.bride.bank}
              accentColor={accent}
            />
          </div>
        )}

        <div id="rsvp-comments">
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
      </main>
    </div>
  );
}
