import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpCircle,
  ChevronDown,
  ChevronUp,
  CircuitBoard,
  Compass,
  Cpu,
  HardDriveDownload,
  Layers,
  LockOpen,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wifi,
  Wrench,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceIconKey,
} from '../data/services';
import { filterServices } from '../utils/serviceOrder';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function renderServiceIcon(iconKey: ServiceIconKey) {
  const props = { className: 'h-5 w-5 text-[var(--accent-text)]', 'aria-hidden': true as const };

  switch (iconKey) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'lock-open':
      return <LockOpen {...props} />;
    case 'hard-drive-download':
      return <HardDriveDownload {...props} />;
    case 'settings':
      return <Settings {...props} />;
    case 'refresh-cw':
      return <RefreshCw {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'circuit-board':
      return <CircuitBoard {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'arrow-up-circle':
      return <ArrowUpCircle {...props} />;
    case 'wifi':
      return <Wifi {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const visibleServices = useMemo(
    () => filterServices(SERVICES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const toggleDetails = (serviceId: string) => {
    setExpandedServiceId((current) => (current === serviceId ? null : serviceId));
  };

  return (
    <section
      id="services"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent-text)]">منظومة خدمات متكاملة</p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              خدمات مركز الشرق لصيانة وبرمجة الهواتف
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              تغطي خدماتنا الأربع عشرة احتياجات البرمجة، تفليش الأنظمة، معالجة أعطال الإقلاع
              والشبكة، والصيانة المتقدمة لمختلف الموديلات. يمكنك استعراض تفاصيل كل خدمة أو اختيارها
              مباشرة في نموذج الطلب.
            </p>
          </div>

          {/* Search Filter Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="service-search-input" className="sr-only">
              ابحث في الخدمات
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="service-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن خدمة (مثال: FRP، Bootloop...)"
                className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] py-2.5 pl-4 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs + Dynamic Result Count */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[var(--border-subtle)] py-4 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="تصنيفات الخدمات"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                      : 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--btn-secondary-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[var(--text-muted)] tabular-nums" data-testid="services-count">
            عرض <span className="font-bold text-[var(--text-primary)]">{visibleServices.length}</span>{' '}
            من <span>{SERVICES.length}</span> خدمة
          </p>
        </div>

        {/* Services Grid */}
        {visibleServices.length > 0 ? (
          <div
            data-testid="services-grid"
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service) => {
              const isExpanded = expandedServiceId === service.id;
              const detailsPanelId = `service-details-${service.id}`;

              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <div>
                    {/* Card Top Row: Icon + Quiet Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft-bg)] transition-colors duration-200 group-hover:border-[var(--border-strong)]">
                        {renderServiceIcon(service.icon)}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-[var(--text-secondary)]">
                          {service.indexLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.description}
                    </p>

                    {/* Expandable Service Details */}
                    {isExpanded && (
                      <div
                        id={detailsPanelId}
                        role="region"
                        aria-label={`تفاصيل خدمة ${service.title}`}
                        className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <p>
                          <span className="font-bold text-[var(--text-primary)]">
                            متى تحتاجها:{' '}
                          </span>
                          {service.details.whenNeeded}
                        </p>
                        <p>
                          <span className="font-bold text-[var(--text-primary)]">
                            قبل التنفيذ:{' '}
                          </span>
                          {service.details.preparation}
                        </p>
                        {service.details.legalNote && (
                          <p className="font-medium text-[var(--accent-text)]">
                            تنبيه مهم: {service.details.legalNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs text-[var(--text-muted)]">{service.scope}</p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        aria-label={`طلب خدمة ${service.title}`}
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[var(--accent-text)] transition-colors duration-150 hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        <span>طلب هذه الخدمة</span>
                        <ArrowLeft
                          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleDetails(service.id)}
                        aria-expanded={isExpanded}
                        aria-controls={detailsPanelId}
                        aria-label={`${isExpanded ? 'إخفاء' : 'عرض'} تفاصيل خدمة ${service.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--btn-secondary-hover)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                      >
                        <span>{isExpanded ? 'إخفاء التفاصيل' : 'تفاصيل مفيدة'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            data-testid="services-empty-state"
            className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-14 text-center"
          >
            <p className="text-lg font-bold text-[var(--text-primary)]">
              لم يتم العثور على خدمة مطابقة لبحثك
            </p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              جرب البحث بكلمة أخرى أو استعرض جميع خدمات مركز الشرق المتاحة.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
            >
              عرض جميع الخدمات
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
