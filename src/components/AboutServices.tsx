import { Code2, Cpu, Layers, Smartphone } from 'lucide-react';
import { ABOUT_CONTENT, Language, SERVICES_CONTENT } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface AboutServicesProps {
  lang: Language;
}

const SERVICE_ICONS = [Code2, Smartphone, Cpu, Layers];

export function AboutServices({ lang }: AboutServicesProps) {
  return (
    <>
      {/* About Section */}
      <section id="about" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative */}
            <div className="reveal-item lg:col-span-7">
              <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
                <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
                <span>{ABOUT_CONTENT.eyebrow[lang]}</span>
              </div>

              <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
                {ABOUT_CONTENT.heading[lang]}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#A6A298] sm:text-base">
                {ABOUT_CONTENT.paragraphs[lang].map((paragraph, idx) => (
                  <p key={idx}>
                    <BidiText text={paragraph} lang={lang} />
                  </p>
                ))}
              </div>
            </div>

            {/* Structured Engineering Pillars (Hairline Separated, Zero Nested Cards) */}
            <div className="reveal-item lg:col-span-5">
              <div className="glass-surface rounded-2xl p-6 sm:p-8">
                <div className="divide-y divide-white/10">
                  {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title.en}
                      className={idx === 0 ? 'pb-5' : idx === ABOUT_CONTENT.pillars.length - 1 ? 'pt-5' : 'py-5'}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-base font-semibold text-[#F5F2EB]">
                          {pillar.title[lang]}
                        </h3>
                        <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-xs text-[#D4AF37]">
                          0{idx + 1}
                        </bdi>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A6A298]">
                        <BidiText text={pillar.detail[lang]} lang={lang} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-hairline mx-auto max-w-[1200px]" />

      {/* Skills & Services Section */}
      <section id="services" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="reveal-item max-w-2xl">
            <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#D4AF37]" />
              <span>{SERVICES_CONTENT.eyebrow[lang]}</span>
            </div>
            <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
              {SERVICES_CONTENT.heading[lang]}
            </h2>
          </div>

          {/* 4 Curated Services Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_CONTENT.services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <article
                  key={service.number}
                  className="reveal-item glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-sm font-medium text-[#D4AF37]">
                        {service.number}
                      </bdi>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 text-[#E8C868]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#F5F2EB]">
                      {service.title[lang]}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
                      <BidiText text={service.description[lang]} lang={lang} />
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-[#E8C868]/90">
                    <BidiText text={service.deliverables[lang]} lang={lang} />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Core Stack Strip (Unboxed Typographic Grid) */}
          <div className="reveal-item mt-12 rounded-2xl border border-white/10 bg-[#0A0A0E]/80 px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <h3 className="text-sm font-semibold text-[#E8C868] whitespace-nowrap shrink-0">
                {SERVICES_CONTENT.stackTitle[lang]}
              </h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#F5F2EB]/90 sm:text-sm">
                {SERVICES_CONTENT.stackList.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-5">
                    <bdi dir="ltr" className="bidi-isolate">
                      {tech}
                    </bdi>
                    {idx < SERVICES_CONTENT.stackList.length - 1 && (
                      <span aria-hidden="true" className="text-[#D4AF37]/40">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
