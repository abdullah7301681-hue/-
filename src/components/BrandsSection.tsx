import { SUPPORTED_BRANDS, type BrandItem } from '../data/centerInfo';

interface BrandsSectionProps {
  selectedBrand: string;
  onSelectBrand: (brandName: string) => void;
}

function BrandWordmarkSvg({ brand }: { brand: BrandItem }) {
  switch (brand.id) {
    case 'samsung':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="2.4"
          >
            SAMSUNG
          </text>
        </svg>
      );
    case 'xiaomi':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <rect
            x="16"
            y="5"
            width="22"
            height="22"
            rx="6"
            fill="none"
            stroke="var(--accent-text)"
            strokeWidth="1.8"
          />
          <path
            d="M22 21V12.5H28.5C30 12.5 31 13.5 31 15V21M26.5 16V21M33.5 12.5V21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="84"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="1.2"
          >
            xiaomi
          </text>
        </svg>
      );
    case 'redmi':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="19"
            letterSpacing="1.6"
          >
            Redmi
          </text>
        </svg>
      );
    case 'poco':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="23"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="3"
          >
            POCO
          </text>
        </svg>
      );
    case 'huawei':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <path
            d="M24 22C20 18 18 14 20 10C22 13 24 17 25 22M26 22C26 16 26.5 11 28 8C29.5 11 30 16 30 22M31 22C32 17 34 13 36 10C38 14 36 18 32 22"
            stroke="var(--accent-text)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <text
            x="86"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="2"
          >
            HUAWEI
          </text>
        </svg>
      );
    case 'oppo':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="20"
            letterSpacing="2.8"
          >
            oppo
          </text>
        </svg>
      );
    case 'vivo':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="21"
            letterSpacing="2"
          >
            vivo
          </text>
        </svg>
      );
    case 'realme':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="19"
            letterSpacing="1.2"
          >
            realme
          </text>
        </svg>
      );
    case 'motorola':
      return (
        <svg viewBox="0 0 148 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <circle cx="22" cy="16" r="10" fill="none" stroke="var(--accent-text)" strokeWidth="1.6" />
          <path
            d="M16.5 21L20 11.5L22 16.5L24 11.5L27.5 21"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="88"
            y="21"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="600"
            fontSize="15"
            letterSpacing="0.8"
          >
            motorola
          </text>
        </svg>
      );
    case 'tecno':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="2.6"
          >
            TECNO
          </text>
        </svg>
      );
    case 'infinix':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="19"
            letterSpacing="1.4"
          >
            Infinix
          </text>
        </svg>
      );
    case 'nokia':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto text-[var(--text-primary)]" aria-hidden="true">
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="3.4"
          >
            NOKIA
          </text>
        </svg>
      );
    default:
      return <span className="text-lg font-bold text-[var(--text-primary)]">{brand.name}</span>;
  }
}

export function BrandsSection({ selectedBrand, onSelectBrand }: BrandsSectionProps) {
  return (
    <section
      id="brands"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent-text)]">
              تغطية شاملة للموديلات العالمية
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              الأجهزة والشركات المدعومة
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              ندعم برمجة وصيانة أبرز شركات الهواتف الذكية بأدوات رسمية ومحدثة. اختر نوع جهازك
              للانتقال مباشرة إلى نموذج طلب الخدمة.
            </p>
          </div>

          <p className="text-sm text-[var(--text-muted)]">
            <span className="font-mono tabular-nums font-bold text-[var(--text-primary)]">12</span>{' '}
            شركة عالمية مدعومة
          </p>
        </div>

        <div
          data-testid="brands-grid"
          className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
        >
          {SUPPORTED_BRANDS.map((brand) => {
            const isSelected = selectedBrand === brand.name;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectBrand(brand.name)}
                aria-label={`اختيار أجهزة ${brand.name} (${brand.arabicLabel}) لطلب الخدمة`}
                aria-pressed={isSelected}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-5 sm:p-6 text-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft-bg)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <div className="flex h-10 items-center justify-center opacity-90 transition-opacity group-hover:opacity-100">
                  <BrandWordmarkSvg brand={brand} />
                </div>

                <span className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  {brand.arabicLabel}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {brand.specialty}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
