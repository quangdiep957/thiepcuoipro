'use client';

import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { TEMPLATE_BY_CODE } from '@/lib/templateCatalog100';

export type AmbientEffectType =
  | 'auto'
  | 'hoa-dao'
  | 'hoa-mai'
  | 'tuyet-roi'
  | 'trai-tim'
  | 'kim-tuyen'
  | 'la-thu'
  | 'none';

export const AMBIENT_EFFECT_OPTIONS: Array<{
  key: Exclude<AmbientEffectType, 'auto'>;
  label: string;
  emoji: string;
  desc: string;
}> = [
  { key: 'hoa-dao', label: 'Hoa Đào', emoji: '🌸', desc: 'Cánh hoa đào hồng phấn' },
  { key: 'hoa-mai', label: 'Hoa Mai', emoji: '🌼', desc: 'Hoa mai vàng rực rỡ' },
  { key: 'tuyet-roi', label: 'Tuyết Rơi', emoji: '❄️', desc: 'Bông tuyết mùa đông' },
  { key: 'trai-tim', label: 'Trái Tim', emoji: '💗', desc: 'Trái tim bay lãng mạn' },
  { key: 'kim-tuyen', label: 'Kim Tuyến', emoji: '✨', desc: 'Ánh kim & pháo giấy' },
  { key: 'la-thu', label: 'Lá Thu', emoji: '🍂', desc: 'Lá phong thu lãng mạn' },
  { key: 'none', label: 'Tắt', emoji: '○', desc: 'Không hiện hiệu ứng' },
];

export function resolveDefaultEffectForTemplate(
  templateCode?: string
): Exclude<AmbientEffectType, 'auto'> {
  if (templateCode) {
    const presetEffect = TEMPLATE_BY_CODE[templateCode]?.theme?.effect;
    if (presetEffect) return presetEffect;
  }
  switch (templateCode) {
    case 'jade-song-hy':
    case 'golden-marble-luxury':
      return 'hoa-mai';
    case 'korean-minimalist':
    case 'boarding-pass':
    case 'love-passport':
    case 'ocean-blue-elegance':
    case 'bilingual-vi-en':
      return 'tuyet-roi';
    case 'concert-festival':
    case 'spotify-playlist':
    case 'vintage-cinema':
      return 'kim-tuyen';
    case 'greenery-watercolor':
    case 'vietnam-newspaper':
    case 'mocha-brown-editorial':
      return 'la-thu';
    case 'social-feed':
    case 'it-git-merge':
    case 'happy-prescription':
    case 'lifetime-task':
    case 'blush-pink-romance':
      return 'trai-tim';
    case 'wax-seal-red':
    case 'crimson-envelope-luxury':
    case 'song-hy-curtain':
    case 'traditional-heritage':
    case 'nhat-binh-royal':
    default:
      return 'hoa-dao';
  }
}

interface ParticleSeed {
  left: string;
  delay: string;
  duration: string;
  size: number;
  sway: 'a' | 'b';
  opacity: number;
  altColor?: boolean;
}

const PARTICLES: ParticleSeed[] = [
  { left: '4%', delay: '0s', duration: '11s', size: 18, sway: 'a', opacity: 0.75 },
  { left: '11%', delay: '3.4s', duration: '14s', size: 13, sway: 'b', opacity: 0.55, altColor: true },
  { left: '19%', delay: '1.2s', duration: '12.5s', size: 16, sway: 'a', opacity: 0.7 },
  { left: '27%', delay: '5.1s', duration: '15s', size: 12, sway: 'b', opacity: 0.5, altColor: true },
  { left: '34%', delay: '2.3s', duration: '11.8s', size: 20, sway: 'a', opacity: 0.8 },
  { left: '42%', delay: '6.4s', duration: '13.5s', size: 14, sway: 'b', opacity: 0.6, altColor: true },
  { left: '51%', delay: '0.7s', duration: '12s', size: 17, sway: 'a', opacity: 0.72 },
  { left: '59%', delay: '4.2s', duration: '15.5s', size: 12, sway: 'b', opacity: 0.52, altColor: true },
  { left: '67%', delay: '1.9s', duration: '13s', size: 19, sway: 'a', opacity: 0.78 },
  { left: '75%', delay: '5.8s', duration: '11.5s', size: 13, sway: 'b', opacity: 0.58, altColor: true },
  { left: '83%', delay: '2.8s', duration: '14.2s', size: 16, sway: 'a', opacity: 0.7 },
  { left: '91%', delay: '0.4s', duration: '12.8s', size: 15, sway: 'b', opacity: 0.65, altColor: true },
  { left: '96%', delay: '4.9s', duration: '16s', size: 11, sway: 'a', opacity: 0.5 },
];

