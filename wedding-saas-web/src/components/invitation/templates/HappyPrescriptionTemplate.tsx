'use client';

import { useState } from 'react';
import { Calendar, HeartPulse, MapPin, Pill, ShieldCheck, Stethoscope } from 'lucide-react';
import { formatWeddingDate } from '@/lib/vietqr';
import { CountdownTimer } from '../CountdownTimer';
import { GalleryLightbox } from '../GalleryLightbox';
import { GiftQrSection } from '../GiftQrModal';
import { RsvpAndWishesSection } from '../RsvpAndWishesSection';
import { TemplateProps } from './WaxSealRedTemplate';

export function HappyPrescriptionTemplate({
  data,
  guestName,
  slug,
  wishes,
  onReveal,
  previewMode = false,
}: TemplateProps) {
  const [opened, setOpened] = useState(previewMode);
  const accent = data.settings.primaryColor || '#0F766E';
  const mainEvent = data.events[0];
  const mainDate = mainEvent ? formatWeddingDate(mainEvent.dateTime) : null;

  return (
    <div className="min-h-dvh-safe bg-[#F0F9F7] text-[#11312E]">
      {/* Medical Rx Splash Screen */}
      {!opened && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#E6F6F3] px-5">
          <div className="w-full max-w-sm rounded-3xl border-2 border-[#0F766E] bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
              <HeartPulse className="h-9 w-9" />
            </div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#0F766E]">
              Bệnh Viện Tình Yêu • Khoa Hạnh Phúc
            </p>
            <h1 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-900">
              Đơn Thuốc Hạnh Phúc
            </h1>
            <p className="mt-1 text-xs text-stone-500">
              Mã hồ sơ: <strong className="font-mono text-[#0F766E]">RX-LOVE-2026</strong>
            </p>
            {guestName && (
              <div className="mt-4 rounded-xl bg-[#F0F9F7] px-4 py-2.5 text-xs text-[#0F766E]">
                Kính gửi khách mời đặc biệt: <strong className="block text-sm">{guestName}</strong>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setOpened(true);
                onReveal?.();
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
              style={{ backgroundColor: accent }}
            >
              <Stethoscope className="h-4 w-4" />
              Mở Đơn Thuốc & Nhận Thiệp
            </button>
          </div>
        </div>
      )}

      {/* Official Prescription Sheet */}
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <div className="overflow-hidden rounded-[2rem] border-2 border-[#0F766E]/30 bg-white shadow-lg">
          {/* Header Banner */}
          <div
            className="flex items-center justify-between px-6 py-4 text-white"
            style={{ backgroundColor: accent }}
          >
            <div className="flex items-center gap-2.5">
              <HeartPulse className="h-5 w-5" />
              <div className="leading-tight">
                <p className="text-xs font-bold uppercase tracking-wider">Đơn Thuốc Hạnh Phúc</p>
                <p className="text-[10px] opacity-85">KHOA TIM MẠCH &amp; CHUNG ĐÔI</p>
              </div>
            </div>
            <span className="font-serif-luxury text-3xl font-bold italic">Rx</span>
          </div>

          {/* Photo Header */}
          <div className="relative h-72 sm:h-80">
            <img
              src={data.media.coverImage}
              alt="Couple photo"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="rounded-full bg-emerald-500/90 px-3 py-0.5 text-[10px] font-bold uppercase">
                Chẩn đoán: Yêu Nhau Trọn Đời
              </span>
              <h1 className="mt-1.5 font-serif-luxury text-3xl font-bold sm:text-4xl">
                {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
            </div>
          </div>

          {/* Prescription Details */}
          <div className="p-6 sm:p-8">
            <div className="grid gap-3 rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-stone-500">Chú rể (Bệnh nhân 01):</span>
                <p className="font-bold text-stone-900">{data.couple.groom.fullName}</p>
                <p className="text-[11px] text-stone-500">{data.couple.groom.parentTitle}</p>
              </div>
              <div>
                <span className="text-stone-500">Cô dâu (Bệnh nhân 02):</span>
                <p className="font-bold text-stone-900">{data.couple.bride.fullName}</p>
                <p className="text-[11px] text-stone-500">{data.couple.bride.parentTitle}</p>
              </div>
              <div className="sm:col-span-2 border-t border-[#99F6E4]/60 pt-2">
                <span className="text-stone-500">Người chứng giám / Khách mời: </span>
                <strong className="text-sm text-[#0F766E]">
                  {guestName || 'Quý Khách Thân Yêu'}
                </strong>
              </div>
            </div>

            {/* Dosage List */}
            <div className="mt-6 space-y-3">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                <Pill className="h-4 w-4" />
                Chỉ Định Điều Trị Trọn Đời
              </h2>
              <div className="divide-y divide-stone-100 rounded-2xl border border-stone-200 px-4 text-xs">
                <div className="flex items-center justify-between py-3">
                  <span className="font-semibold text-stone-800">1. Yêu thương &amp; Thấu hiểu 1000mg</span>
                  <span className="font-mono text-[#0F766E]">Dùng mỗi ngày</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-semibold text-stone-800">2. Nụ cười &amp; Nhường nhịn 500mg</span>
                  <span className="font-mono text-[#0F766E]">Sáng / Trưa / Tối</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-semibold text-stone-800">3. Tham dự tiệc cưới chung vui</span>
                  <span className="font-mono font-bold text-rose-600">
                    {mainDate ? `${mainDate.day}/${mainDate.month}/${mainDate.year}` : 'Bắt buộc!'}
                  </span>
                </div>
              </div>
            </div>

            {/* Doctor's Note & Red Stamp */}
            <div className="relative mt-6 rounded-2xl bg-stone-50 p-5 text-sm leading-relaxed text-stone-700">
              <p>{data.content.invitationMessage}</p>
              <div className="mt-4 flex justify-end">
                <div className="inline-flex rotate-[-8deg] flex-col items-center rounded-xl border-2 border-rose-600/80 px-3.5 py-1.5 text-center text-rose-600">
                  <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    ĐÃ DUYỆT HẠNH PHÚC
                  </span>
                  <span className="text-[9px] font-semibold">Vĩnh Viễn Không Hết Hạn</span>
                </div>
              </div>
            </div>

            {data.settings.showCountdown && mainEvent && (
              <div className="mt-8">
                <CountdownTimer targetDate={mainEvent.dateTime} accentColor={accent} variant="light" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Appointments (Events) */}
      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h3 className="text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
          Lịch Hẹn Tái Khám (Lễ Cưới)
        </h3>
        <div className="mt-5 space-y-4">
          {data.events.map((ev) => {
            const d = formatWeddingDate(ev.dateTime);
            return (
              <div key={ev.id} className="rounded-3xl border border-[#B2DFDB] bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2F1] px-3 py-0.5 text-xs font-bold text-[#0F766E]">
                      <Calendar className="h-3 w-3" />
                      {d.full}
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
          <h3 className="mb-5 text-center font-serif-luxury text-2xl font-bold" style={{ color: accent }}>
            Hồ Sơ Ảnh Kỷ Niệm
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
