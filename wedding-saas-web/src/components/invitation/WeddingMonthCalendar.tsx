'use client';

import { Heart } from 'lucide-react';

interface Props {
  dateTime: string;
  accentColor?: string;
  surfaceClass?: string;
  textClass?: string;
  lang?: 'vi' | 'en';
}

export function WeddingMonthCalendar({
  dateTime,
  accentColor = '#8B1E24',
  surfaceClass = 'bg-white border-stone-200/80',
  textClass = 'text-stone-800',
  lang = 'vi',
}: Props) {
  const rawDate = new Date(dateTime);
  if (Number.isNaN(rawDate.getTime())) return null;

  // Deterministic Vietnam time (UTC+7) so SSR (UTC) & browser render identical calendar dates
  const vnDate = new Date(rawDate.getTime() + 7 * 60 * 60 * 1000);
  const year = vnDate.getUTCFullYear();
  const month = vnDate.getUTCMonth(); // 0-11
  const weddingDay = vnDate.getUTCDate();

  const firstDay = new Date(Date.UTC(year, month, 1));
  // Monday = 0 ... Sunday = 6
  const startOffset = (firstDay.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const cells: Array<number | null> = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const dayHeaders =
    lang === 'en'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  const monthNamesEn = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const heading =
    lang === 'en'
      ? `${monthNamesEn[month]} ${year}`
      : `Tháng ${String(month + 1).padStart(2, '0')} / ${year}`;

  return (
    <div className={`mx-auto max-w-sm rounded-3xl border p-5 shadow-xs ${surfaceClass} ${textClass}`}>
      <div className="flex items-center justify-between border-b border-current/10 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] opacity-65">
          Save The Date
        </span>
        <span className="font-serif-luxury text-lg font-bold" style={{ color: accentColor }}>
          {heading}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center">
        {dayHeaders.map((h) => (
          <div key={h} className="py-1 text-[11px] font-bold uppercase opacity-55">
            {h}
          </div>
        ))}

        {cells.map((day, idx) => {
          const isWeddingDay = day === weddingDay;
          return (
            <div
              key={idx}
              className="relative flex h-9 items-center justify-center text-xs font-medium"
            >
              {day !== null &&
                (isWeddingDay ? (
                  <span
                    className="relative flex h-9 w-9 items-center justify-center rounded-full font-bold text-white shadow-md"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Heart className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-rose-400 text-white" />
                    {day}
                  </span>
                ) : (
                  <span className="opacity-80">{day}</span>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
