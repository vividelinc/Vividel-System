import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type HeroSlide = {
  src: string;
  /** Optional responsive sources, e.g. "a-sm.webp 480w, a-thumb.webp 800w, a.webp 1600w". */
  srcSet?: string;
  alt: string;
  /** Short label shown on the slide, e.g. the portfolio category. */
  label: string;
};

interface HeroSlideshowProps {
  slides: HeroSlide[];
  /** Milliseconds each slide stays up before advancing on its own. */
  interval?: number;
  className?: string;
}

/**
 * Crossfading slideshow that advances on its own and has prev/next arrows
 * and dots. Autoplay pauses while the pointer or keyboard focus is on it,
 * and is off entirely for visitors who prefer reduced motion.
 */
export function HeroSlideshow({ slides, interval = 5000, className = '' }: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((step: number) => setIndex((i) => (i + step + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || reduce || slides.length < 2) return;
    const t = window.setTimeout(() => go(1), interval);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, interval, go, slides.length]);

  // Fetch the next slide ahead of time so it's ready when the slide changes.
  useEffect(() => {
    const next = slides[(index + 1) % slides.length];
    if (!next) return;
    const img = new Image();
    img.sizes = '(min-width: 1024px) 50vw, 100vw';
    if (next.srcSet) img.srcset = next.srcSet;
    img.src = next.src;
  }, [index, slides]);

  const slide = slides[index];
  const arrowCls =
    'absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-navy shadow-elevation-3 transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.src}
          src={slide.src}
          srcSet={slide.srcSet}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={slide.alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/80 to-transparent" />

      <p
        className="absolute bottom-6 left-6 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"
        aria-live="polite"
      >
        {slide.label}
      </p>

      <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${arrowCls} left-4`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${arrowCls} right-4`}>
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-7 right-6 z-10 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-2.5 cursor-pointer rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              i === index ? 'w-7 bg-accent' : 'w-2.5 bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
