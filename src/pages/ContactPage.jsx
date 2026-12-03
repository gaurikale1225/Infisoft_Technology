import React from 'react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  useDocumentMeta(
    'Contact Us | Infisoft Technologies - Pune & Mumbai Offices',
    'Get in touch with Infisoft Technologies in Pune or Mumbai for custom software, website design, mobile apps, billing, and business automation.'
  );

  return (
    <>
      <section className="inner-page-hero">
        <div className="container">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h1 className="mb-3">Let&apos;s Talk About Your Project.</h1>
          <p
            className="mb-0"
            style={{ color: 'rgba(250, 247, 240, 0.88)', maxWidth: '640px' }}
          >
            Connect with our Pune or Mumbai offices to discuss your website,
            mobile application, or custom software requirements.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
