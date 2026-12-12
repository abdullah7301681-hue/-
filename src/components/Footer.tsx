import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CENTER_INFO, FOOTER_EXTRA_LINKS } from '../data/centerInfo';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const whatsappUrl = buildDirectWhatsAppUrl();

  return (
    <footer className="bg-[var(--bg-footer)] text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-14 sm:px-8 sm:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="العودة إلى أعلى الصفحة" className="inline-flex">
              <BrandLogo size="md" />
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>{CENTER_INFO.copyright}</p>
          <p>{CENTER_INFO.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
