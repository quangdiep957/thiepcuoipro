'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  Calendar,
  Heart,
  MapPin,
  MoreHorizontal,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function SpotifyPlaylistTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [playing, setPlaying] = useState(previewMode);
  const [likedTracks, setLikedTracks] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const accent = data.settings.primaryColor || '#1DB954';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleStart = () => {
    setPlaying(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#121212] text-white">
      {/* Spotify Now-Playing Splash (Naturally unlocks WebView audio!) */}
      <AnimatePresence>
        {!playing && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#1E3B2B] via-[#121212] to-black px-6 text-center"
          >
            <div className="w-full max-w-xs">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/70">
                Playing From Wedding Playlist
              </p>
              <p className="mt-1 text-xs font-bold text-[#1DB954]">
                {guestName ? `Dành riêng cho ${guestName}` : 'Our Forever Mix 2026'}
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                <img
                  src={data.media.coverImage}
                  alt="Album Cover"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="mt-6 flex items-center justify-between text-left">
                <div>
                  <h1 className="text-xl font-extrabold text-white">
                    {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                  </h1>
                  <p className="text-xs text-white/60">
                    Wedding Album • {mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}
                  </p>
                </div>
                <Heart className="h-6 w-6 fill-[#1DB954] text-[#1DB954]" />
              </div>

              {/* Fake progress bar */}
              <div className="mt-5">
                <div className="h-1 w-full rounded-full bg-white/20">
                  <div className="h-1 w-1/3 rounded-full bg-white" />
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-white/50">
                  <span>0:42</span>
                  <span>∞:∞∞</span>
                </div>
              </div>

              {/* Player Controls */}
              <div className="mt-4 flex items-center justify-between px-3 text-white/80">
                <Shuffle className="h-4 w-4 text-[#1DB954]" />
                <SkipBack className="h-5 w-5 fill-current" />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleStart}
                  className="flex h-16 w-16 items-center justify-center rounded-full text-black shadow-[0_0_30px_rgba(29,185,84,0.5)]"
                  style={{ backgroundColor: accent }}
                  aria-label="Phát nhạc và mở thiệp"
                >
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </motion.button>
                <SkipForward className="h-5 w-5 fill-current" />
                <Repeat className="h-4 w-4 text-[#1DB954]" />
              </div>

              <p className="mt-5 animate-pulse text-xs text-white/70">
                Bấm nút Play để mở thiệp &amp; phát bản nhạc tình yêu
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spotify Playlist Header */}
      <section className="bg-gradient-to-b from-[#1F4A32] via-[#17281F] to-[#121212] px-5 pb-8 pt-10">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end">
            <img
              src={data.media.coverImage}
              alt="Playlist Cover"
              className="h-52 w-52 shrink-0 rounded-xl object-cover shadow-2xl"
            />
            <div className="text-center sm:text-left">
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-white/80">
                <BadgeCheck className="h-4 w-4 fill-sky-400 text-black" />
                Verified Wedding Playlist
              </span>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              <p className="mt-2 text-xs text-white/70">
                {data.couple.groom.fullName} • {data.couple.bride.fullName} •{' '}
                {mainDate ? `${mainDate.day}/${mainDate.month}/${mainDate.year}` : '2026'}
              </p>
              {guestName && (
                <p className="mt-2 inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#1DB954]">
                  🎧 Người nghe đặc biệt: {guestName}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tracklist = Love Story + Events */}
      <section className="mx-auto max-w-2xl px-4 py-6 space-y-8">
        {/* Lyrics Card (Invitation Message) */}
        <div
          className="rounded-3xl p-6 shadow-lg"
          style={{ background: `linear-gradient(135deg, ${accent}, #156B34)` }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/75">
            Lyrics • {data.content.greetingTitle}
          </p>
          <p className="mt-3 text-lg font-extrabold leading-snug text-white sm:text-xl">
            &ldquo;{data.content.invitationMessage}&rdquo;
          </p>
          {data.content.quote && (
            <p className="mt-3 text-xs font-medium text-white/85 italic">— {data.content.quote}</p>
          )}
        </div>

        {/* Countdown */}
        {data.settings.showCountdown && mainEvent && (
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/60">
              Album Release Countdown
            </p>
            <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="dark" />
          </div>
        )}

        {/* Love Story Tracklist */}
        {data.content.loveStory.length > 0 && (
          <div>
            <h2 className="text-lg font-extrabold text-white">Popular Tracks — Chuyện Tình Yêu</h2>
            <div className="mt-3 divide-y divide-white/5 rounded-2xl bg-[#181818] p-2">
              {data.content.loveStory.map((story, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 hover:bg-white/5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-5 font-mono text-xs text-white/50">{idx + 1}</span>
                    <div>
                      <p className="text-sm font-bold text-white">{story.title}</p>
                      <p className="mt-0.5 text-xs text-white/60">{story.description}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-xs text-white/50">{story.year}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setLikedTracks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      aria-label="Thích bài hát"
                    >
                      <Heart
                        className={`h-4 w-4 transition ${
                          likedTracks[idx] ? 'fill-[#1DB954] text-[#1DB954]' : 'text-white/40'
                        }`}
                      />
                    </button>
                    <MoreHorizontal className="h-4 w-4 text-white/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Concerts = Wedding Events */}
        <div>
          <h2 className="text-lg font-extrabold text-white">On Tour — Lịch Trình Hôn Lễ</h2>
          <div className="mt-3 space-y-3">
            {data.events.map((ev) => {
              const d = formatWeddingDate(ev.dateTime);
              return (
                <div
                  key={ev.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#181818] p-4 hover:bg-[#222222] transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#282828] text-center">
                      <span className="text-[10px] font-bold uppercase text-[#1DB954]">
                        TH{d.month}
                      </span>
                      <span className="text-xl font-black leading-none text-white">{d.day}</span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{ev.title}</h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
                        <Calendar className="h-3 w-3 text-[#1DB954]" />
                        {d.time} • {ev.venueName}
                      </p>
                      <p className="text-xs text-white/50">{ev.address}</p>
                    </div>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-black"
                      style={{ backgroundColor: accent }}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Chỉ đường
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Album Art Gallery */}
        {data.media.gallery.length > 0 && (
          <div>
            <h2 className="mb-4 text-lg font-extrabold text-white">Canvas &amp; Album Art</h2>
            <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" />
          </div>
        )}

        {data.settings.showGiftQr && (
          <div className="py-4">
            <GiftQrSection
              groomName={data.couple.groom.fullName}
              brideName={data.couple.bride.fullName}
              groomBank={data.couple.groom.bank}
              brideBank={data.couple.bride.bank}
              accentColor={accent}
            />
          </div>
        )}
      </section>

      <div className="bg-[#FAF7F5] text-stone-900">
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
    </div>
  );
}
