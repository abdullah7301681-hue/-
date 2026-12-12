import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { ServicesSection } from './components/ServicesSection';
import { BrandsSection } from './components/BrandsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection, type SelectionToken } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingUtilities } from './components/FloatingUtilities';
import {
  applyThemeToDocument,
  getSavedTheme,
  saveTheme,
  type ThemeId,
} from './utils/theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() =>
    getSavedTheme(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const [selectedServiceToken, setSelectedServiceToken] = useState<SelectionToken>({
    value: '',
    seq: 0,
  });
  const [selectedBrandToken, setSelectedBrandToken] = useState<SelectionToken>({
    value: '',
    seq: 0,
  });
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
    saveTheme(theme, typeof window !== 'undefined' ? window.localStorage : null);
  }, [theme]);

  const scrollToContactForm = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedServiceToken((prev) => ({ value: serviceTitle, seq: prev.seq + 1 }));
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  const handleSelectBrand = useCallback(
    (brandName: string) => {
      setSelectedBrandToken((prev) => ({ value: brandName, seq: prev.seq + 1 }));
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar
        onRequestService={scrollToContactForm}
        currentTheme={theme}
        onChangeTheme={setTheme}
      />

      <main>
        <HeroSection
          onRequestService={scrollToContactForm}
          currentTheme={theme}
          onChangeTheme={setTheme}
        />
        <AnnouncementsSection
          onSelectService={handleSelectService}
          onRequestService={scrollToContactForm}
        />
        <ServicesSection onSelectService={handleSelectService} />
        <BrandsSection
          selectedBrand={selectedBrandToken.value}
          onSelectBrand={handleSelectBrand}
        />
        <WhyChooseUsSection />
        <FaqSection />
        <ContactSection
          selectedServiceToken={selectedServiceToken}
          selectedBrandToken={selectedBrandToken}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
      <FloatingUtilities />
    </div>
  );
}
