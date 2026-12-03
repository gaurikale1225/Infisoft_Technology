import React from 'react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseSection from '../components/WhyChooseSection';
import IndustriesSection from '../components/IndustriesSection';
import ProcessSection from '../components/ProcessSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaSection from '../components/CtaSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  useDocumentMeta(
    'Infisoft Technologies | Software, Web & Mobile App Development in Pune & Mumbai',
    'Infisoft Technologies is a Pune and Mumbai based software development and IT solutions company delivering custom software, websites, mobile apps, billing, MLM, and school management solutions.'
  );

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection showViewAll />
      <WhyChooseSection />
      <IndustriesSection />
      <ProcessSection />
      <CapabilitiesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
