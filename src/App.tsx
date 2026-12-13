import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FleetSection } from './components/FleetSection';
import { RoutesSection } from './components/RoutesSection';
import { ServicesAndAppSection } from './components/ServicesAndAppSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { TravelAssistant } from './components/TravelAssistant';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FleetSection />
        <RoutesSection />
        <ServicesAndAppSection />
        <ContactSection />
        <FaqSection />
      </main>
      <Footer />
      <TravelAssistant />
    </div>
  );
}
