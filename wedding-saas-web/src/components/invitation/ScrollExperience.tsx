'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import {
  AMBIENT_EFFECT_OPTIONS,
  AmbientEffectsOverlay,
  AmbientEffectType,
} from '../effects/AmbientEffectsOverlay';
import { isLimitedTemplateCode } from '@/lib/limitedConfig';
import { TEMPLATE_BY_CODE } from '@/lib/templateCatalog100';

function resolveDefaultEffectForTemplate(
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

interface Props {
  accentColor?: string;
  templateCode?: string;
  effectType?: AmbientEffectType;
  previewMode?: boolean;
  children: React.ReactNode;
}

export function ScrollExperience({
  accentColor = '#8B1E24',
  templateCode,
  effectType = 'auto',
  previewMode = false,
  children,
}: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [effectMenuOpen, setEffectMenuOpen] = useState(false);
  const [ambientReady, setAmbientReady] = useState(previewMode);

  useEffect(() => {
    if (previewMode) return;
    const t = window.setTimeout(() => setAmbientReady(true), 2200);
    return () => window.clearTimeout(t);
  }, [previewMode]);

  const initialResolved =
    effectType && effectType !== 'auto'
      ? effectType
      : resolveDefaultEffectForTemplate(templateCode);
  const [activeEffect, setActiveEffect] =
    useState<Exclude<AmbientEffectType, 'auto'>>(initialResolved);

  useEffect(() => {
    const resolved =
      effectType && effectType !== 'auto'
        ? effectType
        : resolveDefaultEffectForTemplate(templateCode);
    setActiveEffect(resolved);
  }, [effectType, templateCode]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Track scroll position for back-to-top button + subtle hero cover parallax
  useEffect(() => {
    if (previewMode) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setShowBackToTop(y > 420);

      if (!reducedMotion && stageRef.current && y < window.innerHeight * 1.2) {
        const heroBg = stageRef.current.querySelector<HTMLImageElement>(
          'section:first-of-type > img.absolute'
        );
        if (heroBg) {
          heroBg.style.transform = `translate3d(0, ${Math.round(y * 0.25)}px, 0) scale(${(
            1 +
            Math.min(y / 3000, 0.08)
          ).toFixed(3)})`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [previewMode]);

  // Orchestrate luxury smooth scroll-reveal animations across all 17 templates
  useEffect(() => {
    const root = stageRef.current;
    if (!root || previewMode) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const sections = Array.from(root.querySelectorAll('section'));
    const heroSection = sections[0] || null;

    const candidates = Array.from(
      root.querySelectorAll<HTMLElement>(
        'section, article, footer, .rounded-3xl, .rounded-2xl'
      )
    ).filter((el) => {
      if (el === heroSection) return false;
      if (el.closest('.fixed')) return false;
      if (el.querySelector('.fixed')) return false;
      if (
        (el.classList.contains('rounded-2xl') || el.classList.contains('rounded-3xl')) &&
        el.parentElement?.closest('.rounded-3xl, .rounded-2xl')
      ) {
        return false;
      }
      const rect = el.getBoundingClientRect();
      if (rect.height > window.innerHeight * 1.8 && el.tagName !== 'SECTION') {
        return false;
      }
      return true;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add('scroll-reveal-visible');
            observer.unobserve(target);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    candidates.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      el.classList.add('scroll-reveal-item');
      el.style.transitionDelay = `${(idx % 3) * 70}ms`;
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('scroll-reveal-visible');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      candidates.forEach((el) => {
        el.classList.remove('scroll-reveal-item', 'scroll-reveal-visible');
        el.style.transitionDelay = '';
      });
    };
  }, [previewMode]);

  const currentOpt =
    AMBIENT_EFFECT_OPTIONS.find((o) => o.key === activeEffect) || AMBIENT_EFFECT_OPTIONS[0];
  const isLimited = Boolean(templateCode && isLimitedTemplateCode(templateCode));
  const shouldRenderAmbientOverlay = !isLimited || (effectType && effectType !== 'auto');

  return (
    <div ref={stageRef} className="invitation-stage relative">
      {/* Silky Spring Scroll Progress Bar */}
      {!previewMode && (
        <motion.div
          style={{ scaleX, backgroundColor: accentColor }}
          className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left shadow-[0_0_10px_rgba(212,163,89,0.7)]"
        />
      )}

      {/* Rich Falling Ambient Effect (skip duplicate layer on Limited 3D templates unless user explicitly chose one) */}
      {ambientReady && shouldRenderAmbientOverlay && (
        <AmbientEffectsOverlay effect={activeEffect} contained={previewMode} />
      )}

      {children}

      {/* Bottom-Left Controls: Effect Switcher (hidden on Limited templates) + Back-To-Top */}
      {!previewMode && (
        <div className="fixed bottom-5 left-4 z-40 flex flex-col items-start gap-2">
          {!isLimited && effectMenuOpen && (
            <div className="w-56 overflow-hidden rounded-2xl border border-stone-200 bg-white/95 p-2 text-stone-900 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-stone-100 px-2 py-1.5">
                <span className="flex items-center gap-1.5 text-xs font-bold">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: accentColor }} />
                  Đổi Hiệu Ứng Rơi
                </span>
                <button
                  type="button"
                  onClick={() => setEffectMenuOpen(false)}
                  className="rounded-lg p-1 text-stone-400 hover:bg-stone-100"
                  aria-label="Đóng"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1.5 grid grid-cols-2 gap-1">
                {AMBIENT_EFFECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setActiveEffect(opt.key);
                      setEffectMenuOpen(false);
                    }}
                    className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${
                      activeEffect === opt.key
                        ? 'text-white shadow-xs'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                    style={activeEffect === opt.key ? { backgroundColor: accentColor } : undefined}
                  >
                    {opt.iconSrc ? (
                      <img src={opt.iconSrc} alt="" className="h-4 w-4 shrink-0 object-contain" />
                    ) : (
                      <span>{opt.emoji}</span>
                    )}
                    <span className="truncate">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            {showBackToTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Lên đầu trang"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-stone-900/75 text-white shadow-lg backdrop-blur-md transition hover:bg-stone-900"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            )}

            {!isLimited && (
              <button
                type="button"
                onClick={() => setEffectMenuOpen((v) => !v)}
                title="Đổi hiệu ứng tuyết rơi, hoa đào, hoa mai..."
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/40 bg-stone-900/75 px-3 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-stone-900"
              >
                {currentOpt.iconSrc ? (
                  <img src={currentOpt.iconSrc} alt="" className="h-4 w-4 object-contain" />
                ) : (
                  <span>{currentOpt.emoji}</span>
                )}
                <span className="hidden sm:inline">{currentOpt.label}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
