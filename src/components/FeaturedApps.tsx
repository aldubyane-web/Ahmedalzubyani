import { Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface FeaturedAppsProps {
  lang: Language;
}

interface AppNameItem {
  id: string;
  num: string;
  title: Record<Language, string>;
}

const APP_NAMES: AppNameItem[] = [
  {
    id: 'tender-platform',
    num: '01',
    title: {
      ar: 'منصة دراسة المناقصات والأسعار الذكية',
      en: 'Smart Tender & Pricing Study Platform',
    },
  },
  {
    id: 'mukhattati',
    num: '02',
    title: {
      ar: 'مُخطّطاتي',
      en: 'Mukhattati',
    },
  },
  {
    id: 'site-inspector',
    num: '03',
    title: {
      ar: 'المراقب الموقعي الهندسي',
      en: 'Field Site Inspector',
    },
  },
  {
    id: 'barcode-tracking',
    num: '04',
    title: {
      ar: 'متابعة إنجاز الأعمال بالباركود',
      en: 'Barcode Progress Tracking System',
    },
  },
  {
    id: 'judicial-advisor',
    num: '05',
    title: {
      ar: 'المستشار العدلي الذكي',
      en: 'Smart Judicial & Legal Advisor',
    },
  },
  {
    id: 'engineer-game',
    num: '06',
    title: {
      ar: 'لعبة المهندس AZ',
      en: 'AZ Engineer Game',
    },
  },
  {
    id: 'dream-interpretation',
    num: '07',
    title: {
      ar: 'تعبير الرؤيا',
      en: 'Dream Interpretation',
    },
  },
];

export function FeaturedApps({ lang }: FeaturedAppsProps) {
  return (
    <section id="apps" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="reveal-item max-w-2xl">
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

        {/* Elegant Plain-Text Directory of the 7 Apps */}
        <div className="reveal-item mt-10">
          <div className="glass-surface relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0C0C12]/85 p-6 sm:p-10 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.85)]">
            {/* Subtle decorative ambient glow accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full bg-[#D4AF37]/5 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -start-16 -bottom-16 h-40 w-40 rounded-full bg-[#006C35]/10 blur-2xl"
            />

            <ol className="divide-y divide-[#D4AF37]/15">
              {APP_NAMES.map((app) => (
                <li
                  key={app.id}
                  className="flex items-center gap-4 py-4 sm:gap-6 sm:py-5 first:pt-1 last:pb-1"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono-tabular shrink-0 text-sm font-semibold tracking-wider text-[#D4AF37] sm:text-base select-none"
                  >
                    {app.num}.
                  </span>
                  <span className="font-editorial text-lg font-bold tracking-normal text-[#F5F2EB] sm:text-xl md:text-2xl">
                    <BidiText text={lang === 'ar' ? app.title.ar : app.title.en} lang={lang} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
