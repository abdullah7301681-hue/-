import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[var(--accent-text)]">إجابات واضحة ومباشرة</p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              الأسئلة الشائعة
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              أبرز الاستفسارات حول آلية طلب الخدمة، سياسة الخصوصية والصلاحيات القانونية، وتثبيت
              التطبيق على هاتفك.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="px-5 sm:px-6">
                    <h3>
                      <button
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-right text-base font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] rounded-lg"
                      >
                        <span className="flex items-start gap-3">
                          <span className="font-mono tabular-nums text-xs font-semibold text-[var(--accent-text)] pt-1">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{item.question}</span>
                        </span>
                        {isOpen ? (
                          <ChevronUp
                            className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDown
                            className="h-5 w-5 shrink-0 text-[var(--text-muted)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-label={item.question}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
