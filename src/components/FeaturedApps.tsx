import { MouseEvent as ReactMouseEvent, useEffect, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FileSpreadsheet,
  Map,
  QrCode,
  Scale,
  X,
} from 'lucide-react';
import { AppProject, FEATURED_APPS, Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface FeaturedAppsProps {
  lang: Language;
}

type FilterKey = 'all' | AppProject['category'];

const FILTERS: Array<{ key: FilterKey; label: Record<Language, string> }> = [
  { key: 'all', label: { ar: 'الكل', en: 'All Apps' } },
  { key: 'enterprise', label: { ar: 'منصات الأعمال', en: 'Enterprise' } },
  { key: 'engineering', label: { ar: 'الهندسة والميدان', en: 'Engineering' } },
  { key: 'ai-legal', label: { ar: 'القانون والذكاء', en: 'Legal AI' } },
  { key: 'interactive', label: { ar: 'ألعاب تفاعلية', en: 'Interactive' } },
];

function GoldLineArtVisual({ app, lang }: { app: AppProject; lang: Language }) {
  const renderGraphic = () => {
    switch (app.id) {
      case 'smart-tender':
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            <rect
              x="22"
              y="14"
              width="276"
              height="102"
              rx="8"
              stroke="#D4AF37"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            <line x1="22" y1="36" x2="298" y2="36" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.35" />
            <line x1="128" y1="14" x2="128" y2="116" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.25" />
            <line x1="214" y1="14" x2="214" y2="116" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.25" />
            <rect x="34" y="48" width="80" height="7" rx="3" stroke="#E8C868" strokeWidth="1.2" />
            <rect x="34" y="68" width="62" height="7" rx="3" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
            <rect x="34" y="88" width="72" height="7" rx="3" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
            {/* Gold & Emerald price curve */}
            <polyline
              points="142,92 170,74 198,80 232,52 278,44"
              stroke="#E8C868"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="232" cy="52" r="4" fill="#060608" stroke="#169351" strokeWidth="2" />
            <circle cx="278" cy="44" r="4" fill="#060608" stroke="#E8C868" strokeWidth="2" />
          </svg>
        );
      case 'mukhattati':
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            <defs>
              <pattern id="mk-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" stroke="rgba(212,175,55,0.12)" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect x="16" y="10" width="288" height="110" rx="8" fill="url(#mk-grid)" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.1" />
            {/* Architectural Floorplan Walls */}
            <rect x="48" y="24" width="224" height="82" stroke="#E8C868" strokeWidth="1.8" />
            <line x1="138" y1="24" x2="138" y2="78" stroke="#D4AF37" strokeWidth="1.4" />
            <line x1="138" y1="62" x2="220" y2="62" stroke="#D4AF37" strokeWidth="1.4" />
            <line x1="204" y1="24" x2="204" y2="106" stroke="#169351" strokeWidth="1.6" />
            {/* Door Swing Arc */}
            <path d="M 138 78 A 20 20 0 0 0 158 98" stroke="#E8C868" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Axis Registration Dots */}
            <circle cx="48" cy="24" r="3" fill="#060608" stroke="#E8C868" strokeWidth="1.5" />
            <circle cx="272" cy="24" r="3" fill="#060608" stroke="#E8C868" strokeWidth="1.5" />
            <circle cx="272" cy="106" r="3" fill="#060608" stroke="#E8C868" strokeWidth="1.5" />
            <circle cx="48" cy="106" r="3" fill="#060608" stroke="#E8C868" strokeWidth="1.5" />
          </svg>
        );
      case 'site-inspector':
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            {/* Isometric Site Wireframe + Target Reticle */}
            <polygon
              points="160,18 242,46 160,74 78,46"
              stroke="#E8C868"
              strokeWidth="1.6"
              fill="rgba(212,175,55,0.04)"
            />
            <polyline points="78,46 78,86 160,114 242,86 242,46" stroke="#D4AF37" strokeWidth="1.3" strokeOpacity="0.7" />
            <line x1="160" y1="74" x2="160" y2="114" stroke="#D4AF37" strokeWidth="1.3" strokeOpacity="0.7" />
            <circle cx="160" cy="46" r="14" stroke="#169351" strokeWidth="1.6" strokeDasharray="4 3" />
            <path d="M154 46 L158 50 L167 41" stroke="#E8C868" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="36" y1="30" x2="54" y2="30" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.5" />
            <line x1="266" y1="98" x2="284" y2="98" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.5" />
          </svg>
        );
      case 'barcode-progress':
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            <rect
              x="16"
              y="14"
              width="288"
              height="102"
              rx="8"
              fill="rgba(212,175,55,0.03)"
              stroke="rgba(212,175,55,0.34)"
              strokeWidth="1.1"
            />
            {[
              26, 36, 42, 54, 60, 74, 80, 90, 103, 110, 126, 136, 142, 158, 166, 180, 188, 202,
              212, 226, 234, 248, 258, 274, 282, 294,
            ].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="28"
                width={idx % 3 === 0 ? 5 : idx % 2 === 0 ? 3 : 2}
                height="52"
                fill={idx % 5 === 0 ? '#169351' : '#D4AF37'}
                opacity={0.75 + (idx % 3) * 0.08}
              />
            ))}
            <line x1="22" y1="54" x2="298" y2="54" stroke="#E8C868" strokeWidth="1.5" strokeDasharray="6 4" />
            <text x="160" y="100" textAnchor="middle" fill="#A6A298" fontSize="10" fontFamily="JetBrains Mono, monospace">
              AZ-PRG-2026-8841
            </text>
          </svg>
        );
      case 'smart-legal':
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            {/* Geometric Scales & Contract Frame */}
            <rect
              x="34"
              y="16"
              width="124"
              height="98"
              rx="8"
              stroke="#D4AF37"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            <line x1="50" y1="36" x2="140" y2="36" stroke="#E8C868" strokeWidth="1.6" />
            <line x1="50" y1="54" x2="128" y2="54" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.65" />
            <line x1="50" y1="72" x2="136" y2="72" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.65" />
            <line x1="50" y1="90" x2="108" y2="90" stroke="#169351" strokeWidth="1.6" />
            {/* Balance Scale Line Art */}
            <line x1="236" y1="24" x2="236" y2="102" stroke="#E8C868" strokeWidth="1.8" />
            <line x1="206" y1="102" x2="266" y2="102" stroke="#D4AF37" strokeWidth="1.8" />
            <line x1="192" y1="42" x2="280" y2="42" stroke="#E8C868" strokeWidth="1.6" />
            <path d="M192 42 L180 70 H204 Z" stroke="#D4AF37" strokeWidth="1.3" />
            <path d="M280 42 L268 70 H292 Z" stroke="#D4AF37" strokeWidth="1.3" />
            <circle cx="236" cy="24" r="4" fill="#060608" stroke="#169351" strokeWidth="1.8" />
          </svg>
        );
      case 'az-engineer-game':
      default:
        return (
          <svg
            viewBox="0 0 320 130"
            className="my-auto h-32 w-full"
            role="img"
            aria-label={app.title[lang]}
            fill="none"
          >
            <defs>
              <pattern id="eng-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(212,175,55,0.12)" strokeWidth="0.75" />
              </pattern>
            </defs>
            <rect x="8" y="8" width="304" height="114" rx="8" fill="url(#eng-grid)" />
            <polyline points="32,96 88,42 160,42 232,42 288,96" stroke="#D4AF37" strokeWidth="2.2" />
            <line x1="24" y1="96" x2="296" y2="96" stroke="#F5F2EB" strokeWidth="2" strokeOpacity="0.8" />
            <line x1="88" y1="42" x2="88" y2="96" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.75" />
            <line x1="160" y1="42" x2="160" y2="96" stroke="#169351" strokeWidth="2" />
            <line x1="232" y1="42" x2="232" y2="96" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.75" />
            <line x1="88" y1="42" x2="160" y2="96" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="232" y1="42" x2="160" y2="96" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.55" />
            {[
              [32, 96],
              [88, 42],
              [160, 42],
              [232, 42],
              [288, 96],
              [160, 96],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#060608" stroke="#E8C868" strokeWidth="2" />
            ))}
          </svg>
        );
    }
  };

  const FooterIcon =
    app.id === 'smart-tender'
      ? FileSpreadsheet
      : app.id === 'mukhattati'
        ? Map
        : app.id === 'site-inspector'
          ? ClipboardCheck
          : app.id === 'barcode-progress'
            ? QrCode
            : app.id === 'smart-legal'
              ? Scale
              : Compass;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#09090D] via-[#0F0F15] to-[#08130D] p-5">
      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#A6A298]">
        <span className="uppercase text-[#E8C868]/85">{app.category}</span>
        <span className="text-[#169351]">{app.year}</span>
      </div>

      {renderGraphic()}

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-[#A6A298]">
        <span className="truncate">
          <BidiText text={app.platformLabel[lang]} lang={lang} />
        </span>
        <FooterIcon className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
      </div>
    </div>
  );
}

