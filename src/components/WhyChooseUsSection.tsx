import { useState } from 'react';
import { CheckCircle2, Cpu } from 'lucide-react';
import { CENTER_INFO, WHY_CHOOSE_US } from '../data/centerInfo';
import { MEDIA_ASSETS } from '../data/mediaAssets';

export function WhyChooseUsSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Pillars Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[var(--accent-text)]">
                من نحن · معايير الدقة والثقة
              </p>
              <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                لماذا تختار مركز الشرق؟
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                في {CENTER_INFO.brandName} بإشراف {CENTER_INFO.programmerTitle} نجمع بين الخبرة
                العملية العميقة وأحدث الأدوات البرمجية لتقديم خدمة دقيقة تحافظ على سلامة جهازك
                وخصوصية بياناتك.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.index}
                  className="flex items-start gap-4 py-5 transition-colors duration-150"
                >
                  <span className="mt-0.5 font-mono tabular-nums text-sm font-bold text-[var(--accent-text)]">
                    {item.index}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Emblem, Precision Visual & Ownership Policy Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Official Center Identity Strip */}
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-5">
              <img
                src={MEDIA_ASSETS.officialLogo}
                alt="شعار مركز الشرق للإكترونيات الرسمي"
                className="h-16 w-16 shrink-0 rounded-full border-2 border-[var(--border-strong)] bg-[#141414] object-cover shadow-md"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--accent-text)]">الهوية الرسمية للمركز</p>
                <h3 className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">
                  {CENTER_INFO.brandName}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {CENTER_INFO.programmerTitle} · {CENTER_INFO.location}
                </p>
              </div>
            </div>

            <div className="relative flex-1 min-h-[260px] overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.precisionDiagnostics}
                  alt="مجهر فحص الدوائر الإلكترونية الدقيقة ومعالجات الهواتف الذكية في مركز الشرق للإكترونيات"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[var(--bg-surface)] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[var(--accent-text)]" aria-hidden="true" />
                  <p className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    تشخيص دقيق لمكونات الهاتف
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-5 py-4">
                <p className="text-sm font-semibold text-white">فحص وتشخيص بمعايير هندسية</p>
                <p className="mt-0.5 text-xs text-slate-200">
                  برمجة، تعريب، فك شفرات، وتفعيل شبكات 3G &amp; 4G لمختلف الموديلات
                </p>
              </div>
            </div>

            {/* Ownership & Official Account Recovery Policy */}
            <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    سياسة الخصوصية والصلاحيات القانونية
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    تقتصر خدمات الحماية وفك القفل لدينا على الأجهزة التي يملكها العميل أو لديه تفويض
                    قانوني بشأنها، ونوجّه دائماً لاستعادة الحسابات عبر القنوات الرسمية للشركات
                    المصنّعة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
