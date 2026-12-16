import { useEffect, useState } from 'react';
import { AboutServices } from './components/AboutServices';
import { Achievements } from './components/Achievements';
import { AzIntro } from './components/AzIntro';
import { Certificates } from './components/Certificates';
import { ContactSection } from './components/ContactSection';
import { CountersRow } from './components/CountersRow';
import { FeaturedApps } from './components/FeaturedApps';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalFooter } from './components/LegalFooter';
import { MarqueeStrip } from './components/MarqueeStrip';
import { TimelineSection } from './components/TimelineSection';
import { UnifiedAccounts } from './components/UnifiedAccounts';
import { Language } from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';

const STORAGE_KEY = 'az_alchemy_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  useScrollReveal(lang);

  useEffect(() => {
    const isArabic = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = isArabic
      ? 'أحمد الذبياني | AZ Digital Alchemy — مطور ويب وجوال'
      : 'Ahmed Al-Dhubyani | AZ Digital Alchemy — Web & Mobile Developer';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        isArabic
          ? 'أحمد الذبياني، مطور تطبيقات الويب والجوال ومؤسس AZ Digital Alchemy بالمدينة المنورة. استكشف أبرز التطبيقات الذكية وإنجازات ناسا وغينيس.'
          : 'Ahmed Al-Dhubyani, Web & Mobile App Developer and founder of AZ Digital Alchemy in Madinah, Saudi Arabia. Explore flagship apps, NASA & Guinness achievements.'
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#060608] text-[#F5F2EB]"
    >
      {/* 1. Brief Cinematic AZ Monogram Intro (skippable, non-blocking) */}
      <AzIntro lang={lang} />

      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-lg focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#060608]"
      >
        {lang === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <Header lang={lang} onToggleLang={toggleLanguage} />

      <main id="main-content">
        {/* 2. Full-Screen Hero */}
        <Hero lang={lang} />

        {/* 3. Infinite Gold Marquee Strip */}
        <MarqueeStrip lang={lang} />

        {/* 4. Animated Counters Row */}
        <CountersRow lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 5. About & 6. Services */}
        <AboutServices lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 7. Featured Apps */}
        <FeaturedApps lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 8. Achievements */}
        <Achievements lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 9. Certificates Gallery (All 15 Actual Certificates) */}
        <Certificates lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 10. Chronological Timeline */}
        <TimelineSection lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 11. Unified Accounts */}
        <UnifiedAccounts lang={lang} />

        <div className="gold-hairline mx-auto max-w-[1200px]" />

        {/* 12. Contact Section (with Email Copy, Phone Copy, vCard .vcf & Form) */}
        <ContactSection lang={lang} />
      </main>

      {/* 13. Privacy / AdSense-Readiness Section & Footer */}
      <LegalFooter lang={lang} onToggleLang={toggleLanguage} />
    </div>
  );
}
