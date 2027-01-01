import { Language } from '../data/portfolioData';
import { BidiText } from './BidiText';

interface CountersRowProps {
  lang: Language;
}

export function CountersRow({ lang }: CountersRowProps) {
  return (
    <section
      id="counters"
      aria-label={lang === 'ar' ? 'إحصائيات وإنجازات رئيسية' : 'Key achievement counters'}
      className="relative py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.9)] sm:grid-cols-2 lg:grid-cols-4">
          {/* Verified Certificates — Static value */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-[#0F0F16] via-[#0A0A0F] to-[#07070A] px-6 py-6 transition-all duration-200 hover:from-[#151522] hover:to-[#0C0C12]">
            <div className="font-mono-tabular text-2xl font-bold tracking-tight text-[#ECD078] sm:text-3xl">
              <bdi dir="ltr" className="bidi-isolate">
                28
              </bdi>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#F5F2EB]">
              {lang === 'ar' ? 'شهادة ووثيقة معتمدة' : 'Verified Certificates'}
            </p>
            <p className="mt-1 text-xs text-[#A6A298]">
              <BidiText
                text={lang === 'ar' ? 'Google AI ووزارات وتكريمات' : 'Google AI, Ministries & Global'}
                lang={lang}
              />
            </p>
          </div>

          {/* Flagship Apps — Static value */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-[#0F0F16] via-[#0A0A0F] to-[#07070A] px-6 py-6 transition-all duration-200 hover:from-[#151522] hover:to-[#0C0C12]">
            <div className="font-mono-tabular text-2xl font-bold tracking-tight text-[#ECD078] sm:text-3xl">
              <bdi dir="ltr" className="bidi-isolate">
                7
              </bdi>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#F5F2EB]">
              {lang === 'ar' ? 'تطبيقات ومنصات رائدة' : 'Flagship Apps & Platforms'}
            </p>
            <p className="mt-1 text-xs text-[#A6A298]">
              {lang === 'ar' ? 'هندسة وقانون وتجارب تفاعلية' : 'Enterprise, Field, Legal & Game'}
            </p>
          </div>

          {/* NASA Galactic Problem Solver — Text-only achievement */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-[#0F0F16] via-[#0A0A0F] to-[#07070A] px-6 py-6 transition-all duration-200 hover:from-[#151522] hover:to-[#0C0C12]">
            <p className="font-editorial text-xl font-bold leading-snug text-[#ECD078] sm:text-[22px]">
              <bdi dir="ltr" className="bidi-isolate">
                NASA Galactic Problem Solver
              </bdi>
            </p>
            <p className="mt-2 text-xs text-[#A6A298] sm:text-sm">
              {lang === 'ar' ? 'تحدي ناسا لتطبيقات الفضاء' : 'NASA Space Apps Challenge'}
            </p>
          </div>

          {/* Guinness World Records — Text-only achievement */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-[#0F0F16] via-[#0A0A0F] to-[#07070A] px-6 py-6 transition-all duration-200 hover:from-[#151522] hover:to-[#0C0C12]">
            <p className="font-editorial text-xl font-bold leading-snug text-[#ECD078] sm:text-[22px]">
              <bdi dir="ltr" className="bidi-isolate">
                Guinness World Records
              </bdi>
            </p>
            <p className="mt-2 text-xs text-[#A6A298] sm:text-sm">
              {lang === 'ar' ? 'أكبر درس فيديو للذكاء الاصطناعي' : 'Record-Breaking AI Video Lesson'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
