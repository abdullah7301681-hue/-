import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Megaphone,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENTS,
  type AnnouncementCategory,
  type AnnouncementItem,
} from '../data/announcements';
import { CENTER_INFO } from '../data/centerInfo';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';

interface AnnouncementsSectionProps {
  onSelectService: (serviceTitle: string) => void;
  onRequestService: () => void;
}

export function AnnouncementsSection({
  onSelectService,
  onRequestService,
}: AnnouncementsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<AnnouncementCategory>('all');
  const [posterError, setPosterError] = useState(false);

  const visibleAnnouncements =
    activeCategory === 'all'
      ? ANNOUNCEMENTS
      : ANNOUNCEMENTS.filter((item) => item.category === activeCategory);

  const featuredOffer = visibleAnnouncements.find((item) => item.featured);
  const secondaryItems = visibleAnnouncements.filter((item) => !item.featured);

  const renderAction = (item: AnnouncementItem, primary = false) => {
    const baseClasses = primary
      ? 'inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]'
      : 'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--btn-secondary-bg)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--btn-secondary-hover)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]';

    if (item.actionType === 'whatsapp') {
      return (
        <a
          href={buildDirectWhatsAppUrl(item.actionValue)}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.ctaLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
        </a>
      );
    }

    if (item.actionType === 'service' && item.actionValue) {
      return (
        <button
          type="button"
          onClick={() => onSelectService(item.actionValue!)}
          className={baseClasses}
        >
          <span>{item.ctaLabel}</span>
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      );
    }

    return (
      <button type="button" onClick={onRequestService} className={baseClasses}>
        <span>{item.ctaLabel}</span>
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    );
  };

  return (
    <section
      id="announcements"
      aria-labelledby="announcements-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Section Header + Category Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-text)]">
              <Megaphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>لوحة الإعلانات والعروض</span>
            </p>
            <h2
              id="announcements-heading"
              className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl"
            >
              أحدث عروض وتنويهات {CENTER_INFO.brandName}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              تابع العروض الخاصة والإعلانات التقنية المباشرة التي يعلنها المركز في الحديدة – باجل.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الإعلانات والعروض"
            className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
          >
            {ANNOUNCEMENT_CATEGORIES.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex min-h-[40px] items-center justify-center rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Announcements Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Offer Card with Attached Official Poster */}
          {featuredOffer && (
            <article
              className={`overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] ${
                secondaryItems.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              }`}
            >
              <div className="grid h-full grid-cols-1 md:grid-cols-12">
                {/* Official Attached Promotional Portrait (Uncropped Full Frame) */}
                <div className="relative flex items-center justify-center overflow-hidden bg-[#0a1026] p-3 md:col-span-6">
                  {!posterError && featuredOffer.useFounderPoster ? (
                    <img
                      src={MEDIA_ASSETS.founderPromoPortrait}
                      alt="عرض خاص من المبرمج عبدالله الشرقي — شحن عملات لأشهر الألعاب والتطبيقات في مركز الشرق للإكترونيات"
                      onError={() => setPosterError(true)}
                      className="h-auto max-h-[460px] w-full rounded-xl object-contain"
                    />
                  ) : (
                    <div className="flex min-h-[260px] flex-col items-center justify-center p-6 text-center">
                      <Sparkles className="h-10 w-10 text-[var(--accent-text)]" aria-hidden="true" />
                      <p className="mt-3 text-base font-bold text-[var(--text-primary)]">
                        {featuredOffer.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Offer Editorial Content */}
                <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-text)]">
                      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{featuredOffer.badge}</span>
                      <span aria-hidden="true" className="opacity-40">
                        ·
                      </span>
                      <span className="text-[var(--text-muted)]">{CENTER_INFO.programmerTitle}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold leading-snug text-[var(--text-primary)] sm:text-2xl">
                      {featuredOffer.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {featuredOffer.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
                      {featuredOffer.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    {renderAction(featuredOffer, true)}
                    <button
                      type="button"
                      onClick={onRequestService}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--btn-secondary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-secondary-hover)] whitespace-nowrap cursor-pointer"
                    >
                      <span>طلب عبر النموذج</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Announcements Stack */}
          {secondaryItems.length > 0 && (
            <div
              className={`flex flex-col gap-6 ${
                featuredOffer ? 'lg:col-span-5' : 'lg:col-span-12 md:grid md:grid-cols-2'
              }`}
            >
              {secondaryItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-1 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-accent)]"
                >
                  <div>
                    <span className="text-xs font-bold text-[var(--accent-text)]">
                      {item.badge}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    {renderAction(item, false)}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
