import { useState } from 'react';
import { ArrowLeft, Cpu, MessageCircle } from 'lucide-react';
import { CENTER_INFO, MEDIA_ASSETS } from '../data/centerInfo';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';

interface HeroSectionProps {
  onRequestService: () => void;
}

export function HeroSection({ onRequestService }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildDirectWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#06080D]"
    >
      {/* Subtle architectural radial glow — disciplined royal blue depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 h-[420px] w-[560px] rounded-full bg-[#1D4ED8]/15 blur-[130px]"
      />

      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-20">
        {/* Balanced 2-Column Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Proposition Column */}
          <div className="animate-fade-up flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#60A5FA]">
              الحديدة – باجل · بإشراف المبرمج {CENTER_INFO.programmer}
            </p>

            <h1 className="mt-4 text-balance text-3xl font-extrabold leading-[1.22] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {CENTER_INFO.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {CENTER_INFO.heroDescription}
            </p>

            {/* Primary & Secondary Action Pair */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestService}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080D]"
              >
                <span>اطلب الخدمة الآن</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:border-[#3B82F6]/60 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <MessageCircle className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>

            {/* Quiet Unboxed Contact Metadata */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span>
                اتصال مباشر:{' '}
                <a
                  href={CENTER_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono tabular-nums font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>
                واتساب:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono tabular-nums font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  {CENTER_INFO.whatsappDisplay}
                </a>
              </span>
            </div>
          </div>

          {/* Dominant Visual Focal Carrier */}
          <div className="animate-fade-up-delayed lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#0C101A]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.heroLab}
                  alt="مختبر مركز الشرق الحديث لصيانة وبرمجة الهواتف الذكية بأحدث أدوات التشخيص والبرمجة"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0A1224] to-[#06080D] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#3B82F6]" aria-hidden="true" />
                  <p className="mt-4 text-lg font-bold text-white">{CENTER_INFO.fullName}</p>
                  <p className="mt-1 text-sm text-slate-400">{CENTER_INFO.location}</p>
                </div>
              )}

              {/* Subtle bottom scrim for visual depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-xs text-slate-200">
                <span className="font-medium">مختبر برمجة وصيانة متكامل</span>
                <span className="text-slate-300">محطة الحاشدي جوار سلام – باجل</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Proof Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold text-white sm:text-3xl">14+</p>
            <p className="mt-1 text-sm text-slate-400">خدمة متخصصة في البرمجة والصيانة</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold text-white sm:text-3xl">12</p>
            <p className="mt-1 text-sm text-slate-400">علامة تجارية عالمية مدعومة</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white sm:text-3xl">ADB · Fastboot</p>
            <p className="mt-1 text-sm text-slate-400">أدوات برمجية وتشخيصية حديثة</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white sm:text-3xl">دعم مباشر</p>
            <p className="mt-1 text-sm text-slate-400">متابعة فنية بإشراف عبدالله الشرقي</p>
          </div>
        </div>
      </div>
    </section>
  );
}
