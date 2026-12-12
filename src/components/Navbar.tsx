import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/centerInfo';
import type { ThemeId } from '../utils/theme';
import { BrandLogo } from './BrandLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  onRequestService: () => void;
  currentTheme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
}

export function Navbar({
  onRequestService,
  currentTheme,
  onChangeTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleRequestClick = () => {
    setMobileMenuOpen(false);
    onRequestService();
  };

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
          aria-label="مركز الشرق - الصفحة الرئيسية"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="relative py-1 text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-[var(--accent-primary)] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[var(--text-primary)] focus-visible:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleRequestClick}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-bold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
          >
            اطلب الخدمة الآن
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--btn-secondary-bg)] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--btn-secondary-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة الرئيسية' : 'فتح القائمة الرئيسية'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pb-6 pt-4 shadow-2xl"
        >
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--btn-secondary-hover)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#faq"
              onClick={handleMobileLinkClick}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--btn-secondary-hover)]"
            >
              الأسئلة الشائعة
            </a>
          </nav>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-4 space-y-3">
            <ThemeSwitcher
              currentTheme={currentTheme}
              onChangeTheme={onChangeTheme}
              compact
            />
            <button
              type="button"
              onClick={handleRequestClick}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-bold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] cursor-pointer"
            >
              اطلب الخدمة الآن
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
