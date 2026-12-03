import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CtaSection.css';

export default function CtaSection() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleContactAction = () => {
    if (location.pathname !== '/') {
      navigate('/contact');
      return;
    }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section-padding pt-3">
      <div className="container">
        <div className="cta-banner" data-aos="zoom-in-up">
          <div className="cta-shape-coral" aria-hidden="true" />
          <div className="cta-shape-mustard" aria-hidden="true" />
          <div className="cta-arch-outline" aria-hidden="true" />

          <div className="row align-items-center g-4 position-relative" style={{ zIndex: 2 }}>
            <div className="col-lg-8">
              <span
                className="section-eyebrow"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  color: 'var(--color-accent)',
                }}
              >
                START A CONVERSATION
              </span>
              <h2
                className="section-heading mb-3"
                style={{ color: 'var(--color-white)' }}
              >
                Have an Idea? Let&apos;s Build Something Great Together.
              </h2>
              <p
                className="mb-0"
                style={{
                  color: 'rgba(250, 247, 240, 0.9)',
                  fontSize: '1.05rem',
                  maxWidth: '630px',
                }}
              >
                Whether you need a business website, mobile application, or
                customized software solution, Infisoft Technologies is ready to
                help turn your vision into reality.
              </p>
            </div>

            <div className="col-lg-4 d-flex flex-wrap flex-lg-column align-items-lg-end gap-3">
              <button
                type="button"
                className="btn-mustard"
                onClick={handleContactAction}
              >
                Start Your Project
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="hero-btn-secondary"
                onClick={handleContactAction}
              >
                <MessageSquare size={17} />
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
