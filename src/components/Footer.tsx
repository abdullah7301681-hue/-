import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CENTER_INFO, NAV_LINKS } from '../data/centerInfo';
import { buildDirectWhatsAppUrl } from '../utils/serviceOrder';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const whatsappUrl = buildDirectWhatsAppUrl();

  return (
    <footer className="bg-[#05070B] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="العودة إلى أعلى الصفحة" className="inline-flex">
              <BrandLogo size="md" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {CENTER_INFO.footerDescription}
            </p>
            <p className="mt-3 text-sm font-medium text-slate-300">
              {CENTER_INFO.programmerTitle}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-white">روابط سريعة</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-white">بيانات التواصل</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span className="text-slate-400">اتصال:</span>
                <a
                  href={CENTER_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono tabular-nums font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span className="text-slate-400">واتساب:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono tabular-nums font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  {CENTER_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span className="leading-relaxed text-slate-400">{CENTER_INFO.location}.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>{CENTER_INFO.copyright}</p>
          <p>{CENTER_INFO.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
