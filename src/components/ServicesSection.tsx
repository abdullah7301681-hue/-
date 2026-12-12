import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpCircle,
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
  const props = { className: 'h-5 w-5 text-[#60A5FA]', 'aria-hidden': true as const };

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

  const visibleServices = useMemo(
    () => filterServices(SERVICES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <section id="services" className="border-b border-white/10 bg-[#080B12] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA]">منظومة خدمات متكاملة</p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              خدمات مركز الشرق لصيانة وبرمجة الهواتف
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              تغطي خدماتنا كافة احتياجات البرمجة، تفليش الأنظمة، معالجة أعطال الإقلاع والشبكة،
              والصيانة المتقدمة لمختلف الموديلات بأعلى معايير الدقة والأمان.
            </p>
          </div>

          {/* Search Filter Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="service-search-input" className="sr-only">
              ابحث في الخدمات
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="service-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن خدمة (مثال: FRP، Bootloop...)"
                className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#0D121F] py-2.5 pl-4 pr-10 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs + Dynamic Result Count */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-white/10 py-4 md:flex-row md:items-center">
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
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-400 tabular-nums" data-testid="services-count">
            عرض <span className="font-semibold text-white">{visibleServices.length}</span> من{' '}
            <span>{SERVICES.length}</span> خدمة
          </p>
        </div>

        {/* Services Grid */}
        {visibleServices.length > 0 ? (
          <div
            data-testid="services-grid"
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D121E] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/50 hover:bg-[#101727]"
              >
                <div>
                  {/* Card Top Row: Icon + Quiet Unboxed Metadata */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#1E3A8A]/20 transition-colors duration-200 group-hover:border-[#3B82F6]/60 group-hover:bg-[#2563EB]/25">
                      {renderServiceIcon(service.icon)}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {service.indexLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/8 pt-4">
                  <p className="text-xs text-slate-400">{service.scope}</p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`طلب خدمة ${service.title}`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#60A5FA] transition-colors duration-150 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:underline"
                  >
                    <span>طلب هذه الخدمة</span>
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0D121E] px-6 py-14 text-center">
            <p className="text-lg font-bold text-white">لم يتم العثور على خدمة مطابقة لبحثك</p>
            <p className="mt-2 text-sm text-slate-400">
              جرب البحث بكلمة أخرى أو استعرض جميع خدمات مركز الشرق المتاحة.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              عرض جميع الخدمات
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
