import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT, Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface CountersRowProps {
  lang: Language;
}

export function CountersRow({ lang }: CountersRowProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    HERO_CONTENT.counters.map((item) => item.target)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setCounts(HERO_CONTENT.counters.map((c) => c.target));
      setHasAnimated(true);
      return;
    }

    // Reset to zero initially before scroll-into-view trigger
    if (!hasAnimated) {
      setCounts(HERO_CONTENT.counters.map(() => 0));
    }

    let rafId = 0;

    const startCountUp = () => {
      const duration = 1150;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(
          HERO_CONTENT.counters.map((counter) => Math.round(counter.target * eased))
        );
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setCounts(HERO_CONTENT.counters.map((counter) => counter.target));
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            startCountUp();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasAnimated]);

  const formatNumber = (value: number, id: string) => {
    if (id === 'guinness') {
      return value.toLocaleString('en-US');
    }
    return String(value);
  };

  return (
    <section
      id="counters"
      ref={sectionRef}
      aria-label={lang === 'ar' ? 'إحصائيات وإنجازات رئيسية' : 'Key achievement counters'}
      className="relative py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.9)] sm:grid-cols-2 lg:grid-cols-4">
          {HERO_CONTENT.counters.map((counter, idx) => (
            <div
              key={counter.id}
              className="bg-gradient-to-b from-[#0F0F16] via-[#0A0A0F] to-[#07070A] px-6 py-6 transition-all duration-200 hover:from-[#151522] hover:to-[#0C0C12]"
            >
              <div className="font-mono-tabular text-2xl font-bold tracking-tight text-[#ECD078] sm:text-3xl">
                <bdi dir="ltr" className="bidi-isolate">
                  {counter.prefix}
                  {formatNumber(counts[idx] ?? counter.target, counter.id)}
                  {counter.suffix}
                </bdi>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F5F2EB]">
                <BidiText text={counter.label[lang]} lang={lang} />
              </p>
              <p className="mt-1 text-xs text-[#A6A298]">
                <BidiText text={counter.sublabel[lang]} lang={lang} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
