'use client';

import { useState } from 'react';
import {
  BellRing,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Flag,
  FolderKanban,
  MapPin,
  Users,
} from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function LifetimeTaskTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [accepted, setAccepted] = useState(previewMode);
  const accent = data.settings.primaryColor || '#4F46E5';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#F7F7F5] text-[#1F2328]">
      {/* Urgent Office Ticket Notification Splash */}
      {!accepted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/95 px-5">
          <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700">
                <Flag className="h-3 w-3" /> Priority: P0 • Urgent
              </span>
              <span className="font-mono text-xs text-stone-400">WED-2026</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: accent }}
              >
                <BellRing className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-stone-500">Bạn vừa được tag vào 1 task mới</p>
                <h1 className="text-lg font-extrabold text-stone-900">
                  Dự Án: Task Chung Thân
                </h1>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-stone-50 p-4 text-xs text-stone-600 space-y-1.5">
              <p>
                <strong>Assignees:</strong> {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </p>
              <p>
                <strong>VIP Stakeholder:</strong>{' '}
                <span className="font-bold text-indigo-700">{guestName || 'Bạn Thân Yêu'}</span>
              </p>
              <p>
                <strong>Deadline:</strong>{' '}
                {mainDate ? `${mainDate.day}/${mainDate.month}/${mainDate.year}` : 'Trọn đời'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setAccepted(true);
                onReveal?.();
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
              style={{ backgroundColor: accent }}
            >
              <CheckSquare className="h-4 w-4" />
              Accept Task &amp; Xem Chi Tiết
            </button>
          </div>
        </div>
      )}

      {/* Notion / Jira Workspace Header */}
      <div className="border-b border-stone-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-3xl items-center justify-between text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <FolderKanban className="h-4 w-4" style={{ color: accent }} />
            <span className="font-semibold text-stone-900">Life OS / Sprint 2026 / WED-01</span>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
            STATUS: LOCKED IN
          </span>
        </div>
      </div>

      {/* Main Ticket Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-8">
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
          <div className="relative h-72 sm:h-88">
            <img
              src={data.media.coverImage}
              alt="Project Wedding Cover"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-indigo-500 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  EPIC: VỀ CHUNG MỘT NHÀ
                </span>
                <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold uppercase text-stone-950">
                  NO CANCEL • NO ROLLBACK
                </span>
              </div>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
            </div>
          </div>

          {/* Ticket Properties Table */}
          <div className="p-6 sm:p-8">
            <div className="grid gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-stone-400" />
                <div>
                  <span className="text-stone-400">Project Co-Leads:</span>
                  <p className="font-bold text-stone-900">
                    {data.couple.groom.fullName} &amp; {data.couple.bride.fullName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <div>
                  <span className="text-stone-400">Khách mời danh dự (Stakeholder):</span>
                  <p className="font-bold text-indigo-700">{guestName || 'Quý Khách Thân Yêu'}</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Mô tả nhiệm vụ ({data.content.greetingTitle})
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {data.content.invitationMessage}
              </p>
            </div>

            {/* Subtasks Checklist */}
            <div className="mt-6 space-y-2 rounded-2xl border border-stone-200 p-4">
              <p className="text-xs font-bold text-stone-800">Checklist bắt buộc của khách mời:</p>
              {[
                'Lên đồ thật đẹp (Dresscode: Rạng rỡ & Hạnh phúc)',
                'Có mặt đúng giờ để nâng ly chúc mừng Team Nhà Trai & Nhà Gái',
                'Xác nhận RSVP bên dưới để BTC chốt KPI mâm cỗ',
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 text-xs text-stone-600">
                  <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{t}</span>
                </div>
              ))}
            </div>

            {data.settings.showCountdown && mainEvent && (
              <div className="mt-8">
                <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-stone-400">
                  Countdown To Go-Live
                </p>
                <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sprint Timeline (Events) */}
      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h3 className="text-center text-xl font-extrabold text-stone-900">
          Lịch Họp &amp; Tiệc Kick-Off (Events)
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {data.events.map((ev, i) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                <div>
                  <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700">
                    MEETING #{i + 1}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-stone-900">{ev.title}</h4>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-600">
                    <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                    {d.full}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-stone-800">{ev.venueName}</p>
                  <p className="text-xs text-stone-500">{ev.address}</p>
                </div>
                {ev.mapUrl && (
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Mở Google Maps
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery */}
      {data.media.gallery.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <h3 className="mb-5 text-center text-xl font-extrabold text-stone-900">
            Tài Liệu Đính Kèm (Album Ảnh)
          </h3>
          <GalleryLightbox images={data.media.gallery} />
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
