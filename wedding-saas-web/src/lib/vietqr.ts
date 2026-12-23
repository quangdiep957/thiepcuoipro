import { BankInfo } from './types';

export const VIET_BANKS = [
  { id: 'VCB', name: 'Vietcombank' },
  { id: 'TCB', name: 'Techcombank' },
  { id: 'MB', name: 'MB Bank' },
  { id: 'ACB', name: 'ACB' },
  { id: 'BIDV', name: 'BIDV' },
  { id: 'ICB', name: 'VietinBank' },
  { id: 'VPB', name: 'VPBank' },
  { id: 'TPB', name: 'TPBank' },
  { id: 'VIB', name: 'VIB' },
  { id: 'MSB', name: 'MSB' },
  { id: 'STB', name: 'Sacombank' },
  { id: 'AGRIBANK', name: 'Agribank' },
];

export function buildGiftVietQrUrl(bank: BankInfo, message = 'Mung cuoi tram nam hanh phuc') {
  const addInfo = encodeURIComponent(message);
  const accountName = encodeURIComponent(bank.accountName);
  return `https://img.vietqr.io/image/${bank.bankId}-${bank.accountNo}-compact2.png?addInfo=${addInfo}&accountName=${accountName}`;
}

export function formatVnd(amount: number) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWeddingDate(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return { time: '', day: '', month: '', year: '', weekday: '', full: dateStr };
  // Always format deterministically in Vietnam time (UTC+7) so SSR (UTC) and client hydrate identically
  const vn = new Date(d.getTime() + 7 * 60 * 60 * 1000);
  const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const hh = String(vn.getUTCHours()).padStart(2, '0');
  const mm = String(vn.getUTCMinutes()).padStart(2, '0');
  const dd = String(vn.getUTCDate()).padStart(2, '0');
  const mo = String(vn.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = String(vn.getUTCFullYear());
  return {
    time: `${hh}:${mm}`,
    day: dd,
    month: mo,
    year: yyyy,
    weekday: weekdays[vn.getUTCDay()],
    full: `${hh}:${mm} — ${weekdays[vn.getUTCDay()]}, ${dd}/${mo}/${yyyy}`,
  };
}