function ParticleGraphic({
  effect,
  size,
  altColor,
}: {
  effect: Exclude<AmbientEffectType, 'auto' | 'none'>;
  size: number;
  altColor?: boolean;
}) {
  switch (effect) {
    case 'hoa-dao':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <g fill={altColor ? '#F9A8D4' : '#F472B6'}>
            <ellipse cx="16" cy="8" rx="4.2" ry="6.2" />
            <ellipse cx="23.5" cy="13.5" rx="4.2" ry="6.2" transform="rotate(72 23.5 13.5)" />
            <ellipse cx="20.6" cy="22.4" rx="4.2" ry="6.2" transform="rotate(144 20.6 22.4)" />
            <ellipse cx="11.4" cy="22.4" rx="4.2" ry="6.2" transform="rotate(-144 11.4 22.4)" />
            <ellipse cx="8.5" cy="13.5" rx="4.2" ry="6.2" transform="rotate(-72 8.5 13.5)" />
          </g>
          <circle cx="16" cy="16" r="2.8" fill="#FDE047" />
        </svg>
      );

    case 'hoa-mai':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <g fill={altColor ? '#FDE047' : '#FACC15'}>
            <ellipse cx="16" cy="8" rx="4.3" ry="6.2" />
            <ellipse cx="23.5" cy="13.5" rx="4.3" ry="6.2" transform="rotate(72 23.5 13.5)" />
            <ellipse cx="20.6" cy="22.4" rx="4.3" ry="6.2" transform="rotate(144 20.6 22.4)" />
            <ellipse cx="11.4" cy="22.4" rx="4.3" ry="6.2" transform="rotate(-144 11.4 22.4)" />
            <ellipse cx="8.5" cy="13.5" rx="4.3" ry="6.2" transform="rotate(-72 8.5 13.5)" />
          </g>
          <circle cx="16" cy="16" r="2.8" fill="#D97706" />
        </svg>
      );

    case 'tuyet-roi':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <g
            stroke={altColor ? '#E0F2FE' : '#FFFFFF'}
            strokeWidth="2.1"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 3px rgba(148,163,184,0.65))' }}
          >
            <line x1="16" y1="3" x2="16" y2="29" />
            <line x1="3" y1="16" x2="29" y2="16" />
            <line x1="6.8" y1="6.8" x2="25.2" y2="25.2" />
            <line x1="25.2" y1="6.8" x2="6.8" y2="25.2" />
          </g>
          <circle cx="16" cy="16" r="2.2" fill="#BAE6FD" />
        </svg>
      );

    case 'trai-tim':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 27.5C16 27.5 4.5 20.3 4.5 11.8C4.5 8 7.5 5 11.2 5C13.5 5 15.3 6.2 16 7.9C16.7 6.2 18.5 5 20.8 5C24.5 5 27.5 8 27.5 11.8C27.5 20.3 16 27.5 16 27.5Z"
            fill={altColor ? '#FB7185' : '#E11D48'}
          />
        </svg>
      );

    case 'kim-tuyen':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
            fill={altColor ? '#FDE68A' : '#F59E0B'}
          />
        </svg>
      );

    case 'la-thu':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3C13 9 7 11 5 16C9 17 11 19 10 24C13 22 15 23 16 29C17 23 19 22 22 24C21 19 23 17 27 16C25 11 19 9 16 3Z"
            fill={altColor ? '#F59E0B' : '#EA580C'}
          />
        </svg>
      );
  }
}

export function AmbientEffectsOverlay({
  effect,
  contained = false,
}: {
  effect: Exclude<AmbientEffectType, 'auto'>;
  contained?: boolean;
}) {
  if (effect === 'none') return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        contained ? 'absolute inset-0' : 'fixed inset-0'
      } z-20 overflow-hidden`}
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={`${effect}-${idx}`}
          className={p.sway === 'a' ? 'ambient-fall-a absolute -top-8' : 'ambient-fall-b absolute -top-8'}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
        >
          <ParticleGraphic effect={effect} size={p.size} altColor={p.altColor} />
        </span>
      ))}
    </div>
  );
}

const STORAGE_KEY = 'thiepcuoipro_site_effect';

export function SiteAmbientControl({
  defaultEffect = 'hoa-dao',
}: {
  defaultEffect?: Exclude<AmbientEffectType, 'auto'>;
}) {
  const [effect, setEffect] = useState<Exclude<AmbientEffectType, 'auto'>>(defaultEffect);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Exclude<AmbientEffectType, 'auto'> | null;
      if (saved && AMBIENT_EFFECT_OPTIONS.some((o) => o.key === saved)) {
        setEffect(saved);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const choose = (next: Exclude<AmbientEffectType, 'auto'>) => {
    setEffect(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const current = AMBIENT_EFFECT_OPTIONS.find((o) => o.key === effect) || AMBIENT_EFFECT_OPTIONS[0];

  return (
    <>
      <AmbientEffectsOverlay effect={effect} />

      <div className="fixed bottom-5 right-4 z-40">
        {open && (
          <div className="mb-2 w-60 overflow-hidden rounded-2xl border border-stone-200 bg-white/95 p-2 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-stone-100 px-2.5 py-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                <Sparkles className="h-3.5 w-3.5 text-[#8B1E24]" />
                Hiệu Ứng Trang Web
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                aria-label="Đóng bảng hiệu ứng"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              {AMBIENT_EFFECT_OPTIONS.map((opt) => {
                const active = opt.key === effect;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => choose(opt.key)}
                    className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${
                      active
                        ? 'bg-[#8B1E24] text-white shadow-xs'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span>{opt.emoji}</span>
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3.5 py-2 text-xs font-semibold text-stone-800 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white"
        >
          <span>{current.emoji}</span>
          <span>Hiệu ứng: {current.label}</span>
        </button>
      </div>
    </>
  );
}
