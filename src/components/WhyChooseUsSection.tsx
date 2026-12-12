import { useState } from 'react';
import { CheckCircle2, Cpu } from 'lucide-react';
import { CENTER_INFO, MEDIA_ASSETS, WHY_CHOOSE_US } from '../data/centerInfo';

export function WhyChooseUsSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="border-b border-white/10 bg-[#080B12] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Pillars Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#60A5FA]">من نحن · معايير الدقة والثقة</p>
              <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                لماذا تختار مركز الشرق؟
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                في {CENTER_INFO.brandName} بإشراف {CENTER_INFO.programmerTitle} نجمع بين الخبرة
                العملية العميقة وأحدث الأدوات البرمجية لنقدم لك خدمة موثوقة تحافظ على سلامة جهازك
                وبياناتك.
              </p>
            </div>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.index}
                  className="flex items-start gap-4 py-5 transition-colors duration-150 hover:bg-white/[0.02]"
                >
                  <span className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-[#60A5FA]">
                    {item.index}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-white sm:text-lg">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Precision Hardware Visual & Standards Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative flex-1 min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D121F]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.precisionDiagnostics}
                  alt="مجهر فحص الدوائر الإلكترونية الدقيقة ومعالجات الهواتف الذكية في مركز الشرق"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#06080D] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#3B82F6]" aria-hidden="true" />
                  <p className="mt-4 text-base font-bold text-white">تشخيص دقيق لمكونات الهاتف</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-5 py-4">
                <p className="text-sm font-semibold text-white">فحص وتشخيص بمعايير هندسية</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  أجهزة قياس دقيقة وبرامج معتمدة لضمان أعلى جودة للعمل
                </p>
              </div>
            </div>

            {/* Commitment Block */}
            <div className="rounded-2xl border border-white/10 bg-[#0C111E] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-white">التزام بالخصوصية والصلاحيات القانونية</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    نحرص على حماية خصوصية ملفات العملاء وننفذ جميع خدمات فك القفل والبرمجة وفق
                    الضوابط القانونية والتحقق من ملكية الجهاز.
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
