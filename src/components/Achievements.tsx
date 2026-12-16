import { useState } from 'react';
import { Award, Orbit } from 'lucide-react';
import { ACHIEVEMENTS_CONTENT, Language, PORTFOLIO_ASSETS } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface AchievementsProps {
  lang: Language;
}

export function Achievements({ lang }: AchievementsProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Editorial Header */}
        <div className="reveal-item max-w-2xl">
          <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
            <span>{ACHIEVEMENTS_CONTENT.eyebrow[lang]}</span>
          </div>
          <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
            {ACHIEVEMENTS_CONTENT.heading[lang]}
          </h2>
        </div>

        {/* Dramatic Orbital Horizon Banner */}
        <div className="reveal-item relative mt-10 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#08080C]">
          <div className="relative aspect-[21/9] min-h-[200px] w-full overflow-hidden">
            {!imgFailed ? (
              <img
                src={PORTFOLIO_ASSETS.cosmosHorizon}
                alt={
                  lang === 'ar'
                    ? 'أفق فضائي يعبر عن إنجاز ناسا للابتكار والذكاء الاصطناعي'
                    : 'Orbital Earth horizon symbolizing NASA innovation and global AI milestones'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-[#060608] via-[#12100A] to-[#06120B]">
                <Orbit className="h-12 w-12 text-[#D4AF37]" aria-hidden="true" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/45 to-transparent"
            />
            <div className="absolute bottom-5 inset-x-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#E8C868]">
                  {lang === 'ar' ? 'إنجازات عالمية موثقة' : 'Verified Global Honours'}
                </p>
                <p className="mt-1 font-editorial text-xl font-bold text-[#F5F2EB] sm:text-2xl">
                  {lang === 'ar'
                    ? 'من المدينة المنورة إلى الفضاء الرقمي وموسوعة غينيس'
                    : 'From Madinah to NASA Space Apps & Guinness World Records'}
                </p>
              </div>
              <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-xs text-[#A6A298]">
                NASA · GWR · KSA
              </bdi>
            </div>
          </div>
        </div>

        {/* Two Highlighted Achievement Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ACHIEVEMENTS_CONTENT.items.map((item, idx) => (
            <article
              key={item.id}
              className="reveal-item glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#A6A298]">
                    <BidiText text={item.issuer[lang]} lang={lang} />
                  </span>
                  <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-sm font-semibold text-[#D4AF37]">
                    {item.year}
                  </bdi>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#D4AF37]/15 to-[#006C35]/15 text-[#E8C868]">
                    {idx === 0 ? (
                      <Orbit className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Award className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#F5F2EB] sm:text-2xl">
                      <BidiText text={item.title[lang]} lang={lang} />
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#E8C868]">
                      <BidiText text={item.subtitle[lang]} lang={lang} />
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
                  <BidiText text={item.description[lang]} lang={lang} />
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-[#F5F2EB]/80">
                <BidiText text={item.impact[lang]} lang={lang} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
