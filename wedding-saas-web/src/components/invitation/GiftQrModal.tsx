'use client';

import { useState } from 'react';
import { Check, Copy, Gift, X } from 'lucide-react';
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

  if (!groomBank && !brideBank) return null;

  const copyAccount = (accNo: string) => {
    navigator.clipboard?.writeText(accNo);
    setCopied(accNo);
    setTimeout(() => setCopied(null), 2000);
  };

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

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-stone-900">
                  Gửi Quà Mừng Cưới
                </h3>
                <p className="text-xs text-stone-500">
                  Quét mã VietQR bằng ứng dụng ngân hàng bất kỳ
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {groomBank && (
                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-center">
                  <span className="inline-block rounded-full bg-stone-200 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-stone-700">
                    Mừng cưới Chú Rể
                  </span>
                  <p className="mt-1.5 font-serif-luxury text-base font-bold text-stone-900">
                    {groomName}
                  </p>
                  <img
                    src={buildGiftVietQrUrl(groomBank, `Mung cuoi ${groomName}`)}
                    alt={`VietQR ${groomName}`}
                    className="mx-auto mt-3 h-48 w-48 rounded-xl border border-stone-200 bg-white object-contain p-1.5"
                  />
                  <div className="mt-3 space-y-0.5 text-xs text-stone-600">
                    <p className="font-semibold text-stone-900">{groomBank.bankId}</p>
                    <p className="font-mono text-sm font-bold text-stone-900">
                      {groomBank.accountNo}
                    </p>
                    <p>{groomBank.accountName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyAccount(groomBank.accountNo)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                  >
                    {copied === groomBank.accountNo ? (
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
                </div>
              )}

              {brideBank && (
                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-center">
                  <span className="inline-block rounded-full bg-rose-100 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-rose-800">
                    Mừng cưới Cô Dâu
                  </span>
                  <p className="mt-1.5 font-serif-luxury text-base font-bold text-stone-900">
                    {brideName}
                  </p>
                  <img
                    src={buildGiftVietQrUrl(brideBank, `Mung cuoi ${brideName}`)}
                    alt={`VietQR ${brideName}`}
                    className="mx-auto mt-3 h-48 w-48 rounded-xl border border-stone-200 bg-white object-contain p-1.5"
                  />
                  <div className="mt-3 space-y-0.5 text-xs text-stone-600">
                    <p className="font-semibold text-stone-900">{brideBank.bankId}</p>
                    <p className="font-mono text-sm font-bold text-stone-900">
                      {brideBank.accountNo}
                    </p>
                    <p>{brideBank.accountName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyAccount(brideBank.accountNo)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                  >
                    {copied === brideBank.accountNo ? (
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
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
