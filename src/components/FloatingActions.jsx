import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import './FloatingActions.css';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions-stack">
      <a
        href={COMPANY_INFO.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-action-btn floating-whatsapp-btn"
        aria-label="Chat on WhatsApp with Infisoft Technologies"
        title="Chat on WhatsApp"
      >
        <i className="bi bi-whatsapp" aria-hidden="true" />
      </a>

      {showTop && (
        <button
          type="button"
          className="floating-action-btn floating-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
