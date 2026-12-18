import { useEffect, useState } from 'react';
import {
  Award,
  ExternalLink,
  FileText,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATES_CONTENT, CertificateItem, Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface CertificatesProps {
  lang: Language;
}

type CertFilter = 'all' | CertificateItem['category'];

function GoldSealSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <circle cx="24" cy="24" r="20" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 2.5" />
      <circle
        cx="24"
        cy="24"
        r="15"
        fill="rgba(212,175,55,0.1)"
        stroke="#E8C868"
        strokeWidth="1.4"
      />
      <path
        d="M19 36L24 32.5L29 36V44L24 41.5L19 44V36Z"
        fill="rgba(212,175,55,0.22)"
        stroke="#D4AF37"
        strokeWidth="1.1"
      />
    </svg>
  );
}

function getCertTitle(cert: CertificateItem, lang: Language): string {
  return typeof cert.title === 'string' ? cert.title : cert.title[lang];
}

export function Certificates({ lang }: CertificatesProps) {
  const [filter, setFilter] = useState<CertFilter>('all');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [modalMode, setModalMode] = useState<'image' | 'pdf'>('image');

  const visibleCertificates =
    filter === 'all'
      ? CERTIFICATES_CONTENT.items
      : CERTIFICATES_CONTENT.items.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const openModal = (cert: CertificateItem) => {
    setModalMode('image');
    setSelectedCert(cert);
  };

  return (
    <section id="certificates" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header & Filter Controls */}
        <div className="reveal-item flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
              <span>{CERTIFICATES_CONTENT.eyebrow[lang]}</span>
            </div>
            <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
              {CERTIFICATES_CONTENT.heading[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
              <BidiText text={CERTIFICATES_CONTENT.subtitle[lang]} lang={lang} />
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية الشهادات' : 'Filter certificates'}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0A0A0E] p-1"
          >
            {CERTIFICATES_CONTENT.filters.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#060608]'
                      : 'text-[#A6A298] hover:text-[#F5F2EB]'
                  }`}
                >
                  <BidiText text={tab.label[lang]} lang={lang} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Certificates Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertificates.map((cert) => {
            const titleText = getCertTitle(cert, lang);
            const isLatinTitle = typeof cert.title === 'string' || lang === 'en';
            const imageSrc = cert.thumbnailUrl;

            return (
              <article
                key={cert.id}
                className="group glass-surface glass-surface-hover relative flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                {/* Delicate Gold Certificate Corner Registration Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 inset-s-3 h-3 w-3 border-t border-s border-[#D4AF37]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 inset-e-3 h-3 w-3 border-t border-e border-[#D4AF37]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 inset-s-3 h-3 w-3 border-b border-s border-[#D4AF37]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 inset-e-3 h-3 w-3 border-b border-e border-[#D4AF37]/45"
                />

                <div>
                  {/* Top Metadata & Gold Seal */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A6A298]">
                        <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-[#D4AF37]">
                          {cert.number}
                        </bdi>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">
                          <BidiText text={cert.issuer[lang]} lang={lang} />
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-[#169351]">
                        <span>{cert.credentialType[lang]}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#A6A298]/50">
                          ·
                        </span>
                        <span className="text-[#A6A298]">
                          <BidiText text={cert.issuedDate[lang]} lang={lang} />
                        </span>
                      </p>
                    </div>

                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                      <GoldSealSVG className="h-11 w-11 transition-transform duration-200 group-hover:scale-105" />
                      <Award
                        className="absolute top-2.5 h-4 w-4 text-[#E8C868]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Certificate Title & One-Line Description */}
                  <h3
                    dir={isLatinTitle ? 'ltr' : undefined}
                    className={`bidi-isolate mt-4 text-base font-bold leading-snug text-[#F5F2EB] transition-colors group-hover:text-[#E8C868] sm:text-lg ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {isLatinTitle ? titleText : <BidiText text={titleText} lang={lang} />}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A6A298] sm:text-sm">
                    <BidiText text={cert.description[lang]} lang={lang} />
                  </p>

                  {/* Actual Certificate Thumbnail Image */}
                  {imageSrc && (
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      aria-label={
                        lang === 'ar'
                          ? `عرض شهادة ${titleText} بالحجم الكامل`
                          : `Enlarge certificate ${titleText}`
                      }
                      className={`relative mt-4 block aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D4AF37]/30 transition-all duration-200 hover:border-[#D4AF37]/80 cursor-pointer ${
                        cert.id === 'nasa-galactic-solver' ? 'bg-[#05060B]' : 'bg-[#F7F6F2]'
                      }`}
                    >
                      <img
                        src={imageSrc}
                        alt={titleText}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                    </button>
                  )}
                </div>

                {/* Card Footer: View / Enlarge Action Only */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <button
                    type="button"
                    onClick={() => openModal(cert)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#E8C868] transition-colors hover:text-[#F5F2EB] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{CERTIFICATES_CONTENT.viewAction[lang]}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Enlarged Certificate Lightbox & PDF Viewer Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="glass-surface relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#0A0A0E] p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A6A298]">
                  <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-[#D4AF37]">
                    {selectedCert.number}
                  </bdi>
                  <span aria-hidden="true">·</span>
                  <span>
                    <BidiText text={selectedCert.issuer[lang]} lang={lang} />
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#169351]">
                    <BidiText text={selectedCert.issuedDate[lang]} lang={lang} />
                  </span>
                </div>
                <h3
                  id="cert-modal-title"
                  dir={typeof selectedCert.title === 'string' || lang === 'en' ? 'ltr' : undefined}
                  className={`font-editorial bidi-isolate mt-2 text-xl font-bold text-[#F5F2EB] sm:text-2xl ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  {typeof selectedCert.title === 'string' || lang === 'en' ? (
                    getCertTitle(selectedCert, lang)
                  ) : (
                    <BidiText text={getCertTitle(selectedCert, lang)} lang={lang} />
                  )}
                </h3>
                <p className="mt-1.5 text-sm text-[#A6A298]">
                  <BidiText text={selectedCert.description[lang]} lang={lang} />
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label={lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog'}
                className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#E8C868] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* View Mode Toggle (when PDF exists) & Verify Link */}
            {(selectedCert.pdfUrl || selectedCert.verifyUrl) && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {selectedCert.pdfUrl ? (
                  <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#060608] p-1">
                    <button
                      type="button"
                      onClick={() => setModalMode('image')}
                      className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        modalMode === 'image'
                          ? 'bg-[#D4AF37] text-[#060608]'
                          : 'text-[#A6A298] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {lang === 'ar' ? 'معاينة الصورة' : 'Image View'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('pdf')}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        modalMode === 'pdf'
                          ? 'bg-[#D4AF37] text-[#060608]'
                          : 'text-[#A6A298] hover:text-[#F5F2EB]'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        <BidiText text={lang === 'ar' ? 'ملف PDF' : 'PDF Document'} lang={lang} />
                      </span>
                    </button>
                  </div>
                ) : (
                  <div />
                )}

                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#169351] transition-colors hover:text-[#E8C868]"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CERTIFICATES_CONTENT.verifyAction[lang]}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {/* Framed Certificate Viewport */}
            <div
              className={`mt-4 overflow-hidden rounded-xl border border-[#D4AF37]/30 ${
                selectedCert.id === 'nasa-galactic-solver' ? 'bg-[#05060B]' : 'bg-[#F7F6F2]'
              }`}
            >
              {modalMode === 'pdf' && selectedCert.pdfUrl ? (
                <iframe
                  src={`${selectedCert.pdfUrl}#toolbar=0&navpanes=0`}
                  title={getCertTitle(selectedCert, lang)}
                  className="h-[62vh] w-full border-0 bg-white"
                />
              ) : (
                <img
                  src={selectedCert.thumbnailUrl}
                  alt={getCertTitle(selectedCert, lang)}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[62vh] w-full object-contain"
                />
              )}
            </div>

            {/* Footer Close Action Only (No Download / Open-File Links) */}
            <div className="mt-6 flex items-center justify-end border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="min-h-[42px] rounded-xl bg-[#D4AF37] px-5 py-2 text-xs font-bold text-[#060608] transition-colors hover:bg-[#E8C868] cursor-pointer"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
