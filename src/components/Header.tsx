import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, NAV_LINKS } from '../data/portfolioData';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#060608]/85 backdrop-blur-xl">
      {/* Subtle top Saudi-green & gold hairline accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#006C35] via-[#D4AF37] to-[#006C35]" />

      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line brand wordmark only */}
        <a
          href="#top"
          dir="ltr"
          className="font-editorial bidi-isolate text-lg font-bold tracking-tight text-[#F5F2EB] transition-colors hover:text-[#E8C868] whitespace-nowrap shrink-0 sm:text-xl"
        >
          AZ Digital Alchemy
        </a>

        {/* Zone 2: 6 concise single-line nav links with underline sitting clearly below Arabic descenders */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative inline-block pt-1.5 pb-2.5 text-sm font-medium leading-normal transition-colors duration-200 whitespace-nowrap shrink-0 after:pointer-events-none after:absolute after:bottom-0 after:inset-x-0 after:h-[2px] after:rounded-full after:bg-[#D4AF37] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[#E8C868] after:scale-x-100'
                    : 'text-[#A6A298] hover:text-[#F5F2EB] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label[lang]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Language Switcher) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold text-[#E8C868] transition-colors duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'ar' ? 'فتح قائمة التنقل' : 'Toggle navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#D4AF37]/40 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="border-t border-white/10 bg-[#0A0A0E] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/5 hover:text-[#E8C868] ${
                  activeId === link.id ? 'text-[#E8C868] bg-white/[0.03]' : 'text-[#F5F2EB]'
                }`}
              >
                {link.label[lang]}
              </a>
            ))}
            <a
              href="#timeline"
              onClick={() => handleNavClick('timeline')}
              className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/5 hover:text-[#E8C868] ${
                activeId === 'timeline' ? 'text-[#E8C868] bg-white/[0.03]' : 'text-[#F5F2EB]'
              }`}
            >
              {lang === 'ar' ? 'المسيرة' : 'Timeline'}
            </a>
            <a
              href="#accounts"
              onClick={() => handleNavClick('accounts')}
              className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/5 hover:text-[#E8C868] ${
                activeId === 'accounts' ? 'text-[#E8C868] bg-white/[0.03]' : 'text-[#F5F2EB]'
              }`}
            >
              {lang === 'ar' ? 'الحسابات الموحدة' : 'Accounts'}
            </a>
            <a
              href="#privacy"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#A6A298] transition-colors hover:bg-white/5 hover:text-[#E8C868]"
            >
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
