import { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BrandsSection } from './components/BrandsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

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
      setSelectedService(serviceTitle);
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  const handleSelectBrand = useCallback(
    (brandName: string) => {
      setSelectedBrand(brandName);
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#06080D] text-[#F8FAFC]">
      <Navbar onRequestService={scrollToContactForm} />

      <main>
        <HeroSection onRequestService={scrollToContactForm} />
        <ServicesSection onSelectService={handleSelectService} />
        <BrandsSection selectedBrand={selectedBrand} onSelectBrand={handleSelectBrand} />
        <WhyChooseUsSection />
        <ContactSection
          preselectedService={selectedService}
          preselectedBrand={selectedBrand}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
