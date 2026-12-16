import { FormEvent, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  UserPlus,
} from 'lucide-react';
import { CONTACT_CONTENT, CONTACT_INFO, Language } from '../data/portfolioData';
import { BidiText } from './BidiText';
import { LinkedInIcon } from './LinkedInIcon';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'linkedin' | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const ExternalArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const handleCopy = async (field: 'email' | 'phone' | 'linkedin', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2800);
    } catch {
      setFeedback({ type: 'success', text: value });
    }
  };

  const handleDownloadVCard = () => {
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Al-Dhubyani;Ahmed;;;',
      'FN:Ahmed Al-Dhubyani (أحمد الذبياني)',
      'ORG:AZ Digital Alchemy',
      'TITLE:Web & Mobile App Developer',
      `TEL;TYPE=CELL,VOICE:${CONTACT_INFO.phoneInternational}`,
      `EMAIL;TYPE=INTERNET:${CONTACT_INFO.email}`,
      `URL:${CONTACT_INFO.website}`,
      'ADR;TYPE=WORK:;;Madinah;;Madinah;Saudi Arabia',
      'NOTE:AZ Digital Alchemy — Web & Mobile App Developer',
      'END:VCARD',
    ];
    const blob = new Blob([vcardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ahmed-Al-Dhubyani.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail.includes('@') || trimmedMsg.length < 6) {
      setFeedback({
        type: 'error',
        text: CONTACT_CONTENT.form.validationError[lang],
      });
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() ||
        (lang === 'ar'
          ? `استفسار مشروع من ${trimmedName}`
          : `Project Inquiry from ${trimmedName}`)
    );
    const mailBody = encodeURIComponent(`${trimmedName} (${trimmedEmail})\n\n${trimmedMsg}`);

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
    setFeedback({
      type: 'success',
      text: CONTACT_CONTENT.form.sentNotice[lang],
    });
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details + Save Contact (vCard .vcf) */}
          <div className="reveal-item lg:col-span-5">
            <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-wide text-[#E8C868]">
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#006C35]" />
              <span>{CONTACT_CONTENT.eyebrow[lang]}</span>
            </div>

            <h2 className="font-editorial text-balance text-2xl font-bold leading-snug text-[#F5F2EB] sm:text-3xl lg:text-4xl">
              {CONTACT_CONTENT.heading[lang]}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A6A298] sm:text-[15px]">
              {CONTACT_CONTENT.description[lang]}
            </p>

            {/* Direct Contact Card */}
            <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0A0A0E] px-5">
              {/* Email Row with Copy */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A6A298]">
                      {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-mono-tabular bidi-isolate block truncate text-sm font-medium text-[#F5F2EB] hover:text-[#E8C868]"
                      dir="ltr"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_INFO.email)}
                  aria-label={CONTACT_CONTENT.form.copyEmailBtn[lang]}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#E8C868] transition-colors hover:border-[#D4AF37]/40 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#169351]" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نُسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp Row with Copy */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A6A298]">
                      {lang === 'ar' ? 'الهاتف والواتساب' : 'Phone & WhatsApp'}
                    </p>
                    <a
                      href={`tel:${CONTACT_INFO.phoneInternational}`}
                      className="font-mono-tabular bidi-isolate block text-sm font-medium text-[#F5F2EB] hover:text-[#E8C868]"
                      dir="ltr"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
                  aria-label={lang === 'ar' ? 'نسخ رقم الهاتف' : 'Copy phone number'}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#E8C868] transition-colors hover:border-[#D4AF37]/40 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#169351]" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نُسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Madinah Location Row */}
              <div className="flex items-center gap-3 py-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#169351]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#A6A298]">
                    {lang === 'ar' ? 'المقر' : 'Location'}
                  </p>
                  <p className="text-sm font-medium text-[#F5F2EB]">
                    {CONTACT_INFO.location[lang]}
                  </p>
                </div>
              </div>

              {/* Website Row */}
              <div className="flex items-center gap-3 py-4">
                <Globe className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#A6A298]">
                    {lang === 'ar' ? 'الموقع الرسمي' : 'Official Profile'}
                  </p>
                  <a
                    href={CONTACT_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular bidi-isolate text-sm font-medium text-[#E8C868] hover:underline"
                    dir="ltr"
                  >
                    {CONTACT_INFO.websiteDisplay}
                  </a>
                </div>
              </div>

              {/* LinkedIn Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A6A298]">
                      {lang === 'ar' ? 'لينكدإن' : 'LinkedIn'}
                    </p>
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        lang === 'ar'
                          ? 'فتح حساب أحمد الذبياني على لينكدإن'
                          : 'Open Ahmed Al-Dhubyani LinkedIn profile'
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F2EB] transition-colors hover:text-[#E8C868]"
                    >
                      <span>
                        <BidiText
                          text={lang === 'ar' ? 'لينكدإن · LinkedIn' : 'LinkedIn'}
                          lang={lang}
                        />
                      </span>
                      <ExternalArrow className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('linkedin', CONTACT_INFO.linkedinUrl)}
                  aria-label={
                    lang === 'ar' ? 'نسخ رابط لينكدإن' : 'Copy LinkedIn profile link'
                  }
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#E8C868] transition-colors hover:border-[#D4AF37]/40 cursor-pointer"
                >
                  {copiedField === 'linkedin' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#169351]" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نُسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Save Contact (Download vCard .vcf) Button */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#D4AF37]/15 via-[#006C35]/15 to-[#D4AF37]/15 px-5 py-3 text-sm font-bold text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#E8C868] cursor-pointer"
              >
                <UserPlus className="h-4 w-4 shrink-0 text-[#E8C868]" aria-hidden="true" />
                <span>
                  <BidiText
                    text={
                      lang === 'ar'
                        ? 'حفظ جهة الاتصال (بطاقة vCard .vcf)'
                        : 'Save Contact (Download vCard .vcf)'
                    }
                    lang={lang}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="reveal-item lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-editorial text-xl font-bold text-[#F5F2EB] sm:text-2xl">
                {lang === 'ar' ? 'أرسل تفاصيل مشروعك' : 'Direct Project Inquiry'}
              </h3>
              <p className="mt-1.5 text-xs text-[#A6A298] sm:text-sm">
                {lang === 'ar' ? (
                  <>
                    سيتم فتح مسودة البريد الموثقة مباشرة لإرسال طلبك إلى{' '}
                    <bdi dir="ltr" className="font-mono-tabular bidi-isolate text-[#E8C868]">
                      {CONTACT_INFO.email}
                    </bdi>
                  </>
                ) : (
                  'Prepares a structured inquiry directly addressed to ahmed@alzubyani.com'
                )}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold text-[#F5F2EB]"
                  >
                    {CONTACT_CONTENT.form.nameLabel[lang]}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={CONTACT_CONTENT.form.namePlaceholder[lang]}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#060608]/90 px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A6A298]/50 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold text-[#F5F2EB]"
                  >
                    {CONTACT_CONTENT.form.emailLabel[lang]}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={CONTACT_CONTENT.form.emailPlaceholder[lang]}
                    dir="ltr"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#060608]/90 px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A6A298]/50 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold text-[#F5F2EB]"
                >
                  {CONTACT_CONTENT.form.subjectLabel[lang]}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={CONTACT_CONTENT.form.subjectPlaceholder[lang]}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#060608]/90 px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A6A298]/50 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold text-[#F5F2EB]"
                >
                  {CONTACT_CONTENT.form.messageLabel[lang]}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={CONTACT_CONTENT.form.messagePlaceholder[lang]}
                  className="w-full rounded-xl border border-white/15 bg-[#060608]/90 px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#A6A298]/50 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'border-red-500/40 bg-red-950/30 text-red-200'
                      : 'border-[#169351]/40 bg-[#006C35]/15 text-[#E8F5EE]'
                  }`}
                >
                  <BidiText text={feedback.text} lang={lang} />
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#060608] transition-colors hover:bg-[#E8C868] cursor-pointer"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_CONTENT.form.submitBtn[lang]}</span>
                </button>

                <span className="text-xs text-[#A6A298]">
                  {lang === 'ar'
                    ? 'متاح للتعاون داخل المملكة وعالميًا'
                    : 'Available in Saudi Arabia & Worldwide'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
