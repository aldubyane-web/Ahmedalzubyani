import { HERO_CONTENT, Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface MarqueeStripProps {
  lang: Language;
}

export function MarqueeStrip({ lang }: MarqueeStripProps) {
  const isRtl = lang === 'ar';
  const items = HERO_CONTENT.marqueeItems[lang];

  return (
    <section
      id="marquee"
      aria-label={lang === 'ar' ? 'شريط التعريف والإنجازات' : 'Profile highlights marquee'}
      className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-gradient-to-r from-[#0A0906] via-[#12100A] to-[#0A0906] py-4"
    >
      <div
        className={`flex w-max items-center gap-8 whitespace-nowrap text-xs font-semibold tracking-wide sm:text-sm ${
          isRtl ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
        }`}
      >
        {[...items, ...items, ...items].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span className={idx % 2 === 0 ? 'text-[#E8C868]' : 'text-[#F5F2EB]/90'}>
              <BidiText text={item} lang={lang} />
            </span>
            <span aria-hidden="true" className="text-[#169351]">
              ◆
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
