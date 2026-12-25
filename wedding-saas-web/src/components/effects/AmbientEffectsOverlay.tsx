'use client';

import { useEffect, useState } from 'react';
import { CircleOff, Flower2, Heart, Leaf, Snowflake, Sparkles, Sun, X } from 'lucide-react';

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
    iconSrc: '/effects/hoa-dao.webp',
    desc: 'Hoa đào hồng 3D sắc nét',
  },
  {
    key: 'hoa-mai',
    label: 'Hoa Mai',
    emoji: '🌼',
    iconSrc: '/effects/hoa-mai.webp',
    desc: 'Hoa mai vàng 5 cánh 3D',
  },
  {
    key: 'tuyet-roi',
    label: 'Tuyết Rơi',
    emoji: '❄️',
    iconSrc: '/effects/tuyet-roi.webp',
    desc: 'Bông tuyết pha lê 3D',
  },
  {
    key: 'trai-tim',
    label: 'Trái Tim',
    emoji: '💗',
    iconSrc: '/effects/trai-tim.webp',
    desc: 'Trái tim lấp lánh 3D',
  },
  {
    key: 'kim-tuyen',
    label: 'Kim Tuyến',
    emoji: '✨',
    iconSrc: '/effects/kim-tuyen.webp',
    desc: 'Sao & ánh kim 3D rực rỡ',
  },
  {
    key: 'la-thu',
    label: 'Lá Thu',
    emoji: '🍁',
    iconSrc: '/effects/la-thu.webp',
    desc: 'Lá phong đỏ & lá vàng thu 3D',
  },
  {
    key: 'none',
    label: 'Tắt',
    emoji: '○',
    desc: 'Không hiện hiệu ứng',
  },
];

// Primary + secondary lightweight 64x64 3D WebP artwork per effect for 60fps & minimal payload
const EFFECT_ICON_MAP: Record<
  Exclude<AmbientEffectType, 'auto' | 'none'>,
  { primary: string; secondary: string; shadow: string }
> = {
  'hoa-dao': {
    primary: '/effects/hoa-dao.webp',
    secondary: '/effects/hoa-dao.webp',
    shadow: 'drop-shadow(0 3px 5px rgba(244, 114, 182, 0.35))',
  },
  'hoa-mai': {
    primary: '/effects/hoa-mai.webp',
    secondary: '/effects/hoa-mai.webp',
    shadow: 'drop-shadow(0 3px 5px rgba(245, 158, 11, 0.35))',
  },
  'tuyet-roi': {
    primary: '/effects/tuyet-roi.webp',
    secondary: '/effects/tuyet-roi-frost.webp',
    shadow: 'drop-shadow(0 2px 6px rgba(56, 189, 248, 0.45))',
  },
  'trai-tim': {
    primary: '/effects/trai-tim.webp',
    secondary: '/effects/trai-tim-2.webp',
    shadow: 'drop-shadow(0 3px 5px rgba(225, 29, 72, 0.3))',
  },
  'kim-tuyen': {
    primary: '/effects/kim-tuyen.webp',
    secondary: '/effects/kim-tuyen-2.webp',
    shadow: 'drop-shadow(0 2px 6px rgba(245, 158, 11, 0.45))',
  },
  'la-thu': {
    primary: '/effects/la-thu.webp',
    secondary: '/effects/la-thu-2.webp',
    shadow: 'drop-shadow(0 3px 5px rgba(234, 88, 12, 0.3))',
  },
};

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
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="select-none object-contain"
          />
        </span>
      ))}
    </div>
  );
}

const STORAGE_KEY = 'thiepcuoipro_site_effect';

function EffectFallbackIcon({ effectKey }: { effectKey: Exclude<AmbientEffectType, 'auto'> }) {
  switch (effectKey) {
    case 'hoa-dao':
      return <Flower2 className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />;
    case 'hoa-mai':
      return <Sun className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />;
    case 'tuyet-roi':
      return <Snowflake className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />;
    case 'trai-tim':
      return <Heart className="h-4 w-4 shrink-0 text-[#8B1E24]" aria-hidden="true" />;
    case 'kim-tuyen':
      return <Sparkles className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />;
    case 'la-thu':
      return <Leaf className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />;
    default:
      return <CircleOff className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />;
  }
}

export function SiteAmbientControl({
  defaultEffect = 'hoa-dao',
}: {
  defaultEffect?: Exclude<AmbientEffectType, 'auto'>;
}) {
  const [effect, setEffect] = useState<Exclude<AmbientEffectType, 'auto'>>(defaultEffect);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Exclude<AmbientEffectType, 'auto'> | null;
      if (saved && AMBIENT_EFFECT_OPTIONS.some((o) => o.key === saved)) {
        setEffect(saved);
      }
    } catch {
      // ignore storage access issues
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    // Defer falling particles until after initial LCP/hydration settles for 95+ Performance
    const timer = window.setTimeout(() => setReady(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const choose = (next: Exclude<AmbientEffectType, 'auto'>) => {
    setEffect(next);
    setReady(true);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const current = AMBIENT_EFFECT_OPTIONS.find((o) => o.key === effect) || AMBIENT_EFFECT_OPTIONS[0];

  return (
    <>
      {ready && <AmbientEffectsOverlay effect={effect} />}

      {/* Positioned bottom-left so it never overlaps bottom-right Zalo/Hotline dock */}
      <div className="fixed bottom-4 left-4 z-40">
        {open && (
          <div
            role="dialog"
            aria-label="Chọn hiệu ứng trang web"
            className="mb-2.5 w-64 overflow-hidden rounded-2xl border border-[#E5DDD4] bg-white/95 p-2.5 shadow-[0_16px_40px_-12px_rgba(20,17,16,0.22)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-[#EFE8E0] px-2 py-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#141110]">
                <Sparkles className="h-3.5 w-3.5 text-[#8B1E24]" aria-hidden="true" />
                Hiệu Ứng Trang Web
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#F4EFE9] hover:text-[#141110]"
                aria-label="Đóng bảng hiệu ứng"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {AMBIENT_EFFECT_OPTIONS.map((opt) => {
                const active = opt.key === effect;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => choose(opt.key)}
                    aria-pressed={active}
                    className={`flex min-h-[38px] items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition-colors duration-200 ${
                      active
                        ? 'bg-[#8B1E24] text-white shadow-xs'
                        : 'text-[#44403C] hover:bg-[#F4EFE9] hover:text-[#141110]'
                    }`}
                  >
                    {opt.iconSrc ? (
                      <img
                        src={opt.iconSrc}
                        alt=""
                        width={16}
                        height={16}
                        loading="lazy"
                        decoding="async"
                        className="h-4 w-4 shrink-0 object-contain"
                      />
                    ) : (
                      <EffectFallbackIcon effectKey={opt.key} />
                    )}
                    <span className="min-w-0 truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          title="Chọn hiệu ứng trang web"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E5DDD4] bg-white/95 px-3.5 text-xs font-semibold text-[#141110] shadow-[0_10px_28px_-10px_rgba(20,17,16,0.2)] backdrop-blur-md transition-colors duration-200 hover:border-[#D4C8BC] hover:bg-white"
        >
          {current.iconSrc ? (
            <img
              src={current.iconSrc}
              alt=""
              width={16}
              height={16}
              loading="lazy"
              decoding="async"
              className="h-4 w-4 shrink-0 object-contain"
            />
          ) : (
            <EffectFallbackIcon effectKey={current.key} />
          )}
          <span className="hidden sm:inline">Hiệu ứng: {current.label}</span>
          <span className="sm:hidden">{current.label}</span>
        </button>
      </div>
    </>
  );
}
