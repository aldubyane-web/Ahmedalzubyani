import { useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Globe,
  Mail,
  Share2,
} from 'lucide-react';
import { Language, UNIFIED_ACCOUNTS_CONTENT } from '../data/portfolioData';
import { BidiText } from './BidiText';
import { LinkedInIcon } from './LinkedInIcon';

interface UnifiedAccountsProps {
  lang: Language;
}

export function UnifiedAccounts({ lang }: UnifiedAccountsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isRtl = lang === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2400);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <section id="accounts" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="reveal-item max-w-2xl">
          <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
            <span>{UNIFIED_ACCOUNTS_CONTENT.eyebrow[lang]}</span>
          </div>
          <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
            {UNIFIED_ACCOUNTS_CONTENT.heading[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
            <BidiText text={UNIFIED_ACCOUNTS_CONTENT.subtitle[lang]} lang={lang} />
          </p>
        </div>

        {/* Single Unified Glass Card with Hairline Rows */}
        <div className="reveal-item glass-surface mt-10 overflow-hidden rounded-2xl">
          <div className="divide-y divide-white/10">
            {UNIFIED_ACCOUNTS_CONTENT.items.map((account) => {
              const isCopied = copiedId === account.id;
              const labelText =
                typeof account.label === 'string' ? account.label : account.label[lang];
              const isStaticLatin = typeof account.label === 'string';
              const Icon =
                account.id === 'website'
                  ? Globe
                  : account.id === 'email'
                    ? Mail
                    : account.id === 'linkedin'
                      ? LinkedInIcon
                      : account.id === 'facebook'
                        ? Share2
                        : AtSign;

              return (
                <div
                  key={account.id}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#E8C868]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#A6A298]">
                        <BidiText text={account.platform[lang]} lang={lang} />
                      </p>
                      <a
                        href={account.href}
                        target={account.external ? '_blank' : undefined}
                        rel={account.external ? 'noopener noreferrer' : undefined}
                        aria-label={
                          lang === 'ar' ? `فتح حساب ${labelText}` : `Open ${labelText} profile`
                        }
                        dir={isStaticLatin ? 'ltr' : undefined}
                        className={`mt-0.5 block truncate text-sm font-semibold text-[#F5F2EB] transition-colors hover:text-[#E8C868] sm:text-base ${
                          isStaticLatin ? 'font-mono-tabular bidi-isolate' : ''
                        }`}
                      >
                        {isStaticLatin ? (
                          labelText
                        ) : (
                          <BidiText text={labelText} lang={lang} />
                        )}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(account.id, account.copyValue)}
                      aria-label={
                        lang === 'ar' ? `نسخ رابط ${labelText}` : `Copy ${labelText} link`
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-[#E8C868] transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#169351]" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={account.href}
                      target={account.external ? '_blank' : undefined}
                      rel={account.external ? 'noopener noreferrer' : undefined}
                      aria-label={
                        lang === 'ar' ? `زيارة ${labelText}` : `Visit ${labelText}`
                      }
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#E8C868] whitespace-nowrap"
                    >
                      <span>{lang === 'ar' ? 'فتح' : 'Open'}</span>
                      <ExternalArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
