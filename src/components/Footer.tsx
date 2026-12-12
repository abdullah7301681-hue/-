import { useEffect, useState } from 'react';
import { Lock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { CENTER_INFO, FOOTER_EXTRA_LINKS } from '../data/centerInfo';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const whatsappUrl = buildDirectWhatsAppUrl();
  const [adminInfoOpen, setAdminInfoOpen] = useState(false);

  useEffect(() => {
    if (!adminInfoOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAdminInfoOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [adminInfoOpen]);

  return (
    <footer className="bg-[var(--bg-footer)] text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-14 sm:px-8 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="العودة إلى أعلى الصفحة" className="inline-flex">
              <BrandLogo size="md" showSubtitle />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {CENTER_INFO.footerDescription}
            </p>
            <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
              {CENTER_INFO.programmerTitle}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">روابط سريعة</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_EXTRA_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">بيانات التواصل</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--text-muted)]">اتصال:</span>
                <a
                  href={CENTER_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--text-muted)]">واتساب:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {CENTER_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--text-muted)]">البريد:</span>
                <a
                  href={CENTER_INFO.emailHref}
                  dir="ltr"
                  className="break-all font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {CENTER_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed text-[var(--text-muted)]">
                  {CENTER_INFO.location}.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Rights, Owner Email & Transparent Admin Security Notice Trigger */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="font-medium text-[var(--text-secondary)]">{CENTER_INFO.copyright}</p>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <a
              href={CENTER_INFO.emailHref}
              dir="ltr"
              data-testid="footer-copyright-email"
              className="font-mono font-semibold text-[var(--accent-text)] underline-offset-4 hover:underline"
            >
              {CENTER_INFO.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span>{CENTER_INFO.fullName}</span>
            <button
              type="button"
              onClick={() => setAdminInfoOpen(true)}
              data-testid="admin-security-info-button"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
            >
              <Lock className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
              <span>إدارة المحتوى</span>
            </button>
          </div>
        </div>
      </div>

      {/* Honest Admin Security Requirements Modal (No Unprotected Local Admin Panel) */}
      {adminInfoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-security-title"
          data-testid="admin-security-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAdminInfoOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft-bg)] text-[var(--accent-text)]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="admin-security-title"
                    className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]"
                  >
                    حالة لوحة الإدارة وحماية المحتوى
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    حماية المحتوى مفعّلة — التعديل العام للزوار معطّل
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAdminInfoOpen(false)}
                aria-label="إغلاق نافذة معلومات الإدارة"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                حفاظاً على أمان الموقع، لا يتم تقديم لوحة تعديل غير محمية أو تعديلات محلية داخل
                المتصفح (<span dir="ltr" className="font-mono text-xs">localStorage</span>) كإدارة
                عامة، ولا توجد أي كلمات مرور أو أسرار مخزنة داخل شيفرة الموقع.
              </p>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-4 text-xs sm:text-sm space-y-2">
                <p className="font-bold text-[var(--text-primary)]">
                  المتطلبات اللازمة لتفعيل التعديل المباشر لجميع الزوار من داخل الموقع:
                </p>
                <ul className="list-disc space-y-1.5 pr-5 text-[var(--text-secondary)]">
                  <li>
                    تفعيل تسجيل دخول آمن عبر <span className="font-semibold">Firebase Authentication</span>{' '}
                    بحصر الصلاحية ببريد المالك (<span dir="ltr" className="font-mono">{CENTER_INFO.email}</span>).
                  </li>
                  <li>
                    تفعيل قاعدة بيانات سحابية (<span className="font-semibold">Cloud Firestore</span>) مع
                    قواعد أمان تمنع أي زائر من الكتابة أو التعديل وتسمح بالقراءة فقط.
                  </li>
                </ul>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                حالياً جميع النصوص والإعلانات والخدمات والأسئلة الشائعة مفصولة في ملفات بيانات منظمة
                داخل مجلد <span dir="ltr" className="font-mono">src/data/</span> لسهولة التحديث الآمن.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setAdminInfoOpen(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-bold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                حسناً، فهمت
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
