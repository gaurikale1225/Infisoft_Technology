import React from 'react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import PortfolioSection from '../components/PortfolioSection';
import CtaSection from '../components/CtaSection';

export default function WorksPage() {
  useDocumentMeta(
    'Our Works | Infisoft Technologies Portfolio',
    'Explore selected websites, mobile applications, and business software solutions crafted by Infisoft Technologies.'
  );

  return (
    <>
      <section className="inner-page-hero">
        <div className="container">
          <span className="section-eyebrow">PORTFOLIO</span>
          <h1 className="mb-3">Some of Our Recent Work.</h1>
          <p
            className="mb-0"
            style={{ color: 'rgba(250, 247, 240, 0.88)', maxWidth: '640px' }}
          >
            Selected websites, portals, and business software engagements built
            for organizations across healthcare, education, services, and HR.
          </p>
        </div>
      </section>

      <PortfolioSection />
      <CtaSection />
    </>
  );
}
