'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GitBranch, GitCommitHorizontal, GitMerge, MapPin, Terminal } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function ItGitMergeTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [merged, setMerged] = useState(previewMode);
  const accent = data.settings.primaryColor || '#2EA043';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  const handleMerge = () => {
    setMerged(true);
    onReveal?.();
  };

  return (
    <div className="relative min-h-dvh-safe bg-[#0D1117] font-mono text-[#E6EDF3]">
      {/* Terminal Git Merge Splash */}
      <AnimatePresence>
        {!merged && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#010409] px-4"
          >
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#30363D] bg-[#0D1117] shadow-2xl">
              {/* macOS Window Bar */}
              <div className="flex items-center justify-between border-b border-[#30363D] bg-[#161B22] px-4 py-3">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                  <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                  <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-[11px] text-[#8B949E]">wedding-release — zsh</span>
                <Terminal className="h-3.5 w-3.5 text-[#8B949E]" />
              </div>

              <div className="space-y-2.5 p-6 text-xs leading-relaxed">
                <p className="text-[#8B949E]">
                  <span className="text-[#3FB950]">➜</span>{' '}
                  <span className="text-[#58A6FF]">~/life</span> git status
                </p>
                <p className="text-[#E6EDF3]">
                  On branch <span className="text-[#D2A8FF]">main</span>
                </p>
                <p className="text-[#3FB950]">
                  ✓ Ready to merge <span className="underline">{data.couple.groom.shortName}</span> +{' '}
                  <span className="underline">{data.couple.bride.shortName}</span>
                </p>
                <p className="text-[#8B949E]">0 conflicts found • 100% compatibility passed</p>
                {guestName && (
                  <p className="rounded-lg border border-[#30363D] bg-[#161B22] px-3 py-2 text-[#79C0FF]">
                    reviewer: &quot;{guestName}&quot; (required approval)
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleMerge}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95"
                  style={{ backgroundColor: accent }}
                >
                  <GitMerge className="h-4 w-4" />
                  $ git merge --forever (Mở Thiệp)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top IDE File Tab Bar */}
      <div className="border-b border-[#30363D] bg-[#161B22] px-4 py-2.5">
        <div className="mx-auto flex max-w-3xl items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-[#A371F7]" />
            <span className="font-bold text-white">wedding-v2026.tsx</span>
            <span className="rounded-full bg-[#238636]/20 px-2 py-0.5 text-[10px] font-bold text-[#3FB950]">
              PR #01 MERGED
            </span>
          </div>
          <span className="text-[11px] text-[#8B949E]">UTF-8 • TypeScript</span>
        </div>
      </div>

      {/* Hero Cover + Code Header */}
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-8">
        <div className="overflow-hidden rounded-3xl border border-[#30363D] bg-[#161B22] shadow-xl">
          <div className="relative h-80 sm:h-96">
            <img
              src={data.media.coverImage}
              alt="Couple dev cover"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#238636] px-3 py-1 text-[11px] font-bold text-white">
                <GitMerge className="h-3.5 w-3.5" />
                Release v1.0.0 — Married
              </span>
              <h1 className="mt-2 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {data.couple.groom.shortName} <span className="text-[#3FB950]">&amp;&amp;</span>{' '}
                {data.couple.bride.shortName}
              </h1>
              {mainDate && (
                <p className="mt-1 text-xs text-[#79C0FF]">
                  deployAt: &quot;{mainDate.day}/{mainDate.month}/{mainDate.year} {mainDate.time}&quot;
                </p>
              )}
            </div>
          </div>

          {/* Code Block Invitation */}
          <div className="border-t border-[#30363D] bg-[#0D1117] p-5 text-xs leading-6 sm:p-6 sm:text-sm">
            <p className="text-[#8B949E]">{'// '}{data.content.greetingTitle}</p>
            <p>
              <span className="text-[#FF7B72]">const</span>{' '}
              <span className="text-[#79C0FF]">invitation</span> = {'{'}
            </p>
            <div className="pl-5">
              {guestName && (
                <p>
                  <span className="text-[#D2A8FF]">vipGuest</span>:{' '}
                  <span className="text-[#A5D6FF]">&quot;{guestName}&quot;</span>,
                </p>
              )}
              <p>
                <span className="text-[#D2A8FF]">groom</span>:{' '}
                <span className="text-[#A5D6FF]">&quot;{data.couple.groom.fullName}&quot;</span>,
              </p>
              <p>
                <span className="text-[#D2A8FF]">bride</span>:{' '}
                <span className="text-[#A5D6FF]">&quot;{data.couple.bride.fullName}&quot;</span>,
              </p>
              <p>
                <span className="text-[#D2A8FF]">message</span>:{' '}
                <span className="text-[#A5D6FF]">&quot;{data.content.invitationMessage}&quot;</span>,
              </p>
              <p>
                <span className="text-[#D2A8FF]">status</span>:{' '}
                <span className="text-[#3FB950]">&quot;HAPPILY_EVER_AFTER&quot;</span>
              </p>
            </div>
            <p>{'};'}</p>
          </div>
        </div>
      </section>

      {/* Countdown */}
      {data.settings.showCountdown && mainEvent && (
        <section className="mx-auto max-w-2xl px-4 pb-10">
          <p className="mb-3 text-center text-xs text-[#8B949E]">
            $ countdown --target=&quot;{mainEvent.title}&quot;
          </p>
          <CountdownTimer targetDate={mainEvent.dateTime} accentColor="#3FB950" variant="dark" />
        </section>
      )}

      {/* Git Log Love Story */}
      {data.content.loveStory.length > 0 && (
        <section className="mx-auto max-w-2xl px-4 py-8">
          <h3 className="flex items-center justify-center gap-2 text-lg font-bold text-[#79C0FF]">
            <GitCommitHorizontal className="h-5 w-5 text-[#3FB950]" />
            git log --oneline --love-story
          </h3>
          <div className="mt-6 space-y-3 border-l-2 border-[#30363D] pl-5">
            {data.content.loveStory.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-[#30363D] bg-[#161B22] p-4"
              >
                <span className="absolute -left-[27px] top-5 h-3 w-3 rounded-full bg-[#3FB950] ring-4 ring-[#0D1117]" />
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="rounded bg-[#1F6FEB]/20 px-2 py-0.5 text-[#58A6FF]">
                    commit #{idx + 1}a9f{item.year}
                  </span>
                  <span className="text-[#8B949E]">{item.year}</span>
                </div>
                <h4 className="mt-1.5 font-sans text-base font-bold text-white">
                  feat: {item.title}
                </h4>
                <p className="mt-1 font-sans text-xs leading-relaxed text-[#8B949E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Events as Deploy Endpoints */}
      <section className="mx-auto max-w-2xl px-4 py-8">
        <h3 className="text-center text-lg font-bold text-[#3FB950]">
          {'{'} Production Endpoints / Events {'}'}
        </h3>
        <div className="mt-6 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div
                key={ev.id}
                className="rounded-2xl border border-[#30363D] bg-[#161B22] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded bg-[#238636]/20 px-2 py-0.5 text-[11px] font-bold text-[#3FB950]">
                      POST /{ev.id}
                    </span>
                    <h4 className="mt-2 font-sans text-lg font-bold text-white">{ev.title}</h4>
                    <p className="mt-1 text-xs text-[#79C0FF]">{d.full}</p>
                    <p className="mt-2 font-sans text-sm font-semibold text-[#E6EDF3]">
                      {ev.venueName}
                    </p>
                    <p className="font-sans text-xs text-[#8B949E]">{ev.address}</p>
                  </div>
                  {ev.mapUrl && (
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#238636] px-4 py-2 text-xs font-bold text-white hover:bg-[#2ea043]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Open Maps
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
          <h3 className="mb-5 text-center text-base font-bold text-[#D2A8FF]">
            ./assets/pre-wedding-gallery/*
          </h3>
          <GalleryLightbox images={data.media.gallery} roundedClass="rounded-xl" />
        </section>
      )}

      {data.settings.showGiftQr && (
        <section className="px-4 py-8 font-sans">
          <GiftQrSection
            groomName={data.couple.groom.fullName}
            brideName={data.couple.bride.fullName}
            groomBank={data.couple.groom.bank}
            brideBank={data.couple.bride.bank}
            accentColor="#238636"
          />
        </section>
      )}

      <div className="bg-[#F6F8FA] font-sans text-stone-900">
        <RsvpAndWishesSection
          slug={slug}
          initialGuestName={guestName}
          initialWishes={wishes}
          showRsvp={data.settings.showRsvp}
          showWishes={data.settings.showWishes}
          accentColor="#238636"
          previewMode={previewMode}
        />
      </div>
    </div>
  );
}
