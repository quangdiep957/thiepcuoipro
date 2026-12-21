'use client';

import { Film, Heart, Sparkles } from 'lucide-react';
import { DynamicThemePreset } from '@/lib/templateCatalog100';
import { WeddingData } from '@/lib/types';
import { MonogramCrest, OrnamentalFlourish } from './TemplateOrnaments';

interface HeroProps {
  data: WeddingData;
  theme: DynamicThemePreset;
  accent: string;
  guestName?: string;
  invitedLabel: string;
  mainDate: {
    day: string;
    month: string;
    year: string;
    weekday: string;
    time: string;
    full: string;
  } | null;
  secondaryPhoto1: string;
  secondaryPhoto2: string;
}

/**
 * 8 Additional Bespoke Hero Banner Architectures (#9 -> #16):
 * stamp-vintage, diagonal-editorial, triptych-film, scroll-oriental,
 * heart-cutout, gallery-museum, overlap-collage, ribbon-glass.
 */
export function ExtraDynamicHeroBanner({
  data,
  theme,
  accent,
  guestName,
  invitedLabel,
  mainDate,
  secondaryPhoto1,
  secondaryPhoto2,
}: HeroProps) {
  const gInitial = (data.couple.groom.shortName.trim().split(/\s+/).pop() || 'T')[0].toUpperCase();
  const bInitial = (data.couple.bride.shortName.trim().split(/\s+/).pop() || 'H')[0].toUpperCase();

  // HERO 9: STAMP-VINTAGE (Serrated Postage Stamp + Airmail Border + Postmark Seal)
  if (theme.layout === 'stamp-vintage') {
    return (
      <section className="px-4 pb-12 pt-10">
        <div
          className="relative mx-auto max-w-2xl rounded-3xl p-2 shadow-2xl"
          style={{
            backgroundImage: `repeating-linear-gradient(135deg, ${accent} 0px, ${accent} 12px, #ffffff 12px, #ffffff 22px, ${theme.secondaryColor} 22px, ${theme.secondaryColor} 34px, #ffffff 34px, #ffffff 44px)`,
          }}
        >
          <div
            className="relative rounded-[1.25rem] px-5 py-9 text-center sm:px-10 sm:py-12"
            style={{ backgroundColor: theme.cardBg }}
          >
            {/* Top Postcard Header */}
            <div className="flex items-center justify-between border-b border-dashed pb-3 text-[10px] font-bold uppercase tracking-[0.28em]" style={{ borderColor: theme.borderColor, color: theme.mutedText }}>
              <span>AIR MAIL • PAR AVION</span>
              <span>{theme.badgeText}</span>
              <span>VN • {mainDate?.year || '2026'}</span>
            </div>

            {/* Circular Postmark Cancellation Seal */}
            <div
              className="pointer-events-none absolute right-5 top-14 hidden h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-2 border-dashed opacity-55 sm:flex"
              style={{ borderColor: accent, color: accent }}
            >
              <span className="text-[8px] font-extrabold tracking-widest">LOVE POST</span>
              <span className="my-0.5 font-mono text-xs font-black">
                {mainDate ? `${mainDate.day}.${mainDate.month}` : '28.12'}
              </span>
              <span className="text-[8px] font-bold tracking-widest">APPROVED</span>
            </div>

            {/* Serrated Postage Stamp Photo Frame */}
            <div className="relative mx-auto mt-7 max-w-[260px] rounded-xl border-4 border-dashed bg-white p-3 shadow-xl" style={{ borderColor: theme.borderColor }}>
              <div className="overflow-hidden rounded-md">
                <img
                  src={data.media.coverImage}
                  alt="Tem thư cưới"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase" style={{ color: theme.mutedText }}>
                <span>FOREVER POSTAGE</span>
                <span style={{ color: accent }}>100% LOVE</span>
              </div>
            </div>

            <h1 className="mt-6 font-script-wedding text-5xl sm:text-6xl" style={{ color: accent }}>
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p className="mt-2 font-mono text-xs font-bold tracking-[0.26em]" style={{ color: theme.mutedText }}>
                {mainDate.weekday.toUpperCase()} • {mainDate.day} / {mainDate.month} / {mainDate.year}
              </p>
            )}

            {guestName && (
              <div className="mx-auto mt-5 max-w-xs border-y border-dashed py-3" style={{ borderColor: theme.borderColor }}>
                <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: theme.mutedText }}>
                  TO / {invitedLabel}:
                </p>
                <p className="mt-0.5 font-serif-luxury text-xl font-bold" style={{ color: accent }}>
                  {guestName}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // HERO 10: DIAGONAL-EDITORIAL (Diagonal Color Split + Giant Watermark Initials)
  if (theme.layout === 'diagonal-editorial') {
    return (
      <section className="relative overflow-hidden pb-14 pt-10">
        {/* Bold Diagonal Color Block */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[68%]"
          style={{
            backgroundColor: theme.heroBg,
            clipPath: 'polygon(0 0, 100% 0, 100% 74%, 0 96%)',
          }}
        />
        {/* Oversized Monogram Watermark */}
        <div
          className="pointer-events-none absolute -right-8 top-10 select-none font-display-heritage text-[11rem] font-bold leading-none opacity-10 sm:text-[16rem]"
          style={{ color: theme.secondaryColor }}
        >
          {gInitial}&amp;{bInitial}
        </div>

        <div className="relative z-10 mx-auto grid max-w-4xl items-center gap-8 px-5 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-2xl">
              <img
                src={data.media.coverImage}
                alt="Bìa cắt chéo"
                className="aspect-[3/4] w-full object-cover"
              />
              {mainDate && (
                <div
                  className="absolute bottom-4 left-4 rounded-2xl px-4 py-2 text-white shadow-lg"
                  style={{ backgroundColor: accent }}
                >
                  <p className="font-mono text-lg font-extrabold leading-none">
                    {mainDate.day}.{mainDate.month}
                  </p>
                  <p className="text-[9px] tracking-[0.25em] opacity-85">{mainDate.year}</p>
                </div>
              )}
            </div>
          </div>

          <div className="text-left md:col-span-6">
            <span
              className="inline-block rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-[0.32em] text-white"
              style={{ backgroundColor: accent }}
            >
              {theme.badgeText}
            </span>
            <h1
              className="mt-4 font-serif-luxury text-4xl font-bold leading-tight sm:text-5xl"
              style={{ color: theme.isDark ? '#ffffff' : theme.textColor }}
            >
              <span className="md:text-white">{data.couple.groom.shortName}</span>
              <span
                className="my-1 block font-script-wedding text-4xl font-normal"
                style={{ color: theme.secondaryColor }}
              >
                &amp;
              </span>
              <span className="md:text-white">{data.couple.bride.shortName}</span>
            </h1>

            <div
              className="mt-6 rounded-2xl border p-5 shadow-md"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
            >
              <p className="font-lora-editorial text-sm italic leading-relaxed" style={{ color: theme.mutedText }}>
                “{data.content.quote || data.content.invitationMessage}”
              </p>
              {guestName && (
                <div className="mt-4 border-t pt-3" style={{ borderColor: theme.borderColor }}>
                  <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: theme.mutedText }}>
                    {invitedLabel}
                  </p>
                  <p className="font-serif-luxury text-lg font-bold" style={{ color: accent }}>
                    {guestName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // HERO 11: TRIPTYCH-FILM (3-Column 35mm Widescreen Cinema Banner)
  if (theme.layout === 'triptych-film') {
    return (
      <section
        className="relative overflow-hidden px-4 pb-14 pt-10 text-center"
        style={{
          backgroundColor: theme.heroBg,
          color: '#FFF9F0',
        }}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.32em]" style={{ color: theme.secondaryColor }}>
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5" />
              35MM CINEMA EDITION
            </span>
            <span>{theme.badgeText}</span>
            <span>{mainDate ? `${mainDate.day}.${mainDate.month}.${mainDate.year}` : '2026'}</span>
          </div>

          {/* Perforated Film Sprockets Top */}
          <div className="mb-2 flex justify-around opacity-40">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="h-2 w-4 rounded-xs bg-white/80" />
            ))}
          </div>

          {/* 3-Slice Triptych Photo Strip */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/20 bg-black/40 p-2 sm:gap-3 sm:p-3">
            {[secondaryPhoto1, data.media.coverImage, secondaryPhoto2].map((src, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-xl ${
                  i === 1 ? 'ring-2 ring-white/70' : 'opacity-90'
                }`}
              >
                <img
                  src={src}
                  alt={`Cảnh phim ${i + 1}`}
                  className="aspect-[2/3] w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9px] text-amber-200">
                  SCENE 0{i + 1}
                </span>
              </div>
            ))}
          </div>

          {/* Perforated Film Sprockets Bottom */}
          <div className="mt-2 flex justify-around opacity-40">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="h-2 w-4 rounded-xs bg-white/80" />
            ))}
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.38em] opacity-75">
            STARRING IN FOREVER
          </p>
          <h1 className="mt-1 font-display-heritage text-4xl font-bold tracking-[0.08em] text-white sm:text-6xl">
            {data.couple.groom.shortName}{' '}
            <span className="font-script-wedding font-normal" style={{ color: theme.secondaryColor }}>
              &amp;
            </span>{' '}
            {data.couple.bride.shortName}
          </h1>

          {guestName && (
            <div
              className="mt-5 inline-block rounded-full border bg-black/35 px-6 py-2 text-xs backdrop-blur-xs"
              style={{ borderColor: `${theme.secondaryColor}88` }}
            >
              <span style={{ color: theme.secondaryColor }}>{invitedLabel}: </span>
              <strong className="font-serif-luxury text-base text-white">{guestName}</strong>
            </div>
          )}
        </div>
      </section>
    );
  }

  // HERO 12: SCROLL-ORIENTAL (East-Asian Silk Hanging Scroll + Red Chop Seal + Vertical Title)
  if (theme.layout === 'scroll-oriental') {
    return (
      <section className="px-4 pb-12 pt-8">
        <div className="mx-auto max-w-2xl">
          {/* Top Scroll Wooden Roller */}
          <div
            className="mx-auto flex h-5 w-[104%] -ml-[2%] items-center justify-between rounded-full px-3 shadow-lg"
            style={{ backgroundColor: theme.heroBg }}
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.secondaryColor }} />
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.secondaryColor }} />
          </div>

          {/* Silk Hanging Scroll Body */}
          <div
            className="relative border-x-4 px-5 py-10 shadow-2xl sm:px-10"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.secondaryColor,
            }}
          >
            <div className="grid items-center gap-6 sm:grid-cols-12">
              {/* Vertical Calligraphy Column on Left */}
              <div className="flex items-center justify-center gap-4 sm:col-span-3 sm:flex-col">
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-md border-2 font-display-heritage text-2xl font-bold text-white shadow-md"
                  style={{ backgroundColor: accent, borderColor: theme.secondaryColor }}
                >
                  囍
                </span>
                <p
                  className="font-display-heritage text-sm font-bold tracking-[0.35em] sm:[writing-mode:vertical-rl]"
                  style={{ color: accent }}
                >
                  TRĂM NĂM HẠNH PHÚC
                </p>
              </div>

              {/* Main Silk Framed Portrait */}
              <div className="sm:col-span-9 text-center sm:text-left">
                <div
                  className="overflow-hidden rounded-xl border-2 p-1.5 shadow-lg"
                  style={{ borderColor: theme.secondaryColor }}
                >
                  <img
                    src={data.media.coverImage}
                    alt="Cuộn tranh cưới"
                    className="aspect-[4/5] w-full rounded-lg object-cover"
                  />
                </div>
                <p
                  className="mt-5 text-[10px] font-bold uppercase tracking-[0.35em]"
                  style={{ color: theme.mutedText }}
                >
                  {theme.badgeText}
                </p>
                <h1 className="mt-1 font-script-wedding text-4xl sm:text-5xl" style={{ color: accent }}>
                  {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                </h1>
                {mainDate && (
                  <p className="mt-1.5 text-xs font-bold tracking-[0.28em]" style={{ color: theme.mutedText }}>
                    {mainDate.day} • THÁNG {mainDate.month} • {mainDate.year}
                  </p>
                )}
                {guestName && (
                  <p className="mt-3 text-sm">
                    <span style={{ color: theme.mutedText }}>{invitedLabel}: </span>
                    <strong style={{ color: accent }}>{guestName}</strong>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Scroll Wooden Roller */}
          <div
            className="mx-auto flex h-5 w-[104%] -ml-[2%] items-center justify-between rounded-full px-3 shadow-lg"
            style={{ backgroundColor: theme.heroBg }}
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.secondaryColor }} />
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.secondaryColor }} />
          </div>
        </div>
      </section>
    );
  }

  // HERO 13: HEART-CUTOUT (Romantic Ribbon Banner + Scalloped/Heart Focal Medallion)
  if (theme.layout === 'heart-cutout') {
    return (
      <section className="relative overflow-hidden px-4 pb-12 pt-10 text-center">
        <div className="mx-auto max-w-2xl">
          {/* Ribbon Banner */}
          <div
            className="mx-auto inline-flex items-center gap-2 rounded-full px-6 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-white shadow-md"
            style={{ backgroundColor: accent }}
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>{theme.badgeText}</span>
            <Heart className="h-3.5 w-3.5 fill-current" />
          </div>

          {/* Scalloped Heart-Framed Portrait with Side Mini Circles */}
          <div className="relative mx-auto mt-8 flex items-center justify-center">
            <div className="hidden h-24 w-24 -mr-6 overflow-hidden rounded-full border-4 border-white shadow-lg sm:block">
              <img src={secondaryPhoto1} alt="" className="h-full w-full object-cover" />
            </div>

            <div className="relative z-10 w-64 sm:w-72">
              <div
                className="overflow-hidden rounded-[48%_48%_46%_46%/38%_38%_62%_62%] border-[6px] border-white bg-white shadow-2xl"
                style={{ boxShadow: `0 20px 48px -12px ${accent}55` }}
              >
                <img
                  src={data.media.coverImage}
                  alt="Ảnh cưới trái tim"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <span
                className="absolute -bottom-3 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                <Heart className="h-4 w-4 fill-current" />
              </span>
            </div>

            <div className="hidden h-24 w-24 -ml-6 overflow-hidden rounded-full border-4 border-white shadow-lg sm:block">
              <img src={secondaryPhoto2} alt="" className="h-full w-full object-cover" />
            </div>
          </div>

          <h1 className="mt-8 font-script-wedding text-5xl sm:text-6xl" style={{ color: accent }}>
            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
          </h1>
          <OrnamentalFlourish color={theme.secondaryColor} variant="floral" />
          {mainDate && (
            <p className="text-xs font-bold tracking-[0.3em]" style={{ color: theme.mutedText }}>
              {mainDate.weekday.toUpperCase()} • {mainDate.day} . {mainDate.month} . {mainDate.year}
            </p>
          )}
          {guestName && (
            <div
              className="mt-5 inline-flex items-center gap-2 rounded-full border bg-white px-6 py-2.5 shadow-sm"
              style={{ borderColor: theme.borderColor }}
            >
              <span className="text-xs" style={{ color: theme.mutedText }}>
                {invitedLabel}:
              </span>
              <strong className="font-serif-luxury text-base" style={{ color: accent }}>
                {guestName}
              </strong>
            </div>
          )}
        </div>
      </section>
    );
  }

  // HERO 14: GALLERY-MUSEUM (Fine Art Matboard Frame + Brass Exhibition Plaque)
  if (theme.layout === 'gallery-museum') {
    return (
      <section className="px-4 pb-12 pt-10 text-center">
        <div className="mx-auto max-w-xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.42em]" style={{ color: theme.mutedText }}>
            FINE ART EXHIBITION • {theme.badgeText}
          </p>

          {/* Museum Wide Matboard Frame */}
          <div
            className="mt-6 border-[12px] bg-white p-6 shadow-2xl sm:p-9"
            style={{ borderColor: theme.heroBg }}
          >
            <div className="overflow-hidden border border-stone-200">
              <img
                src={data.media.coverImage}
                alt="Triển lãm ảnh cưới"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          {/* Museum Brass Title Plaque Underneath */}
          <div
            className="mx-auto mt-6 max-w-sm rounded-xl border px-6 py-4 shadow-sm"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.secondaryColor }}
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.35em]" style={{ color: theme.mutedText }}>
              PIECE NO. 01 • FOREVER COLLECTION
            </p>
            <h1 className="mt-1 font-display-heritage text-3xl font-bold tracking-wide" style={{ color: accent }}>
              {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p className="mt-1 font-mono text-[11px] tracking-[0.25em]" style={{ color: theme.mutedText }}>
                {mainDate.day} • {mainDate.month} • {mainDate.year}
              </p>
            )}
            {guestName && (
              <p className="mt-2.5 border-t pt-2 text-xs" style={{ borderColor: theme.borderColor }}>
                {invitedLabel}: <strong style={{ color: accent }}>{guestName}</strong>
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  // HERO 15: OVERLAP-COLLAGE (Asymmetric Dual-Photo Overlapping Editorial Collage)
  if (theme.layout === 'overlap-collage') {
    return (
      <section className="mx-auto max-w-4xl px-4 pb-12 pt-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          {/* Left Overlapping Dual-Photo Stack */}
          <div className="relative pb-12 pr-8 md:col-span-7">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={data.media.coverImage}
                alt="Ảnh chính"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            {/* Secondary Offset Overlapping Photo */}
            <div className="absolute bottom-0 right-0 w-40 overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-2xl sm:w-48">
              <img
                src={secondaryPhoto1}
                alt="Ảnh xếp lớp"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Overlapping Typography Card */}
          <div
            className="relative z-10 rounded-3xl border p-7 shadow-xl md:-ml-10 md:col-span-5"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.34em]" style={{ color: accent }}>
              {theme.badgeText}
            </p>
            <h1 className="mt-3 font-script-wedding text-4xl leading-tight sm:text-5xl" style={{ color: accent }}>
              {data.couple.groom.shortName}
              <span className="block text-2xl opacity-65">&amp;</span>
              {data.couple.bride.shortName}
            </h1>
            {mainDate && (
              <p className="mt-4 font-mono text-xs font-bold tracking-[0.24em]" style={{ color: theme.mutedText }}>
                {mainDate.day} . {mainDate.month} . {mainDate.year} — {mainDate.time}
              </p>
            )}
            <p className="mt-4 text-xs leading-relaxed" style={{ color: theme.mutedText }}>
              {data.content.invitationMessage}
            </p>
            {guestName && (
              <div
                className="mt-5 rounded-xl border-l-4 px-4 py-2.5"
                style={{ borderColor: accent, backgroundColor: theme.pageBg }}
              >
                <p className="text-[10px] uppercase tracking-widest" style={{ color: theme.mutedText }}>
                  {invitedLabel}
                </p>
                <p className="font-serif-luxury text-lg font-bold">{guestName}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // HERO 16: RIBBON-GLASS (Full-Bleed Frosted Glassmorphism Crystal Card)
  return (
    <section className="relative flex min-h-dvh-safe items-center justify-center overflow-hidden px-4 py-14 text-center">
      <img
        src={data.media.coverImage}
        alt="Nền thủy tinh mờ"
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${theme.heroBg}88 0%, ${theme.heroBg}BB 100%)`,
        }}
      />

      {/* Frosted Crystal Glass Invitation Card */}
      <div className="relative z-10 w-full max-w-md rounded-[2.4rem] border border-white/40 bg-white/15 p-7 text-white shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.32em]">
          <Sparkles className="h-3 w-3" />
          {theme.badgeText}
        </div>

        <div className="mt-5">
          <MonogramCrest
            groomName={data.couple.groom.shortName}
            brideName={data.couple.bride.shortName}
            accent="#ffffff"
            secondary={theme.secondaryColor}
          />
        </div>

        <h1 className="mt-5 font-script-wedding text-5xl text-white drop-shadow-sm sm:text-6xl">
          {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
        </h1>

        {mainDate && (
          <p className="mt-3 font-mono text-xs font-bold tracking-[0.32em] text-white/90">
            {mainDate.day} • {mainDate.month} • {mainDate.year}
          </p>
        )}

        <p className="mt-4 font-lora-editorial text-xs italic leading-relaxed text-white/85">
          “{data.content.quote || data.content.invitationMessage}”
        </p>

        {guestName && (
          <div className="mt-6 rounded-2xl border border-white/35 bg-black/25 px-5 py-3 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: theme.secondaryColor }}>
              {invitedLabel}
            </p>
            <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white">{guestName}</p>
          </div>
        )}
      </div>
    </section>
  );
}
