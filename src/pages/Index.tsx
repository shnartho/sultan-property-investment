import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ClientCountriesStrip from '@/components/ClientCountriesStrip';
import ServicesSection from '@/components/ServicesSection';
import LeaseDealSection from '@/components/LeaseDealSection';
import ConsultantSection from '@/components/ConsultantSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import PropertiesSection from '@/components/PropertiesSection';
import AboutSection from '@/components/AboutSection';
import TeamSection from '@/components/TeamSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ClientCountriesStrip />
        <ServicesSection />
        <LeaseDealSection />
        <ConsultantSection />
        <HowItWorksSection />
        <PropertiesSection />
        <AboutSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
