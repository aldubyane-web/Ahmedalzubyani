import { Calendar } from 'lucide-react';
import { Language, TIMELINE_CONTENT } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface TimelineSectionProps {
  lang: Language;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  return (
    <section id="timeline" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="reveal-item max-w-2xl">
          <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
            <span>{TIMELINE_CONTENT.eyebrow[lang]}</span>
          </div>
          <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
            {TIMELINE_CONTENT.heading[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
            <BidiText text={TIMELINE_CONTENT.subtitle[lang]} lang={lang} />
          </p>
        </div>

        {/* Chronological Vertical Gold Spine & Milestones */}
        <div className="relative mt-12">
          {/* Vertical Gold Line (logical positioning works identically in RTL & LTR) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 inset-s-4 w-[2px] bg-gradient-to-b from-[#006C35] via-[#D4AF37] to-[#D4AF37]/25 sm:inset-s-5"
          />

          <ol className="space-y-8">
            {TIMELINE_CONTENT.milestones.map((item, idx) => (
              <li
                key={item.id}
                className="reveal-item relative ps-12 sm:ps-14"
              >
                {/* Gold Node Dot on Spine */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 inset-s-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#060608] shadow-[0_0_12px_rgba(212,175,55,0.55)] sm:inset-s-[13px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8C868]" />
                </span>

                <article className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E8C868]">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#169351]" aria-hidden="true" />
                      <span>
                        <BidiText text={item.date[lang]} lang={lang} />
                      </span>
                      <span aria-hidden="true" className="text-[#A6A298]/50">
                        ·
                      </span>
                      <span className="text-[#A6A298]">{item.category[lang]}</span>
                    </div>

                    <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-xs text-[#D4AF37]/80">
                      0{idx + 1}
                    </bdi>
                  </div>

                  <h3 className="font-editorial mt-3 text-lg font-bold leading-snug text-[#F5F2EB] sm:text-xl">
                    <BidiText text={item.title[lang]} lang={lang} />
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[#169351]">
                    <BidiText text={item.issuer[lang]} lang={lang} />
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A6A298]">
                    <BidiText text={item.description[lang]} lang={lang} />
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
