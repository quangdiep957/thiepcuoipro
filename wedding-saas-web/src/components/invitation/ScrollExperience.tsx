'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface Props {
  accentColor?: string;
  previewMode?: boolean;
  children: React.ReactNode;
}

const PETALS = [
  { left: '8%', delay: '0s', duration: '13s', size: 10 },
  { left: '22%', delay: '3.2s', duration: '15s', size: 8 },
  { left: '38%', delay: '1.5s', duration: '14s', size: 11 },
  { left: '54%', delay: '5s', duration: '16s', size: 9 },
  { left: '71%', delay: '2.1s', duration: '13.5s', size: 10 },
  { left: '86%', delay: '4.4s', duration: '15.5s', size: 8 },
  { left: '93%', delay: '0.8s', duration: '14.5s', size: 9 },
];

export function ScrollExperience({
  accentColor = '#8B1E24',
  previewMode = false,
  children,
}: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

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

    // Select sections & card blocks (excluding fixed overlays and first hero section)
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
      // Avoid double-animating tightly nested cards inside an already animated small card
      if (
        (el.classList.contains('rounded-2xl') || el.classList.contains('rounded-3xl')) &&
        el.parentElement?.closest('.rounded-3xl, .rounded-2xl')
      ) {
        return false;
      }
      // Skip giant containers taller than 1.6x viewport so long heritage wrappers never stay hidden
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

  return (
    <div ref={stageRef} className="invitation-stage relative">
      {/* Silky Spring Scroll Progress Bar */}
      {!previewMode && (
        <motion.div
          style={{ scaleX, backgroundColor: accentColor }}
          className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left shadow-[0_0_10px_rgba(212,163,89,0.7)]"
        />
      )}

      {/* Subtle Ambient Floating Romantic Petals */}
      {!previewMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        >
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="petal-drift absolute -top-6 rounded-full opacity-35"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 1.35)}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
                background: `radial-gradient(circle at 30% 30%, #fff7e6, ${accentColor})`,
                borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
              }}
            />
          ))}
        </div>
      )}

      {children}

      {/* Smooth Back-To-Top Floating Pill */}
      {!previewMode && showBackToTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Lên đầu trang"
          className="fixed bottom-5 left-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-stone-900/75 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-stone-900 active:scale-95"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </div>
  );
}
