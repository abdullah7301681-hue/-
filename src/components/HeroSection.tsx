import { useState } from 'react';
import { ArrowLeft, Cpu, MessageCircle, Phone } from 'lucide-react';
import { CENTER_INFO } from '../data/centerInfo';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';
import type { ThemeId } from '../utils/theme';
import { ThemeSwitcher } from './ThemeSwitcher';

interface HeroSectionProps {
  onRequestService: () => void;
  currentTheme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
}

export function HeroSection({
  onRequestService,
  currentTheme,
  onChangeTheme,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildDirectWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      {/* Subtle architectural ambient radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-1/4 h-[380px] w-[520px] rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--bg-hero-glow)' }}
      />

      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-12">
        {/* Top Utility Strip: Location Marker + 3 Royal Themes Switcher */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-center">
          <p className="text-sm font-medium text-[var(--accent-text)]">
            الحديدة – باجل · بإشراف {CENTER_INFO.programmerTitle}
          </p>
          <ThemeSwitcher currentTheme={currentTheme} onChangeTheme={onChangeTheme} />
        </div>

        {/* Balanced 2-Column Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Proposition Column */}
          <div className="animate-fade-up flex flex-col justify-center lg:col-span-6">
            <h1 className="text-balance text-3xl font-extrabold leading-[1.24] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.8rem]">
              {CENTER_INFO.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {CENTER_INFO.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestService}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-base font-bold text-[var(--accent-on-primary)] transition-all duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>اطلب الخدمة الآن</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[var(--border-accent)] bg-[var(--btn-secondary-bg)] px-6 py-3 text-base font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--btn-secondary-hover)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>

            {/* Quiet Unboxed Contact Metadata */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                <span>اتصال مباشر:</span>
                <a
                  href={CENTER_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle
                  className="h-3.5 w-3.5 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span>واتساب:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {CENTER_INFO.whatsappDisplay}
                </a>
              </span>
            </div>
          </div>

          {/* Dominant Visual Focal Carrier */}
          <div className="animate-fade-up-delayed lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.heroLab}
                  alt="مختبر مركز الشرق الحديث لصيانة وبرمجة الهواتف الذكية بأحدث أدوات التشخيص والبرمجة"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-[var(--bg-surface)] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[var(--accent-text)]" aria-hidden="true" />
                  <p className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {CENTER_INFO.fullName}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{CENTER_INFO.location}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4 text-xs text-slate-100">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={MEDIA_ASSETS.officialLogo}
                    alt="الشعار الرسمي لمركز الشرق للإكترونيات"
                    className="h-11 w-11 shrink-0 rounded-full border border-[var(--border-strong)] bg-[#141414] object-cover shadow-lg"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-bold text-white">{CENTER_INFO.brandName}</p>
                    <p className="truncate text-slate-200">{CENTER_INFO.location}</p>
                  </div>
                </div>
                <span className="hidden sm:inline font-semibold text-amber-300 shrink-0">
                  3G · 4G · Android
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Proof Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              14
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              خدمة متخصصة في البرمجة والصيانة
            </p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              12
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">علامة تجارية عالمية مدعومة</p>
          </div>
          <div>
            <p className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              ADB · Fastboot
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">أدوات برمجية وتشخيصية حديثة</p>
          </div>
          <div>
            <p className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">دعم مباشر</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              بإشراف المبرمج {CENTER_INFO.programmer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
