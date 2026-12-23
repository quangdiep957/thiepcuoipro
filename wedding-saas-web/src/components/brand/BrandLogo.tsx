import React from 'react';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/api';

interface LogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Luxury Royal Crimson Wax Seal & Intertwined 24K Gold Wedding Rings Emblem
 * Crafted specifically for Thiệp Hỷ (thiephy.vn)
 */
export function BrandLogoMark({ size = 42, className = '' }: LogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 80"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="th-wax-outer" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#C82834" />
          <stop offset="52%" stopColor="#8F1620" />
          <stop offset="100%" stopColor="#4F0910" />
        </radialGradient>
        <radialGradient id="th-wax-inner" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#A91D27" />
          <stop offset="70%" stopColor="#6D0F16" />
          <stop offset="100%" stopColor="#43070C" />
        </radialGradient>
        <linearGradient id="th-gold-24k" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="28%" stopColor="#F4D37D" />
          <stop offset="60%" stopColor="#D4A03E" />
          <stop offset="100%" stopColor="#9A6B1C" />
        </linearGradient>
        <linearGradient id="th-gold-light" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFBE6" />
          <stop offset="50%" stopColor="#F7DC91" />
          <stop offset="100%" stopColor="#C8922F" />
        </linearGradient>
        <linearGradient id="th-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#FFF3C4" />
          <stop offset="100%" stopColor="#E6B954" />
        </linearGradient>
      </defs>

      {/* Sculpted Royal Wax Seal Scalloped Outer Rim */}
      <path
        d="M40 3.5 C46.5 3.5, 51 6.8, 56.5 8.5 C62 10.2, 67.5 13.5, 70.5 19 C73.5 24.5, 75.5 30, 76.2 36.5 C76.9 43, 75.2 49.5, 72.5 55.5 C69.8 61.5, 65.5 67, 59.5 70.5 C53.5 74, 47 76.5, 40 76.5 C33 76.5, 26.5 74.2, 20.8 70.8 C15 67.4, 10.2 62, 7.2 55.8 C4.2 49.6, 3.2 43, 3.8 36.2 C4.4 29.4, 6.8 23.2, 10.5 17.8 C14.2 12.4, 19.5 9.2, 25.5 7.2 C31.5 5.2, 34 3.5, 40 3.5 Z"
        fill="url(#th-wax-outer)"
        stroke="url(#th-gold-24k)"
        strokeWidth="2.2"
      />

      {/* Recessed Inner Seal Ring */}
      <circle
        cx="40"
        cy="40"
        r="29.5"
        fill="url(#th-wax-inner)"
        stroke="url(#th-gold-24k)"
        strokeWidth="1.4"
      />
      <circle
        cx="40"
        cy="40"
        r="26.2"
        fill="none"
        stroke="url(#th-gold-24k)"
        strokeWidth="0.65"
        strokeDasharray="2.2 2.4"
        opacity="0.85"
      />

      {/* Subtle Glossy Specular Highlight on Top Wax Rim */}
      <path
        d="M21 24 C27 16, 48 14, 58 22"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.22"
      />

      {/* Tiny Royal Crown / Diamond Sparkle Accent at Top */}
      <polygon
        points="40,17.5 44.5,23 40,28.5 35.5,23"
        fill="url(#th-diamond)"
        stroke="#8F1620"
        strokeWidth="0.7"
      />
      {/* 4-point gleam */}
      <path
        d="M40 12.5 L40.9 15.6 L44 16.5 L40.9 17.4 L40 20.5 L39.1 17.4 L36 16.5 L39.1 15.6 Z"
        fill="#FFFBE6"
        opacity="0.92"
      />

      {/* Left 24K Gold Wedding Ring */}
      <circle
        cx="33.2"
        cy="43.5"
        r="13.2"
        fill="none"
        stroke="url(#th-gold-24k)"
        strokeWidth="3.8"
      />
      <circle
        cx="33.2"
        cy="43.5"
        r="13.2"
        fill="none"
        stroke="url(#th-gold-light)"
        strokeWidth="1.1"
        opacity="0.85"
      />

      {/* Right 24K Gold Wedding Ring */}
      <circle
        cx="46.8"
        cy="43.5"
        r="13.2"
        fill="none"
        stroke="url(#th-gold-24k)"
        strokeWidth="3.8"
      />
      <circle
        cx="46.8"
        cy="43.5"
        r="13.2"
        fill="none"
        stroke="url(#th-gold-light)"
        strokeWidth="1.1"
        opacity="0.85"
      />

      {/* True Interlocking Over-Arc (Left ring passes over Right ring at top intersection) */}
      <path
        d="M37.8 31.2 A13.2 13.2 0 0 1 44.2 36.2"
        fill="none"
        stroke="#6D0F16"
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <path
        d="M37.5 31 A13.2 13.2 0 0 1 44.4 36.4"
        fill="none"
        stroke="url(#th-gold-24k)"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M37.5 31 A13.2 13.2 0 0 1 44.4 36.4"
        fill="none"
        stroke="#FFFBE6"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Tiny Heart Gem at Bottom Center of Rings */}
      <path
        d="M40 58.8 C40 58.8, 36.4 56.4, 36.4 54.2 C36.4 53, 37.3 52.2, 38.4 52.2 C39.1 52.2, 39.7 52.6, 40 53.2 C40.3 52.6, 40.9 52.2, 41.6 52.2 C42.7 52.2, 43.6 53, 43.6 54.2 C43.6 56.4, 40 58.8, 40 58.8 Z"
        fill="url(#th-gold-light)"
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showDomain?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  showDomain = true,
  compact = false,
}: BrandLogoProps) {
  const iconSize = compact ? 38 : size === 'sm' ? 36 : size === 'lg' ? 50 : 42;
  const titleSize = compact
    ? 'text-lg sm:text-xl'
    : size === 'sm'
    ? 'text-lg'
    : size === 'lg'
    ? 'text-2xl'
    : 'text-[22px]';

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap group">
      <BrandLogoMark
        size={iconSize}
        className="shrink-0 drop-shadow-[0_3px_8px_rgba(125,18,26,0.32)] transition duration-300 group-hover:scale-105"
      />
      <span className="leading-none">
        <span className="flex items-center gap-1.5">
          <span
            className={`font-serif-luxury ${titleSize} font-bold tracking-tight ${
              variant === 'dark' ? 'text-[#FFF7E6]' : 'text-stone-950'
            }`}
          >
            {BRAND_NAME}
          </span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
              variant === 'dark'
                ? 'border border-amber-300/40 bg-amber-400/15 text-amber-200'
                : 'border border-amber-500/35 bg-amber-50 text-[#8B1E24]'
            }`}
          >
            VIP
          </span>
        </span>
        {showDomain && (
          <span
            className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] ${
              variant === 'dark' ? 'text-amber-200/85' : 'text-stone-600'
            }`}
          >
            {compact ? 'Thiệp Cưới Online' : `Thiệp Cưới Online • ${BRAND_DOMAIN}`}
          </span>
        )}
      </span>
    </span>
  );
}
