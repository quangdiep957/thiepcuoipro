'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, Gift, X } from 'lucide-react';
import { BankInfo } from '@/lib/types';
import { buildGiftVietQrUrl } from '@/lib/vietqr';

interface Props {
  groomName: string;
  brideName: string;
  groomBank?: BankInfo;
  brideBank?: BankInfo;
  accentColor?: string;
}

export function GiftQrSection({
  groomName,
  brideName,
  groomBank,
  brideBank,
  accentColor = '#8B1E24',
}: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const hasGroomBank = Boolean(groomBank?.accountNo?.trim());
  const hasBrideBank = Boolean(brideBank?.accountNo?.trim());

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!hasGroomBank && !hasBrideBank) return null;

  const copyAccount = (accNo: string) => {
    navigator.clipboard?.writeText(accNo);
    setCopied(accNo);
    setTimeout(() => setCopied(null), 2000);
  };

  const bankCards = [
    hasGroomBank && groomBank
      ? {
          key: 'groom',
          badge: 'Mừng cưới Chú Rể',
          badgeClass: 'bg-stone-200 text-stone-700',
          personName: groomName,
          bank: groomBank,
          qrUrl: buildGiftVietQrUrl(groomBank, `Mung cuoi ${groomName}`),
        }
      : null,
    hasBrideBank && brideBank
      ? {
          key: 'bride',
          badge: 'Mừng cưới Cô Dâu',
          badgeClass: 'bg-rose-100 text-rose-800',
          personName: brideName,
          bank: brideBank,
          qrUrl: buildGiftVietQrUrl(brideBank, `Mung cuoi ${brideName}`),
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    badge: string;
    badgeClass: string;
    personName: string;
    bank: BankInfo;
    qrUrl: string;
  }>;

  const modalContent = open ? (
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Hộp Mừng Cưới VietQR"
    >
      <div className="flex min-h-full items-center justify-center py-2">
        <div
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white text-stone-900 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Modal Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-100 bg-white/95 px-5 py-4 backdrop-blur-sm sm:px-6">
            <div>
              <h3 className="font-serif-luxury text-lg font-bold text-stone-900 sm:text-xl">
                Gửi Quà Mừng Cưới
              </h3>
              <p className="text-xs text-stone-500">
                Quét mã VietQR bằng ứng dụng ngân hàng bất kỳ
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng hộp mừng cưới"
              className="rounded-full bg-stone-100 p-2 text-stone-600 transition hover:bg-stone-200 hover:text-stone-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* QR Cards Grid */}
          <div
            className={`grid gap-4 p-4 sm:gap-5 sm:p-6 ${
              bankCards.length > 1 ? 'sm:grid-cols-2' : 'mx-auto max-w-sm grid-cols-1'
            }`}
          >
            {bankCards.map((item) => (
              <div
                key={item.key}
                className="flex flex-col items-center rounded-2xl border border-stone-200 bg-stone-50/80 p-4 text-center"
              >
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
                <p className="mt-1.5 font-serif-luxury text-base font-bold text-stone-900">
                  {item.personName}
                </p>

                <div className="mt-3 w-full max-w-[260px] overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-xs">
                  <img
                    src={item.qrUrl}
                    alt={`VietQR ${item.personName}`}
                    className="block h-auto w-full object-contain"
                  />
                </div>

                <div className="mt-3 space-y-0.5 text-xs text-stone-600">
                  <p className="font-semibold text-stone-900">{item.bank.bankId}</p>
                  <p className="font-mono text-sm font-bold text-stone-900">
                    {item.bank.accountNo}
                  </p>
                  {item.bank.accountName && <p>{item.bank.accountName}</p>}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyAccount(item.bank.accountNo)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                  >
                    {copied === item.bank.accountNo ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Đã sao chép STK
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Sao chép STK
                      </>
                    )}
                  </button>
                  <a
                    href={item.qrUrl}
                    target="_blank"
                    rel="noreferrer"
                    download={`vietqr-${item.bank.accountNo}.png`}
                    className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Mở ảnh QR
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <div className="text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 active:scale-95"
          style={{ backgroundColor: accentColor }}
        >
          <Gift className="h-4 w-4" />
          Hộp Mừng Cưới (VietQR)
        </button>
      </div>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
