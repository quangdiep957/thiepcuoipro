'use client';

import { Heart } from 'lucide-react';

/**
 * Reusable ornamental SVG frames, corner flourishes, section dividers,
 * and decorative accents so every wedding template archetype has a truly
 * distinct visual identity and luxury stationery craftsmanship.
 */

export function ImperialCorners({ color }: { color: string }) {
  const cornerPath =
    'M2 38 V6 C2 3.8 3.8 2 6 2 H38 M10 38 V14 C10 11.8 11.8 10 14 10 H38 M2 22 H18 V2';
  return (
    <>
      {[
        'left-2.5 top-2.5',
        'right-2.5 top-2.5 -scale-x-100',
        'bottom-2.5 left-2.5 -scale-y-100',
        'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 42 42"
          fill="none"
          className={`pointer-events-none absolute h-8 w-8 opacity-80 ${pos}`}
          aria-hidden="true"
        >
          <path d={cornerPath} stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ))}
    </>
  );
}

export function BaroqueCorners({ color }: { color: string }) {
  return (
    <>
      {[
        'left-3 top-3',
        'right-3 top-3 -scale-x-100',
        'bottom-3 left-3 -scale-y-100',
        'bottom-3 right-3 -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 56 56"
          fill="none"
          className={`pointer-events-none absolute h-10 w-10 opacity-75 ${pos}`}
          aria-hidden="true"
        >
          <path
            d="M4 52 C4 28 12 12 52 4 M4 38 C10 26 24 12 38 4 M12 12 C16 18 22 20 26 16 C20 12 18 16 12 12 Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="2.2" fill={color} />
        </svg>
      ))}
    </>
  );
}

export function BotanicalCornerLeaves({
  color,
  secondary,
}: {
  color: string;
  secondary?: string;
}) {
  const leafColor = color;
  const accent = secondary || color;
  return (
    <>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -left-2 -top-2 h-24 w-24 opacity-45 sm:h-28 sm:w-28"
        aria-hidden="true"
      >
        <path
          d="M12 108 C22 62 46 32 106 14"
          stroke={leafColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <ellipse cx="38" cy="64" rx="14" ry="6" transform="rotate(-38 38 64)" fill={leafColor} opacity="0.4" />
        <ellipse cx="64" cy="40" rx="13" ry="5.5" transform="rotate(-24 64 40)" fill={leafColor} opacity="0.45" />
        <ellipse cx="26" cy="86" rx="12" ry="5" transform="rotate(-55 26 86)" fill={leafColor} opacity="0.35" />
        <ellipse cx="86" cy="24" rx="11" ry="4.5" transform="rotate(-14 86 24)" fill={accent} opacity="0.55" />
        <circle cx="52" cy="52" r="3" fill={accent} opacity="0.7" />
        <circle cx="76" cy="30" r="2.5" fill={accent} opacity="0.7" />
      </svg>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 -scale-x-100 opacity-45 sm:h-28 sm:w-28"
        aria-hidden="true"
      >
        <path
          d="M12 108 C22 62 46 32 106 14"
          stroke={leafColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <ellipse cx="38" cy="64" rx="14" ry="6" transform="rotate(-38 38 64)" fill={leafColor} opacity="0.4" />
        <ellipse cx="64" cy="40" rx="13" ry="5.5" transform="rotate(-24 64 40)" fill={leafColor} opacity="0.45" />
        <ellipse cx="26" cy="86" rx="12" ry="5" transform="rotate(-55 26 86)" fill={leafColor} opacity="0.35" />
        <ellipse cx="86" cy="24" rx="11" ry="4.5" transform="rotate(-14 86 24)" fill={accent} opacity="0.55" />
      </svg>
    </>
  );
}

export function ArtDecoCorners({ color }: { color: string }) {
  return (
    <>
      {[
        'left-3 top-3',
        'right-3 top-3 -scale-x-100',
        'bottom-3 left-3 -scale-y-100',
        'bottom-3 right-3 -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 48 48"
          fill="none"
          className={`pointer-events-none absolute h-9 w-9 opacity-80 ${pos}`}
          aria-hidden="true"
        >
          <path d="M2 44 V2 H44 M10 36 V10 H36 M2 2 L16 16" stroke={color} strokeWidth="1.5" />
          <polygon points="10,2 14,6 10,10 6,6" fill={color} />
        </svg>
      ))}
    </>
  );
}

export function MonogramCrest({
  groomName,
  brideName,
  accent,
  secondary,
}: {
  groomName: string;
  brideName: string;
  accent: string;
  secondary: string;
}) {
  const gInitial = (groomName.trim().split(/\s+/).pop() || 'T')[0].toUpperCase();
  const bInitial = (brideName.trim().split(/\s+/).pop() || 'H')[0].toUpperCase();
  return (
    <div
      className="relative mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full border-2 shadow-sm"
      style={{ borderColor: secondary, backgroundColor: `${accent}12` }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed"
        style={{ borderColor: accent }}
      >
        <span className="font-display-heritage text-xl font-bold tracking-wider" style={{ color: accent }}>
          {gInitial}
          <span className="mx-0.5 font-script-wedding text-lg" style={{ color: secondary }}>
            &amp;
          </span>
          {bInitial}
        </span>
      </div>
    </div>
  );
}

export function WaveSectionDivider({
  fill,
  flip = false,
}: {
  fill: string;
  flip?: boolean;
}) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}>
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="block h-9 w-full sm:h-12"
        aria-hidden="true"
      >
        <path
          d="M0,44 C260,88 460,-8 720,38 C940,74 1090,22 1200,44 L1200,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function OrnamentalFlourish({
  color,
  variant = 'line',
}: {
  color: string;
  variant?: 'line' | 'diamond' | 'song-hy' | 'floral';
}) {
  return (
    <div className="my-3 flex items-center justify-center gap-3">
      <span className="h-px w-12 opacity-45" style={{ backgroundColor: color }} />
      {variant === 'song-hy' ? (
        <span className="font-display-heritage text-lg font-bold" style={{ color }}>
          囍
        </span>
      ) : variant === 'diamond' ? (
        <span
          className="h-2.5 w-2.5 rotate-45 border"
          style={{ borderColor: color, backgroundColor: `${color}33` }}
        />
      ) : variant === 'floral' ? (
        <Heart className="h-4 w-4 fill-current opacity-80" style={{ color }} />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      )}
      <span className="h-px w-12 opacity-45" style={{ backgroundColor: color }} />
    </div>
  );
}

export function LoveDaysBadge({
  firstYear,
  accent,
  muted,
}: {
  firstYear?: string;
  accent: string;
  muted: string;
}) {
  const startYr = Number.parseInt(firstYear || '2022', 10);
  const safeYr = Number.isFinite(startYr) && startYr >= 1990 && startYr <= 2026 ? startYr : 2022;
  const approxDays = Math.max(365, (2026 - safeYr) * 365 + 148);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-4 py-1.5 text-xs shadow-xs backdrop-blur-xs"
      style={{ borderColor: `${accent}44` }}
    >
      <Heart className="h-3.5 w-3.5 fill-current animate-pulse" style={{ color: accent }} />
      <span style={{ color: muted }}>Đã đồng hành</span>
      <strong className="font-mono text-sm font-extrabold" style={{ color: accent }}>
        {approxDays.toLocaleString('en-US')} ngày
      </strong>
    </div>
  );
}
