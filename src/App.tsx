import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services, { type ServiceName } from './components/Services';
import ProcessSection from './components/ProcessSection';
import FaqSection from './components/FaqSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceName | '일반 상담'>(
    '상속세 신고 및 절세 자문'
  );

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (service: ServiceName) => {
    setSelectedService(service);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header onNavigateContact={scrollToContact} />
      <main className="flex-1">
        <Hero onNavigateContact={scrollToContact} />
        <About />
        <Services onSelectService={handleSelectService} />
        <ProcessSection onNavigateContact={scrollToContact} />
        <FaqSection />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
