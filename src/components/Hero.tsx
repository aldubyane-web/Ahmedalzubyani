import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import { HERO_CONTENT, Language, PORTFOLIO_ASSETS } from '../data/portfolioData';
import { AzGoldSeal } from './AzGoldSeal';
import { BidiText } from './BidiText';

interface HeroProps {
  lang: Language;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function Hero({ lang }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [parallax, setParallax] = useState({ scroll: 0, mx: 0, my: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  const isRtl = lang === 'ar';
  const PrimaryArrow = isRtl ? ArrowDownLeft : ArrowDownRight;
  const SecondaryArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  // Parallax layer offsets (scroll + subtle pointer, respects reduced motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 600);
      setParallax((prev) => ({ ...prev, scroll: y }));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      setParallax((prev) => ({ ...prev, mx: nx, my: ny }));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Floating gold-dust particles on lightweight HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const particleCount = Math.min(42, Math.max(20, Math.floor(width / 34)));
    const particles: DustParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      radius: 0.9 + Math.random() * 1.8,
      alpha: 0.2 + Math.random() * 0.55,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 208, 120, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-68px)] flex-col justify-between overflow-hidden pt-10 pb-8 sm:pt-14 lg:pt-16"
    >
      {/* Parallax Layer 1: Soft Aurora Glow (Gold + Subtle Saudi Green) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 inset-x-0 mx-auto h-[520px] max-w-[1100px] rounded-full opacity-35 blur-[135px]"
        style={{
          transform: `translate3d(${parallax.mx * 0.8}px, ${parallax.my * 0.8 + parallax.scroll * 0.14}px, 0)`,
          background:
            'radial-gradient(ellipse at 30% 40%, rgba(212,175,55,0.48) 0%, rgba(0,108,53,0.34) 48%, rgba(236,208,120,0.14) 72%, transparent 85%)',
        }}
      />

      {/* Parallax Layer 2: Secondary Deep Emerald/Gold Ambient Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 mx-auto h-[320px] max-w-[900px] rounded-full opacity-20 blur-[130px]"
        style={{
          transform: `translate3d(${-parallax.mx * 0.5}px, ${-parallax.my * 0.5}px, 0)`,
          background:
            'radial-gradient(circle at 65% 50%, rgba(0,108,53,0.45), rgba(212,175,55,0.28) 55%, transparent 80%)',
        }}
      />

      {/* Parallax Layer 3: Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          transform: `translate3d(0, ${parallax.scroll * 0.08}px, 0)`,
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Floating Gold-Dust Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Main Split-Screen Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Typographic Hierarchy Column */}
          <div
            className="flex flex-col justify-between py-2 lg:col-span-6"
            style={{
              transform: `translate3d(0, ${parallax.scroll * 0.04}px, 0)`,
            }}
          >
            <div>
              {/* Prominent Large AZ Gold Seal + Unboxed Metadata Kicker */}
              <div className="mb-6 flex items-center gap-4">
                <AzGoldSeal size={88} className="sm:w-[102px] sm:h-[102px] drop-shadow-[0_0_28px_rgba(212,175,55,0.4)]" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#A6A298] sm:text-sm">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#006C35] to-[#D4AF37]"
                    />
                    <span>{HERO_CONTENT.kicker[lang]}</span>
                    <span aria-hidden="true" className="text-[#D4AF37]/60">
                      ·
                    </span>
                    <bdi dir="ltr" className="bidi-isolate font-semibold text-[#E8C868]">
                      {HERO_CONTENT.brand}
                    </bdi>
                  </div>
                  <p className="mt-1 text-xs font-mono-tabular text-[#ECD078]/85">
                    {lang === 'ar' ? 'الختم الرسمي المعتمد · AZ Digital Alchemy' : 'Official Verified Seal · AZ Digital Alchemy'}
                  </p>
                </div>
              </div>

              {/* Shimmering Gold-Gradient Name (Primary + Bilingual Counterpart) */}
              <h1 className="font-editorial text-balance text-4xl font-bold leading-[1.18] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="gold-shimmer-text block">{HERO_CONTENT.name[lang]}</span>
                <span
                  dir={lang === 'ar' ? 'ltr' : 'rtl'}
                  className={`bidi-isolate mt-2 block text-lg font-semibold tracking-wide text-[#F5F2EB]/75 sm:text-xl ${
                    lang === 'ar' ? 'text-right font-editorial' : 'text-left'
                  }`}
                >
                  {lang === 'ar' ? HERO_CONTENT.name.en : HERO_CONTENT.name.ar}
                </span>
              </h1>

              <p className="mt-5 text-lg font-semibold leading-snug text-[#E8C868] sm:text-xl">
                <BidiText text={HERO_CONTENT.title[lang]} lang={lang} />
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A6A298] sm:text-[17px]">
                <BidiText text={HERO_CONTENT.description[lang]} lang={lang} />
              </p>
            </div>

            {/* Primary & Secondary CTAs with luxury gold styling */}
            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#apps"
                className="btn-gold-primary inline-flex min-h-[46px] items-center gap-2.5 px-6 py-3 text-sm whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.primaryCta[lang]}</span>
                <PrimaryArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn-gold-secondary inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-sm whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.secondaryCta[lang]}</span>
                <SecondaryArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Parallax Visual Showcase Column */}
          <div
            className="lg:col-span-6"
            style={{
              transform: `translate3d(${-parallax.mx * 0.35}px, ${-parallax.my * 0.35 - parallax.scroll * 0.03}px, 0)`,
            }}
          >
            <div className="glass-surface relative h-full min-h-[300px] overflow-hidden rounded-2xl border-[#D4AF37]/25 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:min-h-[380px] lg:min-h-[450px]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_ASSETS.heroStudio}
                  alt={
                    lang === 'ar'
                      ? 'استوديو AZ Digital Alchemy لتطوير تطبيقات الويب والجوال'
                      : 'AZ Digital Alchemy luxury software engineering studio'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#0F1712] via-[#0A0A0E] to-[#1A160B] p-8 text-center">
                  <Layers className="mb-3 h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                  <p className="font-editorial text-2xl font-bold text-[#F5F2EB]">
                    {HERO_CONTENT.brand}
                  </p>
                  <p className="mt-1 text-sm text-[#A6A298]">{HERO_CONTENT.name[lang]}</p>
                </div>
              )}

              {/* Measured gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/20 to-[#060608]/25"
              />

              {/* Saudi Emerald & Gold Signature Overlay */}
              <div className="pointer-events-none absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#E8C868]">
                    {lang === 'ar' ? 'صُنع بإتقان في المدينة المنورة' : 'Crafted in Madinah, KSA'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F2EB]">
                    {lang === 'ar'
                      ? 'هندسة برمجية · تصميم معماري للواجهات'
                      : 'Software Architecture · Precision UI'}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="h-7 w-1 rounded-full bg-gradient-to-b from-[#006C35] to-[#D4AF37]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mt-8 flex justify-center">
        <a
          href="#marquee"
          aria-label={lang === 'ar' ? 'التمرير لاستعراض الملف الشخصي' : 'Scroll to explore profile'}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-medium text-[#A6A298] transition-colors hover:text-[#E8C868]"
        >
          <span>{lang === 'ar' ? 'تصفح المسيرة والأعمال' : 'Scroll to explore'}</span>
          <ArrowDown className="animate-scroll-bob h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
