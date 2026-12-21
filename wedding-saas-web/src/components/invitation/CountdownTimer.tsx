'use client';

import { useEffect, useState } from 'react';

interface Props {
  targetDate: string;
  accentColor?: string;
  variant?: 'light' | 'dark' | 'paper';
}

export function CountdownTimer({ targetDate, accentColor = '#8B1E24', variant = 'light' }: Props) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    if (Number.isNaN(target)) return;

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        done: false,
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.done) {
    return (
      <div className="rounded-2xl border border-current/15 px-5 py-4 text-center text-sm font-medium">
        Ngày trọng đại đã đến — Chúc trăm năm hạnh phúc!
      </div>
    );
  }

  const boxClass =
    variant === 'dark'
      ? 'bg-white/10 border-white/15 text-white'
      : variant === 'paper'
      ? 'bg-[#fffaf2] border-[#d6b88d]/60 text-[#5c1a1b]'
      : 'bg-white border-stone-200/80 text-stone-900 shadow-sm';

  const items = [
    { value: timeLeft.days, label: 'Ngày' },
    { value: timeLeft.hours, label: 'Giờ' },
    { value: timeLeft.minutes, label: 'Phút' },
    { value: timeLeft.seconds, label: 'Giây' },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col items-center justify-center rounded-2xl border py-3.5 px-2 ${boxClass}`}
        >
          <span
            className="font-serif-luxury text-2xl sm:text-3xl font-bold tabular-nums"
            style={variant === 'dark' ? undefined : { color: accentColor }}
          >
            {String(item.value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[11px] uppercase tracking-widest opacity-70">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