function ModalAppVisual({ app, lang }: { app: AppProject; lang: Language }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (app.image && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0A0E]">
        <img
          src={app.image}
          alt={app.title[lang]}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  return <GoldLineArtVisual app={app} lang={lang} />;
}

function CardAppVisual({ app, lang }: { app: AppProject; lang: Language }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (app.image && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={app.image}
          alt={app.title[lang]}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060608]/80 via-[#060608]/35 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 text-[11px] font-mono-tabular text-[#A6A298]">
          <span className="uppercase text-[#E8C868]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            {app.category}
          </span>
          <span className="text-[#169351] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            {app.year}
          </span>
        </div>
      </div>
    );
  }

  return <GoldLineArtVisual app={app} lang={lang} />;
}

function TiltAppCard({
  app,
  lang,
  onSelect,
}: {
  app: AppProject;
  lang: Language;
  onSelect: (app: AppProject) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia?.('(pointer: coarse)').matches)
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 8;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.hovered
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className="group glass-surface app-tilt-card relative flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Subtle gold radial pointer glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212,175,55,0.12), transparent 65%)`,
        }}
      />

      {/* App Preview Image (cover) or Gold Line-Art Frame (4:3 Aspect Ratio) */}
      <button
        type="button"
        onClick={() => onSelect(app)}
        aria-label={
          lang === 'ar'
            ? `عرض تفاصيل ${app.title.ar}`
            : `Inspect details for ${app.title.en}`
        }
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 text-start cursor-pointer"
      >
        <CardAppVisual app={app} lang={lang} />
      </button>

      {/* Card Content */}
      <div className="relative flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#A6A298]">
            <span className="text-[#E8C868]">{app.categoryLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>
              <BidiText text={app.platformLabel[lang]} lang={lang} />
            </span>
            <span aria-hidden="true">·</span>
            <bdi dir="ltr" className="font-mono-tabular bidi-isolate">
              {app.year}
            </bdi>
          </div>

          <h3 className="mt-3 text-lg font-bold text-[#F5F2EB] transition-colors group-hover:text-[#E8C868] sm:text-xl">
            <BidiText text={app.title[lang]} lang={lang} />
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#A6A298]">
            <BidiText text={app.description[lang]} lang={lang} />
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onSelect(app)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#E8C868] transition-colors hover:text-[#F5F2EB] cursor-pointer"
          >
            <span>{lang === 'ar' ? 'استعراض التفاصيل والمزايا' : 'Explore Capabilities'}</span>
            <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>

          {app.detailsUrl && (
            <a
              href={app.detailsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-xs font-mono-tabular text-[#ECD078] transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 hover:text-[#FFFFFF]"
            >
              <bdi dir="ltr">{app.detailsDisplay || app.detailsUrl.replace(/^https?:\/\//, '')}</bdi>
              <ExternalLink className="h-3 w-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function FeaturedApps({ lang }: FeaturedAppsProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedApp, setSelectedApp] = useState<AppProject | null>(null);

  const visibleApps =
    filter === 'all' ? FEATURED_APPS : FEATURED_APPS.filter((app) => app.category === filter);

  useEffect(() => {
    if (!selectedApp) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedApp(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedApp]);

  return (
    <section id="apps" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header + Interactive Filter Bar */}
        <div className="reveal-item flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
              <span>{lang === 'ar' ? 'معرض التطبيقات والمنصات' : 'Featured Applications'}</span>
            </div>
            <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
              {lang === 'ar'
                ? 'تطبيقات مصممة لحل تحديات حقيقية في الميدان والأعمال'
                : 'Production applications built for real-world engineering and enterprise'}
            </h2>
          </div>

          {/* Interactive Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية التطبيقات حسب التخصص' : 'Filter apps by category'}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0A0A0E] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#060608]'
                      : 'text-[#A6A298] hover:text-[#F5F2EB]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Apps Grid with Gold Line-Art + 3D Tilt Hover */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleApps.map((app) => (
            <TiltAppCard key={app.id} app={app} lang={lang} onSelect={setSelectedApp} />
          ))}
        </div>
      </div>

      {/* Accessible Detail Lightbox / Modal */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#0A0A0E] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#A6A298]">
                  <span className="text-[#E8C868]">{selectedApp.categoryLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <BidiText text={selectedApp.platformLabel[lang]} lang={lang} />
                  </span>
                  <span aria-hidden="true">·</span>
                  <bdi dir="ltr" className="font-mono-tabular bidi-isolate">
                    {selectedApp.year}
                  </bdi>
                </div>
                <h3
                  id="app-modal-title"
                  className="font-editorial mt-2 text-2xl font-bold text-[#F5F2EB] sm:text-3xl"
                >
                  <BidiText text={selectedApp.title[lang]} lang={lang} />
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E8C868]">
                  <BidiText text={selectedApp.subtitle[lang]} lang={lang} />
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                aria-label={lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog'}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#E8C868] shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10">
              <ModalAppVisual app={selectedApp} lang={lang} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#F5F2EB]/90 sm:text-base">
              <BidiText text={selectedApp.description[lang]} lang={lang} />
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#E8C868]">
                {lang === 'ar' ? 'أبرز القدرات الهندسية' : 'Key Capabilities'}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedApp.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#A6A298]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#169351]"
                      aria-hidden="true"
                    />
                    <span>
                      <BidiText text={point} lang={lang} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="btn-gold-secondary min-h-[42px] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              {selectedApp.detailsUrl ? (
                <a
                  href={selectedApp.detailsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary inline-flex min-h-[42px] items-center gap-2 px-5 py-2 text-xs font-bold whitespace-nowrap"
                >
                  <span dir="ltr">{selectedApp.detailsDisplay || selectedApp.detailsUrl.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={() => setSelectedApp(null)}
                  className="btn-gold-primary inline-flex min-h-[42px] items-center gap-2 px-5 py-2 text-xs font-bold"
                >
                  <span>{lang === 'ar' ? 'اطلب نسخة أو استشارة مماثلة' : 'Inquire About This Solution'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
