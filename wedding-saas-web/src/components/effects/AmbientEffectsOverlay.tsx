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
  iconSrc?: string;
  desc: string;
}> = [
  {
    key: 'hoa-dao',
    label: 'Hoa Đào',
    emoji: '🌸',
    iconSrc: '/effects/hoa-dao.png',
    desc: 'Hoa đào hồng 3D sắc nét',
  },
  {
    key: 'hoa-mai',
    label: 'Hoa Mai',
    emoji: '🌼',
    iconSrc: '/effects/hoa-mai.png',
    desc: 'Hoa mai vàng 5 cánh 3D',
  },
  {
    key: 'tuyet-roi',
    label: 'Tuyết Rơi',
    emoji: '❄️',
    iconSrc: '/effects/tuyet-roi.png',
    desc: 'Bông tuyết pha lê 3D',
  },
  {
    key: 'trai-tim',
    label: 'Trái Tim',
    emoji: '💗',
    iconSrc: '/effects/trai-tim.png',
    desc: 'Trái tim lấp lánh 3D',
  },
  {
    key: 'kim-tuyen',
    label: 'Kim Tuyến',
    emoji: '✨',
    iconSrc: '/effects/kim-tuyen.png',
    desc: 'Sao & ánh kim 3D rực rỡ',
  },
  {
    key: 'la-thu',
    label: 'Lá Thu',
    emoji: '🍁',
    iconSrc: '/effects/la-thu.png',
    desc: 'Lá phong đỏ & lá vàng thu 3D',
  },
  {
    key: 'none',
    label: 'Tắt',
    emoji: '○',
    desc: 'Không hiện hiệu ứng',
  },
];

// Primary + secondary real 3D PNG artwork per effect for natural visual richness
const EFFECT_ICON_MAP: Record<
  Exclude<AmbientEffectType, 'auto' | 'none'>,
  { primary: string; secondary: string; shadow: string }
> = {
  'hoa-dao': {
    primary: '/effects/hoa-dao.png',
    secondary: '/effects/hoa-dao.png',
    shadow: 'drop-shadow(0 3px 5px rgba(244, 114, 182, 0.35))',
  },
  'hoa-mai': {
    primary: '/effects/hoa-mai.png',
    secondary: '/effects/hoa-mai.png',
    shadow: 'drop-shadow(0 3px 5px rgba(245, 158, 11, 0.35))',
  },
  'tuyet-roi': {
    primary: '/effects/tuyet-roi.png',
    secondary: '/effects/tuyet-roi-frost.png',
    shadow: 'drop-shadow(0 2px 6px rgba(56, 189, 248, 0.45))',
  },
  'trai-tim': {
    primary: '/effects/trai-tim.png',
    secondary: '/effects/trai-tim-2.png',
    shadow: 'drop-shadow(0 3px 5px rgba(225, 29, 72, 0.3))',
  },
  'kim-tuyen': {
    primary: '/effects/kim-tuyen.png',
    secondary: '/effects/kim-tuyen-2.png',
    shadow: 'drop-shadow(0 2px 6px rgba(245, 158, 11, 0.45))',
  },
  'la-thu': {
    primary: '/effects/la-thu.png',
    secondary: '/effects/la-thu-2.png',
    shadow: 'drop-shadow(0 3px 5px rgba(234, 88, 12, 0.3))',
  },
};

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
  useSecondary?: boolean;
  farLayer?: boolean;
}

// 18 layered particles (foreground crisp + background soft depth-of-field)
const PARTICLES: ParticleSeed[] = [
  { left: '3%', delay: '0s', duration: '11.5s', size: 26, sway: 'a', opacity: 0.92 },
  { left: '9%', delay: '3.6s', duration: '15.2s', size: 17, sway: 'b', opacity: 0.65, useSecondary: true, farLayer: true },
  { left: '15%', delay: '1.1s', duration: '12.4s', size: 22, sway: 'a', opacity: 0.85 },
  { left: '22%', delay: '5.4s', duration: '16.0s', size: 16, sway: 'b', opacity: 0.6, useSecondary: true, farLayer: true },
  { left: '28%', delay: '2.2s', duration: '11.8s', size: 28, sway: 'a', opacity: 0.95 },
  { left: '34%', delay: '6.8s', duration: '14.4s', size: 20, sway: 'b', opacity: 0.78, useSecondary: true },
  { left: '41%', delay: '0.6s', duration: '12.9s', size: 24, sway: 'a', opacity: 0.88 },
  { left: '48%', delay: '4.1s', duration: '15.8s', size: 17, sway: 'b', opacity: 0.62, useSecondary: true, farLayer: true },
  { left: '54%', delay: '1.8s', duration: '11.2s', size: 27, sway: 'a', opacity: 0.92 },
  { left: '61%', delay: '5.9s', duration: '13.7s', size: 21, sway: 'b', opacity: 0.8, useSecondary: true },
  { left: '67%', delay: '2.9s', duration: '14.9s', size: 16, sway: 'a', opacity: 0.6, farLayer: true },
  { left: '73%', delay: '0.3s', duration: '12.1s', size: 25, sway: 'b', opacity: 0.9, useSecondary: true },
  { left: '79%', delay: '4.7s', duration: '15.5s', size: 18, sway: 'a', opacity: 0.68, farLayer: true },
  { left: '85%', delay: '1.5s', duration: '12.6s', size: 24, sway: 'b', opacity: 0.86, useSecondary: true },
  { left: '91%', delay: '6.1s', duration: '13.4s', size: 22, sway: 'a', opacity: 0.82 },
  { left: '96%', delay: '3.1s', duration: '16.2s', size: 16, sway: 'b', opacity: 0.58, useSecondary: true, farLayer: true },
];

export function AmbientEffectsOverlay({
  effect,
  contained = false,
}: {
  effect: Exclude<AmbientEffectType, 'auto'>;
  contained?: boolean;
}) {
  if (effect === 'none') return null;

  const asset = EFFECT_ICON_MAP[effect];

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
          className={p.sway === 'a' ? 'ambient-fall-a absolute -top-10' : 'ambient-fall-b absolute -top-10'}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
        >
          <img
            src={p.useSecondary ? asset.secondary : asset.primary}
            alt=""
            width={p.size}
            height={p.size}
            decoding="async"
            draggable={false}
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              filter: p.farLayer ? `${asset.shadow} blur(0.6px)` : asset.shadow,
            }}
            className="select-none object-contain"
          />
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

      {/* Positioned bottom-left so it never overlaps bottom-right Zalo/Hotline CTA buttons */}
      <div className="fixed bottom-4 left-4 z-40">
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
                    {opt.iconSrc ? (
                      <img src={opt.iconSrc} alt="" className="h-4 w-4 shrink-0 object-contain" />
                    ) : (
                      <span className="inline-flex h-4 w-4 items-center justify-center text-xs">
                        {opt.emoji}
                      </span>
                    )}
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
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-stone-800 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white"
        >
          {current.iconSrc ? (
            <img src={current.iconSrc} alt="" className="h-4 w-4 object-contain" />
          ) : (
            <span>{current.emoji}</span>
          )}
          <span>Hiệu ứng: {current.label}</span>
        </button>
      </div>
    </>
  );
}
