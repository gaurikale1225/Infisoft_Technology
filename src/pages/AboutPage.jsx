import React from 'react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import AboutSection from '../components/AboutSection';
import WhyChooseSection from '../components/WhyChooseSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import CtaSection from '../components/CtaSection';

export default function AboutPage() {
  useDocumentMeta(
    'About Us | Infisoft Technologies - Pune & Mumbai IT Solutions Company',
    'Learn about Infisoft Technologies, headquartered in Pune with an office in Mumbai, delivering customized software, web, and mobile solutions.'
  );

  return (
    <>
      <section className="inner-page-hero">
        <div className="container">
          <span className="section-eyebrow">ABOUT INFOSOFT</span>
          <h1 className="mb-3">Technology That Moves Your Business Forward.</h1>
          <p
            className="mb-0"
            style={{ color: 'rgba(250, 247, 240, 0.88)', maxWidth: '640px' }}
          >
            Headquartered in Pune with a regional presence in Mumbai, we turn
            business requirements into practical, reliable digital experiences.
          </p>
        </div>
      </section>

      <AboutSection />
      <WhyChooseSection />
      <CapabilitiesSection />
      <CtaSection />
    </>
  );
}
