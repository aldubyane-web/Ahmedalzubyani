import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, LEGAL_CONTENT, Language, NAV_LINKS } from '../data/portfolioData';
import { BidiText } from './BidiText';
import { LinkedInIcon } from './LinkedInIcon';

interface LegalFooterProps {
  lang: Language;
  onToggleLang: () => void;
}

type LegalTab = 'privacy' | 'cookies' | 'terms';

export function LegalFooter({ lang, onToggleLang }: LegalFooterProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>('privacy');
  const currentClauses = LEGAL_CONTENT.sections[activeTab][lang];

  return (
    <>
      <div className="gold-hairline mx-auto max-w-[1200px]" />

      {/* Google AdSense-Ready Privacy Policy, Cookies & Terms Section */}
      <section id="legal" className="relative py-16 sm:py-20">
        <div id="privacy" className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="reveal-item flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#E8C868]">
                <ShieldCheck className="h-4 w-4 text-[#169351]" aria-hidden="true" />
                <span>{LEGAL_CONTENT.eyebrow[lang]}</span>
              </div>
              <h2 className="font-editorial text-balance text-2xl font-bold text-[#F5F2EB] sm:text-3xl">
                {LEGAL_CONTENT.heading[lang]}
              </h2>
              <p className="mt-2 text-xs text-[#A6A298] sm:text-sm">
                <BidiText text={LEGAL_CONTENT.subtitle[lang]} lang={lang} />
              </p>
            </div>

            {/* Legal Category Switcher */}
            <div
              role="tablist"
              aria-label={lang === 'ar' ? 'أقسام السياسات القانونية' : 'Legal document tabs'}
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0A0A0E] p-1"
            >
              {LEGAL_CONTENT.tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F3D375] via-[#D4AF37] to-[#B89025] text-[#060608] shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                        : 'text-[#A6A298] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Policy Document */}
          <div className="reveal-item mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {currentClauses.map((clause) => (
              <article
                key={clause.title}
                className="glass-surface glass-surface-hover rounded-2xl p-6 text-start"
              >
                <h3 className="flex items-baseline gap-2 text-base font-bold text-[#E8C868]">
                  <bdi dir="ltr" className="font-mono-tabular bidi-isolate shrink-0">
                    {clause.num}
                  </bdi>
                  <span>
                    <BidiText text={clause.title} lang={lang} />
                  </span>
                </h3>
                <p className="mt-3 text-start text-sm leading-relaxed text-[#A6A298] break-words">
                  <BidiText text={clause.body} lang={lang} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#050507] py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <a
                href="#top"
                className="font-editorial text-lg font-bold text-[#F5F2EB] hover:text-[#E8C868]"
              >
                AZ Digital Alchemy
              </a>
              <p className="mt-1 text-xs text-[#A6A298]">
                {lang === 'ar'
                  ? 'أحمد الذبياني — مطور تطبيقات الويب والجوال · المدينة المنورة'
                  : 'Ahmed Al-Dhubyani — Web & Mobile App Developer · Madinah, KSA'}
              </p>
            </div>

            <nav
              aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer navigation'}
              className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#A6A298]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="transition-colors hover:text-[#E8C868] whitespace-nowrap"
                >
                  {link.label[lang]}
                </a>
              ))}
              <a
                href="#timeline"
                className="transition-colors hover:text-[#E8C868] whitespace-nowrap"
              >
                {lang === 'ar' ? 'المسيرة' : 'Timeline'}
              </a>
              <a
                href="#accounts"
                className="transition-colors hover:text-[#E8C868] whitespace-nowrap"
              >
                {lang === 'ar' ? 'الحسابات' : 'Accounts'}
              </a>
              <a
                href="#privacy"
                className="transition-colors hover:text-[#E8C868] whitespace-nowrap"
              >
                {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </a>
              <button
                type="button"
                onClick={onToggleLang}
                className="text-xs font-semibold text-[#E8C868] hover:underline cursor-pointer whitespace-nowrap"
              >
                {lang === 'ar' ? 'English' : 'العربية'}
              </button>
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#A6A298] sm:flex-row sm:items-center sm:justify-between">
            <p>
              <BidiText
                text={
                  lang === 'ar'
                    ? '© 2026 AZ Digital Alchemy — أحمد الذبياني. جميع الحقوق محفوظة.'
                    : '© 2026 AZ Digital Alchemy — Ahmed Al-Dhubyani. All rights reserved.'
                }
                lang={lang}
              />
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tabular bidi-isolate hover:text-[#E8C868]"
                dir="ltr"
              >
                {CONTACT_INFO.websiteDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="font-mono-tabular bidi-isolate hover:text-[#E8C868]"
                dir="ltr"
              >
                {CONTACT_INFO.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'ar'
                    ? 'الملف الشخصي على لينكدإن — أحمد الذبياني'
                    : 'Ahmed Al-Dhubyani on LinkedIn'
                }
                className="inline-flex items-center gap-1.5 text-[#E8C868] transition-colors hover:text-[#F5F2EB]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'لينكدإن' : 'LinkedIn'}</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
