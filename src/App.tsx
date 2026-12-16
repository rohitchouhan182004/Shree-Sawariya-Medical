import { useState } from 'react';
import { TopBarAndNav } from './components/TopBarAndNav';
import { HeroSection } from './components/HeroSection';
import { MedicineDiscoverySection } from './components/MedicineDiscoverySection';
import { PrescriptionSection } from './components/PrescriptionSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleHeroSearchSubmit = () => {
    const target = document.getElementById('medicine-search');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20201E]">
      <TopBarAndNav />
      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleHeroSearchSubmit}
        />
        <MedicineDiscoverySection
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
        />
        <PrescriptionSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
