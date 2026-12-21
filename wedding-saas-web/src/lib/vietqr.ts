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
  const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = String(d.getFullYear());
  return {
    time: `${hh}:${mm}`,
    day: dd,
    month: mo,
    year: yyyy,
    weekday: weekdays[d.getDay()],
    full: `${hh}:${mm} — ${weekdays[d.getDay()]}, ${dd}/${mo}/${yyyy}`,
  };
}
