/**
 * Page principale de l'application vitrine
 */
import { useState } from 'react';
import Navigation from '../components/Navigation';
import HomeSection from '../sections/HomeSection';
import AboutSection from '../sections/AboutSection';
import ActionsSection from '../sections/ActionsSection';
import ServicesSection from '../sections/ServicesSection';
import ImpactSection from '../sections/ImpactSection';
import ContactSection from '../sections/ContactSection';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection onNavigate={setActiveSection} />;
      case 'about':
        return <AboutSection />;
      case 'actions':
        return <ActionsSection />;
      case 'services':
        return <ServicesSection />;
      case 'impact':
        return <ImpactSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <main>
        {renderSection()}
      </main>
    </div>
  );
}
