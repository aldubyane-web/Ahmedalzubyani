import { useEffect, useState } from 'react';
import { Language } from '../data/portfolioData';

interface AzIntroProps {
  lang: Language;
}

export function AzIntro({ lang }: AzIntroProps) {
  const [phase, setPhase] = useState<'showing' | 'fading' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'showing';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 1350);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1850);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setPhase('done');
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="region"
      aria-label={lang === 'ar' ? 'مقدمة AZ Digital Alchemy' : 'AZ Digital Alchemy Intro'}
      onClick={() => setPhase('done')}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608] transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle radial gold & Saudi emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.5) 0%, rgba(0,108,53,0.28) 55%, transparent 75%)',
        }}
      />

      {/* Skip control (always accessible) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPhase('done');
        }}
        className="absolute top-6 inset-e-6 inline-flex min-h-[40px] items-center rounded-lg border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-[#E8C868] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 cursor-pointer"
      >
        {lang === 'ar' ? 'تخطي المقدمة' : 'Skip Intro'}
      </button>

      {/* Gold AZ Monogram SVG */}
      <div className="animate-az-reveal relative flex flex-col items-center text-center">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#0A0A0F]/90 shadow-[0_0_50px_-12px_rgba(212,175,55,0.4)]">
          <svg
            viewBox="0 0 120 120"
            className="h-20 w-20"
            aria-hidden="true"
            fill="none"
          >
            <defs>
              <linearGradient id="az-intro-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ECD078" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9E791C" />
              </linearGradient>
            </defs>
            <rect
              x="6"
              y="6"
              width="108"
              height="108"
              rx="18"
              stroke="url(#az-intro-gold)"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            {/* Architectural A */}
            <path
              d="M24 86L44 34L64 86M31 69H57"
              stroke="url(#az-intro-gold)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Geometric Z */}
            <path
              d="M62 34H96L64 86H98"
              stroke="#F5F2EB"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Saudi green precision line */}
            <line
              x1="34"
              y1="100"
              x2="86"
              y2="100"
              stroke="#169351"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p
          dir="ltr"
          className="font-editorial bidi-isolate mt-5 text-xl font-bold tracking-wide gold-shimmer-text sm:text-2xl"
        >
          AZ Digital Alchemy
        </p>
        <p className="mt-1.5 text-xs tracking-wide text-[#A6A298]">
          {lang === 'ar'
            ? 'أحمد الذبياني · المدينة المنورة'
            : 'Ahmed Al-Dhubyani · Madinah, KSA'}
        </p>
      </div>
    </div>
  );
}
